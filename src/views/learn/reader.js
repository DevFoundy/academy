/*
 * How this device likes to read: text size, line width, focus mode, and which
 * panels stay open. Kept in localStorage, never in the learner's synced state,
 * because a phone and a desk monitor want different answers.
 */
import { $, $$, esc } from "../../core/dom.js";

export const READER_KEY = "devfoundy-academy:reader";
export const SIZES = [
  { id: "s", label: "Small" },
  { id: "m", label: "Standard" },
  { id: "l", label: "Large" },
  { id: "xl", label: "Largest" },
];
export const WIDTHS = [
  { id: "narrow", label: "Narrow" },
  { id: "standard", label: "Standard" },
  { id: "wide", label: "Wide" },
];
const DEFAULTS = { size: "m", width: "standard", focus: false, nav: true, side: false };

/** Any stored text to usable settings: unknown or damaged values fall back to the default. Pure. */
export function cleanReader(raw) {
  let v = null;
  try {
    v = JSON.parse(raw);
  } catch {}
  if (!v || typeof v !== "object") v = {};
  const flag = (k) => (typeof v[k] === "boolean" ? v[k] : DEFAULTS[k]);
  return {
    size: SIZES.some((s) => s.id === v.size) ? v.size : DEFAULTS.size,
    width: WIDTHS.some((w) => w.id === v.width) ? v.width : DEFAULTS.width,
    focus: flag("focus"),
    nav: flag("nav"),
    side: flag("side"),
  };
}

export function loadReader() {
  try {
    return cleanReader(localStorage.getItem(READER_KEY));
  } catch {
    return cleanReader(null);
  }
}

export function saveReader(patch) {
  const next = { ...loadReader(), ...patch };
  try {
    localStorage.setItem(READER_KEY, JSON.stringify(next));
  } catch {} // storage blocked: the setting still applies to this page
  return next;
}

/** Run `fn` at most once per frame. */
export function perFrame(fn) {
  let queued = 0;
  return () => {
    queued ||= requestAnimationFrame(() => {
      queued = 0;
      fn();
    });
  };
}

const radios = (name, legend, options, current) => `<fieldset class="reader-set"><legend>${legend}</legend><div class="reader-opts">${options
  .map((o) => `<label class="reader-opt" data-opt="${o.id}"><input type="radio" name="${name}" value="${o.id}"${o.id === current ? " checked" : ""}><span>${o.label}</span></label>`)
  .join("")}</div></fieldset>`;

const MAC = typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform || "");
const keys = (k) => (MAC ? `<kbd>⌥</kbd> <kbd>⇧</kbd> <kbd>${k}</kbd>` : `<kbd>Alt</kbd> <kbd>Shift</kbd> <kbd>${k}</kbd>`);

export function readerPanelHtml(reader, { side }) {
  return `<div class="reader-panel" id="reader-panel" role="group" aria-label="Reading settings" hidden>
    ${radios("reader-size", "Text size", SIZES, reader.size)}
    ${radios("reader-width", "Line width", WIDTHS, reader.width)}
    <dl class="reader-keys small"><div><dt>Focus mode</dt><dd>${keys("F")}</dd></div><div><dt>Contents</dt><dd>${keys("C")}</dd></div>${side ? `<div><dt>Notes</dt><dd>${keys("N")}</dd></div>` : ""}</dl>
    <p class="small muted">Saved on this device.</p>
  </div>`;
}

/* ------------------------------------------------------ on this page */

/** Fewer headings than this don't need a map. */
const MIN_HEADINGS = 3;

/**
 * Build "On this page" from the headings actually rendered. The entries are
 * buttons, not #links: the app's routes live in the hash, so a link would leave
 * the lesson. Returns a cleanup function, or null when there is nothing to map.
 */
export function mountOutline(learn) {
  const heads = $$(".lesson-body > h2[id]", learn);
  if (heads.length < MIN_HEADINGS) return null;
  const targets = [...heads];
  const ex = $("[data-exercise] h2", learn);
  if (ex) {
    ex.id ||= "s-exercise";
    targets.push(ex);
  }
  const checks = $("#kc-h", learn);
  if (checks) targets.push(checks);
  const text = (h) => (h === ex ? `Exercise: ${h.textContent}` : h.textContent);
  const list = `<ol>${targets.map((h) => `<li><button type="button" data-outline="${esc(h.id)}">${esc(text(h))}</button></li>`).join("")}</ol>`;

  const rail = $("[data-rail]", learn);
  rail.innerHTML = `<nav class="outline" aria-labelledby="outline-rail-h"><h2 id="outline-rail-h">On this page</h2>${list}</nav>`;
  $("[data-outline-inline]", learn).innerHTML = `<nav aria-label="On this page"><details class="outline outline-fold"><summary>On this page <span class="muted">${targets.length} parts</span></summary>${list}</details></nav>`;

  const onClick = (e) => {
    const b = e.target.closest("[data-outline]");
    if (!b) return;
    const h = targets.find((x) => x.id === b.dataset.outline);
    const fold = b.closest("details");
    if (fold) fold.open = false;
    h.tabIndex = -1;
    h.scrollIntoView({ block: "start", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    h.focus({ preventScroll: true });
  };
  learn.addEventListener("click", onClick);

  let shown = null;
  const mark = perFrame(() => {
    if (!learn.isConnected) return;
    // The part being read is the last one whose heading has passed the top third.
    const line = innerHeight * 0.33;
    const at = targets.filter((h) => h.getBoundingClientRect().top <= line).pop() || null;
    if (at === shown) return;
    shown = at;
    $$("[data-outline]", rail).forEach((b) => (b.dataset.outline === at?.id ? b.setAttribute("aria-current", "location") : b.removeAttribute("aria-current")));
  });
  addEventListener("scroll", mark, { passive: true });
  mark();
  return () => removeEventListener("scroll", mark);
}
