/*
 * Profile photo + banner images.
 *
 * Images are kept ON THIS DEVICE in IndexedDB, keyed by the learner-state bucket
 * (guest bucket or one per signed-in account, see core/store.js accountKey), so
 * one learner's photo never shows for another. They are never written into the
 * synced learner-state document: Firestore documents are capped at 1 MiB and the
 * sync rules don't allow images. The synced profile only records the CHOICE
 * (`avatar: "photo"`), and other devices fall back to the Google photo or initial.
 * Cross-device photos need Firebase Storage: see docs/MASCOT_AND_PROFILES.md.
 *
 * The validation/processing helpers below are pure enough to unit-test.
 */

export const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];
export const MAX_INPUT_BYTES = 10 * 1024 * 1024; // what we'll accept from the picker
export const MAX_STORED_BYTES = 900 * 1024; // after resize/compression
export const OUTPUT = {
  avatar: { w: 480, h: 480 },
  banner: { w: 1500, h: 500 },
};

/** Sniff the real format from the first bytes (don't trust the file name or MIME type). */
export function sniffImageType(bytes) {
  const b = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  if (b.length >= 3 && b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return "image/jpeg";
  if (b.length >= 8 && [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a].every((v, i) => b[i] === v)) return "image/png";
  if (b.length >= 12 && String.fromCharCode(...b.slice(0, 4)) === "RIFF" && String.fromCharCode(...b.slice(8, 12)) === "WEBP") return "image/webp";
  return null;
}

/** Validate a picked file. Returns { ok, type } or { ok:false, error } with a learner-facing message. */
export async function validateImageFile(file) {
  if (!file) return { ok: false, error: "No file was selected." };
  if (file.size > MAX_INPUT_BYTES) return { ok: false, error: `That image is ${(file.size / 1048576).toFixed(1)} MB. Choose one under ${MAX_INPUT_BYTES / 1048576} MB.` };
  if (file.size < 16) return { ok: false, error: "That file is empty or damaged." };
  const head = new Uint8Array(await file.slice(0, 16).arrayBuffer());
  const type = sniffImageType(head);
  if (!type) return { ok: false, error: "Only JPEG, PNG or WebP images are supported." };
  // A mislabelled file that is genuinely an allowed image is fine: the bytes decide.
  return { ok: true, type };
}

/**
 * Crop geometry: the source rect to draw for a viewport of `vw×vh` showing the
 * image scaled by `zoom` (1 = cover) and offset by (ox, oy) in viewport px.
 */
export function cropRect({ iw, ih, vw, vh, zoom = 1, ox = 0, oy = 0 }) {
  const cover = Math.max(vw / iw, vh / ih) * zoom;
  const sw = vw / cover;
  const sh = vh / cover;
  const maxX = Math.max(0, iw - sw);
  const maxY = Math.max(0, ih - sh);
  const sx = Math.min(maxX, Math.max(0, (iw - sw) / 2 - ox / cover));
  const sy = Math.min(maxY, Math.max(0, (ih - sh) / 2 - oy / cover));
  return { sx, sy, sw, sh, scale: cover };
}

/** Clamp a drag offset so the image always covers the viewport. */
export function clampOffset({ iw, ih, vw, vh, zoom = 1, ox, oy }) {
  const cover = Math.max(vw / iw, vh / ih) * zoom;
  const limX = Math.max(0, (iw * cover - vw) / 2);
  const limY = Math.max(0, (ih * cover - vh) / 2);
  return { ox: Math.max(-limX, Math.min(limX, ox)), oy: Math.max(-limY, Math.min(limY, oy)) };
}

export const MAX_DECODE_EDGE = 2048;

/**
 * Decode a validated file into an ImageBitmap no larger than MAX_DECODE_EDGE on
 * its long side (keeps memory sane for 48 MP phone photos). Falls back for
 * browsers that reject createImageBitmap options or the file itself.
 */
export async function decodeImage(file) {
  let bmp;
  try {
    bmp = await createImageBitmap(file, { imageOrientation: "from-image" });
  } catch {
    try {
      bmp = await createImageBitmap(file);
    } catch {
      const url = URL.createObjectURL(file);
      try {
        const img = new Image();
        img.src = url;
        await img.decode();
        bmp = await createImageBitmap(img);
      } finally {
        URL.revokeObjectURL(url);
      }
    }
  }
  const long = Math.max(bmp.width, bmp.height);
  if (long <= MAX_DECODE_EDGE) return bmp;
  const s = MAX_DECODE_EDGE / long;
  const c = document.createElement("canvas");
  c.width = Math.round(bmp.width * s);
  c.height = Math.round(bmp.height * s);
  const g = c.getContext("2d");
  g.imageSmoothingQuality = "high";
  g.drawImage(bmp, 0, 0, c.width, c.height);
  bmp.close?.();
  const small = await createImageBitmap(c);
  c.width = c.height = 0;
  return small;
}

/** Render the crop to a compressed blob (WebP, falling back to JPEG). Browser only. */
export async function renderCrop(bitmap, kind, view) {
  const { w, h } = OUTPUT[kind];
  const r = cropRect({ iw: bitmap.width, ih: bitmap.height, vw: view.vw, vh: view.vh, zoom: view.zoom, ox: view.ox, oy: view.oy });
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(bitmap, r.sx, r.sy, r.sw, r.sh, 0, 0, w, h);
  for (const [type, q] of [["image/webp", 0.86], ["image/webp", 0.72], ["image/jpeg", 0.82], ["image/jpeg", 0.65]]) {
    const blob = await new Promise((res) => canvas.toBlob(res, type, q));
    if (blob && blob.size <= MAX_STORED_BYTES && (blob.type === type || type === "image/jpeg")) return blob;
  }
  throw new Error("Couldn't compress that image enough. Try a smaller photo.");
}

/* ---------------------------------------------------------------- storage */

const DB_NAME = "devfoundy-academy-media";
const STORE = "images";
let dbPromise = null;

function openDb() {
  if (dbPromise) return dbPromise;
  dbPromise = new Promise((resolve, reject) => {
    if (typeof indexedDB === "undefined") return reject(new Error("This browser can't store images."));
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => req.result.createObjectStore(STORE);
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error || new Error("Image storage is unavailable (private browsing?)."));
  }).catch((e) => {
    dbPromise = null;
    throw e;
  });
  return dbPromise;
}
function tx(mode, fn) {
  return openDb().then(
    (db) =>
      new Promise((resolve, reject) => {
        const t = db.transaction(STORE, mode);
        const out = fn(t.objectStore(STORE));
        t.oncomplete = () => resolve(out?.result);
        t.onerror = () => reject(t.error);
        t.onabort = () => reject(t.error || new Error("Image storage was interrupted."));
      }),
  );
}

