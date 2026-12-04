/*
 * Lightweight accessible code editor: a native <textarea> (so screen readers,
 * selection, undo and mobile keyboards all work) layered over a highlighted
 * <pre>. Tab indents; Escape releases focus so Tab moves on again.
 */
import { highlight } from "../core/highlight.js";
import { esc } from "../core/dom.js";

const LANG_LABEL = { javascript: "JavaScript", python: "Python", sql: "SQL", html: "HTML", css: "CSS" };

export function editorHtml({ id, language, value = "", label, rows = 12 }) {
  return `<div class="editor" data-editor="${esc(id)}" data-lang="${esc(language)}" style="--rows:${rows}">
    <div class="editor-gutter" aria-hidden="true"></div>
    <div class="editor-stack">
      <pre class="editor-hl" aria-hidden="true"><code></code></pre>
      <textarea id="${esc(id)}" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" wrap="off" aria-label="${esc(label || `${LANG_LABEL[language] || language} code editor`)}" aria-describedby="${esc(id)}-help">${esc(value)}</textarea>
    </div>
    <p class="sr-only" id="${esc(id)}-help">Tab inserts two spaces. Press Escape, then Tab, to move focus out of the editor.</p>
  </div>`;
}

/** Wire up an editor element. Returns { get, set, focus, onChange }. */
export function mountEditor(root) {
  const ta = root.querySelector("textarea");
  const code = root.querySelector(".editor-hl code");
  const pre = root.querySelector(".editor-hl");
  const gutter = root.querySelector(".editor-gutter");
  const lang = root.dataset.lang;
  let trapTab = true;
  const listeners = new Set();

  const paint = () => {
    // trailing newline keeps the overlay height in sync with the textarea
    code.innerHTML = highlight(ta.value, lang) + "\n";
    const lines = ta.value.split("\n").length;
    gutter.innerHTML = Array.from({ length: lines }, (_, i) => `<span>${i + 1}</span>`).join("");
  };
  const syncScroll = () => {
    pre.scrollTop = ta.scrollTop;
    pre.scrollLeft = ta.scrollLeft;
    gutter.scrollTop = ta.scrollTop;
  };
  ta.addEventListener("input", () => {
    paint();
    listeners.forEach((fn) => fn(ta.value));
  });
  ta.addEventListener("scroll", syncScroll);
  ta.addEventListener("focus", () => (trapTab = true));
  ta.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      trapTab = false;
      return;
    }
    if (e.key === "Tab" && trapTab && !e.altKey && !e.ctrlKey && !e.metaKey) {
      e.preventDefault();
      const { selectionStart: s, selectionEnd: en, value } = ta;
      if (e.shiftKey) {
        const lineStart = value.lastIndexOf("\n", s - 1) + 1;
        if (value.slice(lineStart, lineStart + 2) === "  ") {
          ta.setRangeText("", lineStart, lineStart + 2, "preserve");
          ta.selectionStart = ta.selectionEnd = Math.max(lineStart, s - 2);
        }
      } else ta.setRangeText("  ", s, en, "end");
      ta.dispatchEvent(new Event("input"));
    }
    if (e.key === "Enter" && !e.shiftKey) {
      // keep indentation of the current line (+2 after an opening brace/colon)
      const { selectionStart: s, value } = ta;
      const lineStart = value.lastIndexOf("\n", s - 1) + 1;
      const indent = /^\s*/.exec(value.slice(lineStart, s))[0];
      const extra = /[{[(:]\s*$/.test(value.slice(lineStart, s)) ? "  " : "";
      if (indent || extra) {
        e.preventDefault();
        ta.setRangeText("\n" + indent + extra, s, ta.selectionEnd, "end");
        ta.dispatchEvent(new Event("input"));
      }
    }
  });
  paint();
  return {
    get: () => ta.value,
    set: (v) => {
      ta.value = v;
      paint();
      listeners.forEach((fn) => fn(ta.value));
    },
    focus: () => ta.focus(),
    onChange: (fn) => listeners.add(fn),
    textarea: ta,
  };
}
