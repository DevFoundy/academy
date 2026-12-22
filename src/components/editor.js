/*
 * Lightweight accessible code editor: a native <textarea> (so screen readers,
 * selection, undo and mobile keyboards all work) layered over a highlighted
 * <pre>. Tab indents; Escape releases focus so Tab moves on again.
 *
 * Every edit made for the learner (indenting, closing brackets, comments,
 * reset) goes through execCommand, which is what keeps it in the browser's own
 * undo history. Nothing is changed while an input method is composing.
 */
import { highlight } from "../core/highlight.js";
import { $, esc, icon, copyText } from "../core/dom.js";

export const LANG_LABEL = { javascript: "JavaScript", typescript: "TypeScript", python: "Python", sql: "SQL", html: "HTML", css: "CSS", bash: "Shell" };
const COMMENT = { javascript: ["//"], typescript: ["//"], python: ["#"], bash: ["#"], sql: ["--"], html: ["<!--", "-->"], css: ["/*", "*/"] };
const PAIRS = { "(": ")", "[": "]", "{": "}", '"': '"', "'": "'", "`": "`" };
/** Characters that take two or three taps on a phone keyboard. */
const SYMBOLS = {
  javascript: "( ) { } [ ] ; = > < \" ' ` + - * / ! & | $ _",
  python: "( ) [ ] : = \" ' _ # { } + - * / < > !",
  sql: "( ) * ' = < > , ; _ % .",
  html: "< > / = \" - ! # . &",
  css: "{ } : ; # . ( ) - % @",
};
const ICON = {
  expand: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7"/></svg>',
  indent: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12h13M11 7l5 5-5 5M21 5v14"/></svg>',
};

export const isMac = () => /Mac|iPhone|iPad/.test(globalThis.navigator?.platform || "");
/** The run shortcut as printed on this learner's keyboard. */
export const runKeys = () => `<kbd class="kbd-hint" aria-hidden="true">${isMac() ? "⌘" : "Ctrl"} ↵</kbd>`;

/* ------------------------------------------------------- text edits (pure) */

export const indentUnit = (lang) => (lang === "python" ? 4 : 2);

/** Indent or outdent whole lines. Empty lines are left alone. */
export function shiftLines(text, unit, out = false) {
  const pad = " ".repeat(unit);
  return text
    .split("\n")
    .map((l) => (out ? l.replace(new RegExp(`^(\\t| {1,${unit}})`), "") : l.trim() ? pad + l : l))
    .join("\n");
}

/** Comment the lines, or uncomment them when every non-empty line already is one. */
export function toggleComment(text, lang) {
  const [open, close = ""] = COMMENT[lang] || COMMENT.javascript;
  const lines = text.split("\n");
  const full = lines.filter((l) => l.trim());
  if (!full.length) return text;
  const isComment = (l) => l.trim().startsWith(open) && l.trimEnd().endsWith(close);
  if (full.every(isComment))
    return lines
      .map((l) => {
        if (!l.trim()) return l;
        const at = l.indexOf(open);
        let rest = l.slice(at + open.length).replace(/^ /, "");
        if (close) rest = rest.trimEnd().slice(0, -close.length).replace(/ $/, "");
        return l.slice(0, at) + rest;
      })
      .join("\n");
  const at = Math.min(...full.map((l) => l.search(/\S/)));
  return lines.map((l) => (l.trim() ? `${l.slice(0, at)}${open} ${l.slice(at)}${close ? ` ${close}` : ""}` : l)).join("\n");
}

/** Should typing this character also add its partner? `before`/`after` are the neighbouring characters. */
export function closesPair(key, before, after) {
  if (!PAIRS[key]) return false;
  if (after && !/[\s)\]},;:]/.test(after)) return false;
  return !/["'`]/.test(key) || !/[\w"'`\\]/.test(before);
}

/* --------------------------------------------------------------- component */

/**
 * `tools` adds a bar with the language, copy and expand buttons, and a row of
 * symbols on touch screens.
 */
