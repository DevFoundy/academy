/*
 * Small, dependency-free syntax highlighter.
 * Every token is HTML-escaped before it is wrapped, so the output is safe to
 * insert with innerHTML. Pure module (no DOM).
 */

export const escapeHtml = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

const JS_KW =
  "async await break case catch class const continue debugger default delete do else export extends finally for from function if import in instanceof let new of return static super switch this throw try typeof var void while with yield true false null undefined NaN Infinity interface type enum implements private public protected readonly as";
const PY_KW =
  "False None True and as assert async await break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield print len range self";
const SQL_KW =
  "select from where and or not insert into values update set delete create table drop alter add primary key foreign references join inner left right full outer on group by order having limit offset as distinct count sum avg min max null is in between like case when then else end union all exists index view default unique check integer int text real varchar date asc desc begin commit rollback transaction";
const SH_KW = "git cd ls mkdir rm cp mv cat echo npm npx node python python3 pip curl export sudo touch grep chmod ssh";

const words = (s) => new Set(s.split(/\s+/));
const LANGS = {
  javascript: { kw: words(JS_KW), line: "//", block: ["/*", "*/"], strings: ["'", '"', "`"] },
  python: { kw: words(PY_KW), line: "#", block: null, strings: ["'", '"'], triple: true },
  sql: { kw: words(SQL_KW), line: "--", block: ["/*", "*/"], strings: ["'"], ci: true },
  css: { kw: new Set(), line: null, block: ["/*", "*/"], strings: ["'", '"'], css: true },
  bash: { kw: words(SH_KW), line: "#", block: null, strings: ["'", '"'] },
  json: { kw: words("true false null"), line: null, block: null, strings: ['"'] },
};
const ALIASES = { js: "javascript", ts: "javascript", typescript: "javascript", py: "python", sh: "bash", shell: "bash", console: "bash" };

const span = (cls, text) => `<span class="tok-${cls}">${escapeHtml(text)}</span>`;

/** One tag, "<" to ">". Walks every character, so nothing reaches the output unescaped. */
function highlightTag(tag) {
  const open = /^<\/?[\w!-]*/.exec(tag)[0];
  const name = open.replace(/^<\/?/, "");
  let out = escapeHtml(open.slice(0, open.length - name.length)) + (name ? span("tag", name) : "");
  const token = /("[^"]*"|'[^']*')|(\s)([\w:@.-]+)|[^]/g;
  token.lastIndex = open.length;
  for (let m; (m = token.exec(tag)); ) {
    if (m[1] !== undefined) out += span("string", m[1]);
    else if (m[3] !== undefined) out += m[2] + span("attr", m[3]);
    else out += escapeHtml(m[0]);
  }
  return out;
}

function highlightHtml(src) {
  // Tags, attribute names, attribute values and comments.
  let out = "";
  let i = 0;
  while (i < src.length) {
    if (src.startsWith("<!--", i)) {
      const end = src.indexOf("-->", i);
      const stop = end === -1 ? src.length : end + 3;
      out += span("comment", src.slice(i, stop));
      i = stop;
    } else if (src[i] === "<" && /[a-zA-Z!/]/.test(src[i + 1] || "")) {
      const end = src.indexOf(">", i);
      const stop = end === -1 ? src.length : end + 1;
      out += highlightTag(src.slice(i, stop));
      i = stop;
    } else {
      const next = src.indexOf("<", i + 1);
      const stop = next === -1 ? src.length : next;
      out += escapeHtml(src.slice(i, stop));
      i = stop;
    }
  }
  return out;
}

/** Highlight source for a language; unknown languages are escaped only. */
export function highlight(source, language = "") {
  const src = String(source ?? "");
  const lang = ALIASES[language] || language;
  if (lang === "html" || lang === "xml") return highlightHtml(src);
  const def = LANGS[lang];
  if (!def) return escapeHtml(src);
  let out = "";
  let i = 0;
  const n = src.length;
  while (i < n) {
    const ch = src[i];
    // comments
    if (def.line && src.startsWith(def.line, i)) {
      const end = src.indexOf("\n", i);
      const stop = end === -1 ? n : end;
      out += span("comment", src.slice(i, stop));
      i = stop;
      continue;
    }
    if (def.block && src.startsWith(def.block[0], i)) {
      const end = src.indexOf(def.block[1], i + 2);
      const stop = end === -1 ? n : end + def.block[1].length;
      out += span("comment", src.slice(i, stop));
      i = stop;
      continue;
    }
    // strings
    if (def.strings.includes(ch)) {
      const triple = def.triple && src.startsWith(ch.repeat(3), i);
      const quote = triple ? ch.repeat(3) : ch;
      let j = i + quote.length;
      while (j < n) {
        if (src[j] === "\\") { j += 2; continue; }
        if (src.startsWith(quote, j)) { j += quote.length; break; }
        if (!triple && ch !== "`" && src[j] === "\n") break;
        j++;
      }
      out += span("string", src.slice(i, j));
      i = j;
      continue;
    }
    // numbers
    if (/[0-9]/.test(ch) && !/[\w$]/.test(src[i - 1] || "")) {
      const m = /^(0x[\da-f]+|\d[\d_]*(\.\d+)?(e[+-]?\d+)?)/i.exec(src.slice(i));
      out += span("number", m[0]);
      i += m[0].length;
      continue;
    }
    // css: selectors/properties
    if (def.css) {
      const hex = /^#[0-9a-f]{3,8}\b(?=\s*[;,)}!])/i.exec(src.slice(i, i + 24));
      if (hex) {
        out += span("number", hex[0]);
        i += hex[0].length;
        continue;
      }
      const m = /^([a-z-]+)(\s*:)/i.exec(src.slice(i));
      if (m && /[{;\s]/.test(src[i - 1] || "{")) {
        out += span("attr", m[1]) + escapeHtml(m[2]);
        i += m[0].length;
        continue;
      }
    }
    // identifiers / keywords / function calls
    if (/[A-Za-z_$@]/.test(ch)) {
      const m = /^[A-Za-z_$@][\w$]*/.exec(src.slice(i));
      const word = m[0];
      const key = def.ci ? word.toLowerCase() : word;
      if (def.kw.has(key)) out += span("keyword", word);
      else if (src[i + word.length] === "(") out += span("fn", word);
      else if (/^[A-Z]/.test(word) && lang !== "sql") out += span("type", word);
      else out += escapeHtml(word);
      i += word.length;
      continue;
    }
    out += escapeHtml(ch);
    i++;
  }
  return out;
}

export const SUPPORTED_HIGHLIGHT = ["javascript", "js", "ts", "typescript", "python", "py", "sql", "html", "xml", "css", "bash", "sh", "shell", "json", "console"];
