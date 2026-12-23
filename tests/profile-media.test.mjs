import { test } from "node:test";
import assert from "node:assert/strict";
import { sniffImageType, validateImageFile, cropRect, clampOffset, MAX_INPUT_BYTES } from "../src/services/profile-media.js";
import { resolveAvatar } from "../src/components/avatar.js";

const bytes = (...b) => new Uint8Array([...b, ...new Array(16).fill(0)]);
const fileOf = (u8, type = "image/png", size) => ({ size: size ?? u8.length, type, slice: () => ({ arrayBuffer: async () => u8.buffer }) });
const PNG = bytes(0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a);
const JPG = bytes(0xff, 0xd8, 0xff, 0xe0);
const WEBP = new Uint8Array([..."RIFF"].map((c) => c.charCodeAt(0)).concat([0, 0, 0, 0], [..."WEBPVP8 "].map((c) => c.charCodeAt(0)), new Array(8).fill(0)));
const SVG = new TextEncoder().encode('<svg xmlns="http://www.w3.org/2000/svg"></svg>');

test("image type comes from the file's bytes, not its name or MIME type", () => {
  assert.equal(sniffImageType(PNG), "image/png");
  assert.equal(sniffImageType(JPG), "image/jpeg");
  assert.equal(sniffImageType(WEBP), "image/webp");
  assert.equal(sniffImageType(SVG), null);
  assert.equal(sniffImageType(bytes(0x47, 0x49, 0x46, 0x38)), null, "GIF is not allowed");
});

test("validation rejects disguised, empty and oversized files with clear messages", async () => {
  assert.equal((await validateImageFile(fileOf(SVG, "image/png"))).ok, false);
  assert.match((await validateImageFile(fileOf(SVG, "image/png"))).error, /JPEG, PNG or WebP/);
  assert.equal((await validateImageFile(fileOf(PNG, "image/png", MAX_INPUT_BYTES + 1))).ok, false);
  assert.equal((await validateImageFile(fileOf(new Uint8Array(4)))).ok, false);
  assert.deepEqual(await validateImageFile(fileOf(JPG, "image/png")), { ok: true, type: "image/jpeg" });
  assert.equal((await validateImageFile(null)).ok, false);
});

test("crop geometry covers the viewport and stays inside the image", () => {
  const base = { iw: 1200, ih: 800, vw: 240, vh: 240 };
  const r = cropRect(base);
  assert.equal(Math.round(r.sw), 800, "cover: the short side fills the square");
  assert.equal(Math.round(r.sx), 200, "centred");
  const far = cropRect({ ...base, ...clampOffset({ ...base, ox: -9999, oy: 0 }) });
  assert.ok(far.sx + far.sw <= 1200 + 1e-6 && far.sx >= 0);
  const zoomed = cropRect({ ...base, zoom: 2 });
  assert.equal(Math.round(zoomed.sw), 400);
  const banner = cropRect({ iw: 1000, ih: 1000, vw: 480, vh: 160 });
  assert.ok(Math.abs(banner.sw / banner.sh - 3) < 1e-9, "banner keeps a 3:1 crop");
});

test("avatar falls back gracefully when the photo lives on another device", () => {
  assert.deepEqual(resolveAvatar({ avatar: "photo" }, { photoUrl: "blob:x" }), { kind: "photo", src: "blob:x" });
  assert.deepEqual(resolveAvatar({ avatar: "photo" }, { googleUrl: "https://g/p.jpg" }), { kind: "google", src: "https://g/p.jpg" });
  assert.deepEqual(resolveAvatar({ avatar: "photo" }, {}), { kind: "initial" });
  assert.deepEqual(resolveAvatar({ avatar: "mascot:coder" }, { googleUrl: "g" }), { kind: "mascot", outfit: "coder" });
  assert.deepEqual(resolveAvatar({ avatar: "initial" }, { googleUrl: "g" }), { kind: "initial" });
  assert.deepEqual(resolveAvatar({ avatar: "" }, { googleUrl: "g" }), { kind: "google", src: "g" });
});
