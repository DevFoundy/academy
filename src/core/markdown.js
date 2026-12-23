/*
 * Escape-first Markdown subset renderer for course content.
 *
 * Supported: ## / ### / #### headings, paragraphs, - and 1. lists, > quotes,
 * fenced code (```lang), pipe tables, :::note|tip|warning|example|key callouts,
 * inline `code`, **bold**, *italic*, and [links](https://… | #/…).
 *
 * Raw HTML is never passed through: all text is escaped before any markup is
 * added, and link targets are restricted to https: and in-app #/ routes.
 */
import { escapeHtml, highlight } from "./highlight.js";
import { CALLOUTS } from "./schema.js";

const CALLOUT_LABEL = { note: "Note", tip: "Tip", warning: "Watch out", example: "Example", key: "Key idea" };

export function safeUrl(url) {
  const u = String(url || "").trim();
  if (/^https:\/\/[^\s"'<>]+$/i.test(u)) return u;
  if (/^#\/[\w\-/.?=&%]*$/.test(u)) return u;
  return null;
}

/**
 * Inline formatting on a single line of text.
 *
 * Code spans are swapped for placeholders first, so bold, italic and link
 * syntax can wrap them (**`x`**, [see `y`](…)), while their contents are never
 * treated as markup. The placeholders use U+0000, which escapeHtml never emits.
 */
export function inline(text) {
  const codes = [];
  const masked = String(text ?? "").replace(/`([^`]+)`/g, (m, code) => `\u0000${codes.push(code) - 1}\u0000`);
  let s = escapeHtml(masked);
  // Link destinations may contain one level of balanced parentheses, as CommonMark allows (e.g. DOIs like 10.1016/0047-2484(92)90081-J).
  s = s.replace(/\[([^\]]+)\]\(((?:[^()\s]|\([^()\s]*\))+)\)/g, (m, label, url) => {
    const href = safeUrl(url.replace(/&amp;/g, "&"));
    if (!href) return label;
    const ext = href.startsWith("https://");
    return `<a href="${escapeHtml(href)}"${ext ? ' target="_blank" rel="noopener noreferrer"' : ""}>${label}${ext ? '<span class="sr-only"> (opens in a new tab)</span>' : ""}</a>`;
  });
  s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  s = s.replace(/(^|[^*\w])\*([^*\s][^*]*?)\*(?![*\w])/g, "$1<em>$2</em>");
  return s.replace(/\u0000(\d+)\u0000/g, (m, i) => `<code>${escapeHtml(codes[+i])}</code>`);
}

/** Markdown inline text reduced to plain words, e.g. for screen-reader legends (callers escape it). */
export function plainText(text) {
  return String(text ?? "")
    .replace(/^~~~[^\n]*\n[\s\S]*?^~~~[ \t]*$/gm, " ")
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/\[([^\]]+)\]\((?:[^()\s]|\([^()\s]*\))+\)/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/(^|[^*\w])\*([^*\s][^*]*?)\*(?![*\w])/g, "$1$2")
    .replace(/\s+/g, " ")
    .trim();
}

function renderTable(rows) {
  const cells = (r) => r.replace(/^\s*\|/, "").replace(/\|\s*$/, "").split("|").map((c) => c.trim());
  const head = cells(rows[0]);
  const body = rows.slice(2).map(cells);
  return `<div class="table-wrap" tabindex="0"><table><thead><tr>${head.map((h) => `<th scope="col">${inline(h)}</th>`).join("")}</tr></thead><tbody>${body
    .map((r) => `<tr>${r.map((c) => `<td>${inline(c)}</td>`).join("")}</tr>`)
    .join("")}</tbody></table></div>`;
}

export function renderCode(code, lang = "") {
  const label = lang ? `<span class="code-lang">${escapeHtml(lang)}</span>` : "";
  // Lines too long for a 320px phone make the block scroll, so the keyboard must reach it.
  const scrolls = String(code).split("\n").some((line) => line.length > 28);
  return `<div class="code-block">${label}<pre${scrolls ? ' tabindex="0"' : ""}><code class="language-${escapeHtml(lang || "text")}">${highlight(code, lang)}</code></pre></div>`;
}

/** "Step 2: read `x`" → "<prefix>step-2-read-x", with -2, -3… for repeats. */
function headingId(text, prefix, seen) {
  const slug = plainText(text).normalize("NFKD").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "part";
  let id = slug;
  for (let n = 2; seen.has(id); n++) id = `${slug}-${n}`;
  seen.add(id);
  return prefix + id;
}

/**
 * Render markdown to HTML. Options:
 *   headingOffset — shift heading levels (default 0: "##" → <h2>)
 *   headingIds    — a prefix: gives each heading a stable, unique id made from
 *                   its text (default none, so fragments never clash with the page)
 */
export function markdown(src, { headingOffset = 0, headingIds = "", _seen = new Set() } = {}) {
  const lines = String(src ?? "").replace(/\r\n?/g, "\n").split("\n");
  const out = [];
  let i = 0;
  const isBlank = (l) => /^\s*$/.test(l);
  const startsBlock = (l) =>
    /^(```|~~~)/.test(l) || /^#{2,4}\s/.test(l) || /^\s*[-*]\s+/.test(l) || /^\s*\d+[.)]\s+/.test(l) || /^>\s?/.test(l) || /^:::/.test(l) || /^\s*\|.*\|\s*$/.test(l);

  while (i < lines.length) {
    const line = lines[i];
    if (isBlank(line)) { i++; continue; }

    // ``` or ~~~; a block closes only on its own marker, so ~~~ can wrap text containing ```.
    const fence = /^(```|~~~)\s*([\w+-]*)\s*$/.exec(line);
    if (fence) {
      const buf = [];
      const close = new RegExp(`^${fence[1]}\\s*$`);
      i++;
      while (i < lines.length && !close.test(lines[i])) buf.push(lines[i++]);
      i++; // closing fence
      out.push(renderCode(buf.join("\n"), fence[2]));
      continue;
    }

    const callout = /^:::(\w+)\s*(.*)$/.exec(line);
    if (callout) {
      const kind = CALLOUTS.includes(callout[1]) ? callout[1] : "note";
      const title = callout[2] || CALLOUT_LABEL[kind];
      const buf = [];
      i++;
      while (i < lines.length && !/^:::\s*$/.test(lines[i])) buf.push(lines[i++]);
      i++;
      out.push(`<aside class="callout callout-${kind}"><p class="callout-title">${inline(title)}</p>${markdown(buf.join("\n"), { headingOffset, headingIds, _seen })}</aside>`);
      continue;
    }

    const h = /^(#{2,4})\s+(.*)$/.exec(line);
    if (h) {
      const level = Math.min(6, h[1].length + headingOffset);
      out.push(`<h${level}${headingIds ? ` id="${headingId(h[2], headingIds, _seen)}"` : ""}>${inline(h[2])}</h${level}>`);
      i++;
      continue;
    }

    if (/^\s*\|.*\|\s*$/.test(line) && /^\s*\|?[\s:-]+\|[\s|:-]*$/.test(lines[i + 1] || "")) {
      const rows = [];
      while (i < lines.length && /^\s*\|.*\|\s*$/.test(lines[i])) rows.push(lines[i++]);
      out.push(renderTable(rows));
      continue;
    }

    if (/^>\s?/.test(line)) {
      const buf = [];
      while (i < lines.length && /^>\s?/.test(lines[i])) buf.push(lines[i++].replace(/^>\s?/, ""));
      out.push(`<blockquote>${markdown(buf.join("\n"), { headingOffset, headingIds, _seen })}</blockquote>`);
      continue;
    }

    const ul = /^\s*[-*]\s+/.test(line);
    const ol = /^\s*\d+[.)]\s+/.test(line);
    if (ul || ol) {
      const items = [];
      const re = ul ? /^\s*[-*]\s+(.*)$/ : /^\s*\d+[.)]\s+(.*)$/;
      while (i < lines.length && re.test(lines[i])) {
        let text = re.exec(lines[i])[1];
        i++;
        // continuation lines (indented, not a new item)
        while (i < lines.length && /^\s{2,}\S/.test(lines[i]) && !re.test(lines[i])) text += " " + lines[i++].trim();
        items.push(`<li>${inline(text)}</li>`);
      }
      out.push(ul ? `<ul>${items.join("")}</ul>` : `<ol>${items.join("")}</ol>`);
      continue;
    }

    const para = [];
    while (i < lines.length && !isBlank(lines[i]) && !(para.length && startsBlock(lines[i]))) para.push(lines[i++].trim());
    out.push(`<p>${inline(para.join(" "))}</p>`);
  }
  return out.join("\n");
}