export function editorHtml({ id, language, value = "", label, rows = 12, tools = false }) {
  const name = LANG_LABEL[language] || language;
  const symbols = (SYMBOLS[language] || SYMBOLS.javascript).split(" ");
  return `<div class="editor" data-editor="${esc(id)}" data-lang="${esc(language)}" style="--rows:${rows}">
    ${
      tools
        ? `<div class="editor-bar"><span class="editor-lang">${esc(name)}</span><button class="editor-tool editor-run" type="button" data-ed-run>${icon.play}<span>Run</span></button><button class="editor-tool" type="button" data-ed-copy>${icon.copy}<span>Copy</span></button><button class="editor-tool" type="button" data-ed-full aria-pressed="false">${ICON.expand}<span>Expand</span></button></div>`
        : ""
    }
    <div class="editor-body">
      <div class="editor-gutter" aria-hidden="true"></div>
      <div class="editor-stack">
        <div class="editor-now" aria-hidden="true"></div>
        <div class="editor-bad" aria-hidden="true" hidden></div>
        <pre class="editor-hl" aria-hidden="true"><code></code></pre>
        <textarea id="${esc(id)}" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" wrap="off" aria-label="${esc(label || `${name} code editor`)}" aria-describedby="${esc(id)}-help">${esc(value)}</textarea>
      </div>
    </div>
    ${tools ? `<div class="editor-keys" role="group" aria-label="Insert a symbol"><button type="button" data-ed-indent aria-label="Indent">${ICON.indent}</button>${symbols.map((s) => `<button type="button" data-ed-key="${esc(s)}">${esc(s)}</button>`).join("")}</div>` : ""}
    <p class="sr-only" id="${esc(id)}-help">Tab indents by ${indentUnit(language)} spaces. Press Escape, then Tab, to move focus out of the editor. Brackets and quotes are closed for you as you type.</p>
  </div>`;
}

/**
 * Wire up an editor element. `onRun` is called for Cmd/Ctrl+Enter.
 * `set` shows new text without touching focus or keeping undo history (for text
 * that arrives from elsewhere); `replace` is an edit the learner can undo.
 */