const keyOf = (bucket, kind) => `${bucket}#${kind}`;
const urls = new Map(); // key → object URL (one per image, revoked when replaced/removed)
const loading = new Map();
const listeners = new Set();
const notify = () => listeners.forEach((fn) => fn());

export const onMediaChange = (fn) => (listeners.add(fn), () => listeners.delete(fn));

function setUrl(key, blob) {
  const old = urls.get(key);
  if (old) URL.revokeObjectURL(old);
  if (blob) urls.set(key, URL.createObjectURL(blob));
  else urls.delete(key);
}

/**
 * Cached object URL for an image, or null. If it hasn't been read yet this
 * starts loading it and notifies `onMediaChange` listeners when it arrives.
 */
export function mediaUrl(bucket, kind) {
  const key = keyOf(bucket, kind);
  if (urls.has(key)) return urls.get(key);
  if (!loading.has(key)) {
    loading.set(
      key,
      tx("readonly", (s) => s.get(key))
        .then((blob) => {
          if (blob instanceof Blob) {
            setUrl(key, blob);
            notify();
          } else urls.set(key, null);
        })
        .catch(() => urls.set(key, null)),
    );
  }
  return null;
}

/** Store (or replace) an image. The previous image for that slot is overwritten and its URL revoked. */
export async function putMedia(bucket, kind, blob) {
  const key = keyOf(bucket, kind);
  await tx("readwrite", (s) => s.put(blob, key));
  setUrl(key, blob);
  loading.delete(key);
  notify();
}

export async function removeMedia(bucket, kind) {
  const key = keyOf(bucket, kind);
  await tx("readwrite", (s) => s.delete(key));
  setUrl(key, null);
  urls.set(key, null);
  notify();
}

/** Remove every image for a bucket (used by "delete my data" and account deletion). */
export async function clearMedia(bucket) {
  await Promise.all(["avatar", "banner"].map((k) => removeMedia(bucket, k).catch(() => {})));
}
