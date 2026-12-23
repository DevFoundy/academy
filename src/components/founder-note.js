/*
 * The founder's note: a modal shown once per browsing session on entering
 * Professional Development. main.js decides when (needsFounderNote).
 *
 * What the learner chose stays in this browser under its own keys, never in
 * the learner's saved state: that state syncs to accounts and is exported.
 */
import { icon } from "../core/dom.js";
import { FOUNDER_NOTE } from "../data/professional-notice.js";

/** localStorage: "1" after "Don't show this again". sessionStorage: "1" once seen in this tab. */
export const FOUNDER_NOTE_KEY = "devfoundy-academy:founder-note";

const read = (area) => {
  try {
    return globalThis[area].getItem(FOUNDER_NOTE_KEY) === "1";
  } catch {
    return false;
  }
};
const write = (area) => {
  try {
    globalThis[area].setItem(FOUNDER_NOTE_KEY, "1");
  } catch {} // storage blocked: `seen` still covers this visit
};

let seen = false;
export const founderNoteSeen = () => seen || read("sessionStorage") || read("localStorage");

export function rememberFounderNote({ forever = false } = {}) {
  seen = true;
  write("sessionStorage");
  if (forever) write("localStorage");
}

let dialog = null;

function build() {
  const el = document.createElement("dialog");
  el.className = "founder-note";
  el.setAttribute("aria-labelledby", "founder-note-title");
  el.innerHTML = `
    <div class="founder-note-head">${icon.info}<h2 id="founder-note-title" tabindex="-1">${FOUNDER_NOTE.title}</h2></div>
    <div class="founder-note-body">${FOUNDER_NOTE.paragraphs.map((p) => `<p>${p}</p>`).join("")}<p class="founder-note-sign">${FOUNDER_NOTE.signature}</p></div>
    <label class="founder-note-again"><input type="checkbox" data-again><span>Don't show this again</span></label>
    <div class="founder-note-actions">
      <button class="btn btn-primary" type="button" data-continue>I understand, continue learning</button>
      <button class="btn btn-outline" type="button" data-back>Back to courses</button>
    </div>`;
  const again = el.querySelector("[data-again]");
  const dismiss = () => {
    rememberFounderNote({ forever: again.checked });
    el.close();
  };
  el.querySelector("[data-continue]").addEventListener("click", dismiss);
  el.querySelector("[data-back]").addEventListener("click", () => {
    dismiss();
    location.hash = "#/courses";
  });
  // Escape can close a dialog without a "cancel" event, so the close itself is what counts.
  el.addEventListener("close", () => {
    if (el.open || el.dataset.left) return; // the page went away underneath; nobody answered
    rememberFounderNote({ forever: again.checked });
    // Opened with the page, there was no control to give the keyboard back to.
    // Some browsers still report the focus inside the closed dialog at this point.
    if (document.activeElement === document.body || el.contains(document.activeElement)) {
      const h1 = document.querySelector("#main h1");
      h1?.setAttribute("tabindex", "-1");
      h1?.focus({ preventScroll: true });
    }
  });
  document.body.append(el);
  return el;
}

/** Show the note, unless it is on screen or was already seen. */
export function offerFounderNote() {
  if (dialog?.open || founderNoteSeen()) return;
  dialog ??= build();
  delete dialog.dataset.left;
  dialog.querySelector("[data-again]").checked = false;
  dialog.showModal();
  dialog.scrollTop = 0;
  // The title, not the first button: a phone would scroll past the message to reach it.
  dialog.querySelector("h2").focus({ preventScroll: true });
}

/** The learner went to a page that doesn't need the note, by the browser's Back button for example. */
export function withdrawFounderNote() {
  if (!dialog?.open) return;
  dialog.dataset.left = "1";
  dialog.close();
}