export function mountEditor(root, { onRun } = {}) {
  const ta = $("textarea", root);
  const code = $(".editor-hl code", root);
  const pre = $(".editor-hl", root);
  const gutter = $(".editor-gutter", root);
  const stack = $(".editor-stack", root);
  const bad = $(".editor-bad", root);
  const full = $("[data-ed-full]", root);
  const lang = root.dataset.lang;
  const unit = indentUnit(lang);
  let trapTab = true;
  let closers = 0; // brackets and quotes added by the editor, still to the right of the caret
  let errorLine = 0;
  const listeners = new Set();

  const paintLine = () => {
    const at = ta.value.slice(0, ta.selectionStart).split("\n").length - 1;
    stack.style.setProperty("--at", at);
  };
  const setError = (line) => {
    gutter.children[errorLine - 1]?.classList.remove("is-bad");
    errorLine = line && line <= gutter.childElementCount ? line : 0;
    gutter.children[errorLine - 1]?.classList.add("is-bad");
    bad.hidden = !errorLine;
    bad.style.setProperty("--at", errorLine - 1);
  };
  const paint = () => {
    // trailing newline keeps the overlay height in sync with the textarea
    code.innerHTML = highlight(ta.value, lang) + "\n";
    const lines = ta.value.split("\n").length;
    if (gutter.childElementCount !== lines) gutter.innerHTML = Array.from({ length: lines }, (_, i) => `<span>${i + 1}</span>`).join("");
    paintLine();
    syncScroll();
  };
  const syncScroll = () => {
    pre.scrollTop = gutter.scrollTop = ta.scrollTop;
    pre.scrollLeft = ta.scrollLeft;
    stack.style.setProperty("--sy", `${ta.scrollTop}px`);
  };

  /** Replace [start, end) as one undoable edit. */
  const edit = (text, start = ta.selectionStart, end = ta.selectionEnd) => {
    ta.focus({ preventScroll: true });
    ta.setSelectionRange(start, end);
    const native = document.activeElement === ta && (text ? document.execCommand("insertText", false, text) : start === end || document.execCommand("delete"));
    if (native) return;
    ta.setRangeText(text, start, end, "end");
    ta.dispatchEvent(new Event("input", { bubbles: true }));
  };
  /** Rewrite the lines the selection touches, keeping them selected. */
  const editLines = (change) => {
    const { selectionStart: s, selectionEnd: e, value } = ta;
    const from = value.lastIndexOf("\n", s - 1) + 1;
    // A selection that ends at the start of a line doesn't include that line.
    const last = e > s && value[e - 1] === "\n" ? e - 1 : e;
    const next = value.indexOf("\n", last);
    const to = next === -1 ? value.length : next;
    const before = value.slice(from, to);
    const after = change(before);
    if (after === before) return;
    edit(after, from, to);
    if (s === e) {
      const caret = Math.max(from, s + after.length - before.length);
      ta.setSelectionRange(caret, caret);
    } else ta.setSelectionRange(from, from + after.length);
    paintLine();
  };
  const type = (key) => {
    const { selectionStart: s, selectionEnd: e, value } = ta;
    if (closers && s === e && value[s] === key && /[)\]}"'`]/.test(key)) {
      closers--;
      ta.setSelectionRange(s + 1, s + 1); // typing the partner that is already there
      return true;
    }
    if (s !== e && PAIRS[key]) {
      edit(key + value.slice(s, e) + PAIRS[key], s, e);
      ta.setSelectionRange(s + 1, e + 1);
      return true;
    }
    if (!closesPair(key, value[s - 1] || "", value[s] || "")) return false;
    edit(key + PAIRS[key]);
    ta.setSelectionRange(s + 1, s + 1);
    closers++;
    return true;
  };
  const newline = () => {
    const { selectionStart: s, selectionEnd: e, value } = ta;
    const head = value.slice(value.lastIndexOf("\n", s - 1) + 1, s);
    const indent = /^\s*/.exec(head)[0];
    const opens = /[{[(:]\s*$/.test(head);
    if (!indent && !opens) return false;
    const inner = `\n${indent}${opens ? " ".repeat(unit) : ""}`;
    const split = /[{[(]$/.test(head) && value[e] === PAIRS[head.at(-1)];
    edit(split ? `${inner}\n${indent}` : inner);
    if (split) ta.setSelectionRange(s + inner.length, s + inner.length);
    closers = 0;
    return true;
  };
  const indent = () => {
    const { selectionStart: s, selectionEnd: e, value } = ta;
    if (value.slice(s, e).includes("\n")) return editLines((t) => shiftLines(t, unit));
    const col = s - (value.lastIndexOf("\n", s - 1) + 1);
    edit(" ".repeat(unit - (col % unit)));
  };

  const onKey = (e) => {
    if (e.isComposing || e.keyCode === 229) return; // an input method is choosing characters
    const mod = e.metaKey || e.ctrlKey;
    if (e.key === "Escape") {
      if (root.classList.contains("is-full")) {
        e.stopPropagation();
        setFull(false);
      }
      trapTab = false;
      return;
    }
    if (e.key === "Enter" && mod) {
      if (!onRun) return;
      e.preventDefault();
      onRun();
      return;
    }
    if (mod && (e.key === "/" || (e.code === "Slash" && !e.altKey))) {
      e.preventDefault();
      editLines((t) => toggleComment(t, lang));
      return;
    }
    if (e.key === "Tab" && trapTab && !e.altKey && !mod) {
      e.preventDefault();
      if (e.shiftKey) editLines((t) => shiftLines(t, unit, true));
      else indent();
      return;
    }
    if (e.key === "Enter" && !e.shiftKey && !e.altKey) {
      if (newline()) e.preventDefault();
      return;
    }
    if (e.key === "Backspace" && closers && !mod && !e.altKey && ta.selectionStart === ta.selectionEnd) {
      const s = ta.selectionStart;
      if (s && PAIRS[ta.value[s - 1]] === ta.value[s]) {
        e.preventDefault();
        closers--;
        edit("", s - 1, s + 1);
      }
      return;
    }
    if (/^(Arrow|Home|End|Page)/.test(e.key)) closers = 0;
    // Ctrl+Alt is how some keyboards type brackets; any other shortcut is left alone.
    if (e.key.length === 1 && (!mod || e.getModifierState?.("AltGraph")) && type(e.key)) e.preventDefault();
  };

  /* expanded: fills the screen above the page, sized to stay clear of the on-screen keyboard */
  const fit = () => root.style.setProperty("--view-h", `${Math.round(window.visualViewport?.height || innerHeight)}px`);
  const leave = (e) => !root.contains(e.target) && setFull(false);
  function setFull(on) {
    if (!full || on === root.classList.contains("is-full")) return;
    root.closest(".view-enter")?.classList.remove("view-enter"); // its finished animation would trap a fixed box
    root.classList.toggle("is-full", on);
    document.documentElement.classList.toggle("has-full-editor", on);
    full.setAttribute("aria-pressed", String(on));
    $("span", full).textContent = on ? "Close" : "Expand";
    window.visualViewport?.[on ? "addEventListener" : "removeEventListener"]("resize", fit);
    document[on ? "addEventListener" : "removeEventListener"]("focusin", leave);
    if (on) {
      fit();
      ta.focus();
    } else root.scrollIntoView({ block: "nearest" });
    syncScroll();
  }

  ta.addEventListener("input", () => {
    trapTab = true;
    setError(0);
    paint();
    listeners.forEach((fn) => fn(ta.value));
  });
  ta.addEventListener("scroll", syncScroll);
  ta.addEventListener("focus", () => (trapTab = true));
  ta.addEventListener("blur", () => (closers = 0));
  ta.addEventListener("pointerdown", () => (closers = 0));
  ta.addEventListener("keydown", onKey);
  ["keyup", "click", "focus", "select", "selectionchange"].forEach((t) => ta.addEventListener(t, paintLine));

  root.addEventListener("pointerdown", (e) => e.target.closest(".editor-keys button") && e.preventDefault()); // keep the phone keyboard open
  root.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.edKey) type(b.dataset.edKey) || edit(b.dataset.edKey);
    else if ("edIndent" in b.dataset) indent();
    else if ("edCopy" in b.dataset) copyText(ta.value);
    else if ("edFull" in b.dataset) setFull(!root.classList.contains("is-full"));
    else if ("edRun" in b.dataset) {
      setFull(false);
      onRun?.();
    }
  });

  paint();
  return {
    get: () => ta.value,
    set: (v) => {
      ta.value = v;
      closers = 0;
      setError(0);
      paint();
      listeners.forEach((fn) => fn(ta.value));
    },
    replace: (v) => {
      const was = ta.value;
      if (v === was) return;
      // Only the part that differs, so undo and the scroll position stay close to it.
      let a = 0;
      while (a < v.length && v[a] === was[a]) a++;
      let z = 0;
      while (z < v.length - a && z < was.length - a && v.at(-1 - z) === was.at(-1 - z)) z++;
      const focused = document.activeElement;
      edit(v.slice(a, v.length - z), a, was.length - z);
      if (focused !== ta) focused?.focus?.({ preventScroll: true });
    },
    focus: () => ta.focus(),
    onChange: (fn) => listeners.add(fn),
    /** Mark the line an error came from (null clears it). Any edit clears it too. */
    markError: setError,
    goToLine: (line) => {
      const start = ta.value.split("\n").slice(0, line - 1).join("\n").length + (line > 1 ? 1 : 0);
      const end = ta.value.indexOf("\n", start);
      ta.focus();
      ta.setSelectionRange(start, end === -1 ? ta.value.length : end);
      const height = parseFloat(getComputedStyle(ta).lineHeight) || 22;
      ta.scrollTop = Math.max(0, (line - 3) * height);
      paintLine();
    },
    destroy: () => setFull(false),
    textarea: ta,
  };
}
