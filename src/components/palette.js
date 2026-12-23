/* Command-palette search (Ctrl/⌘+K or "/"): instant results across courses, lessons, labs and pages. */
import { esc, icon } from "../core/dom.js";
import { CATALOG } from "../data/loader.js";
import { filterCatalog, sortResults, searchLessons, suggestQuery, highlightTerms } from "../core/search.js";
import { LABS } from "../labs/registry.js";
import { PATHWAYS } from "../data/pathways.js";

const PAGES = [
  { title: "Course catalogue", href: "#/courses", hint: "Browse and filter every course" },
  { title: "My learning", href: "#/dashboard", hint: "Progress, notes, bookmarks, history" },
  { title: "Learning pathways", href: "#/paths", hint: "Structured routes through courses" },
  { title: "Interactive labs", href: "#/labs", hint: "Code, Prompt, AI Concepts, SQL, Algorithms" },
  { title: "Account and data", href: "#/account", hint: "Sign in, sync, export or delete your data" },
  { title: "About the Academy", href: "#/about", hint: "Mission, approach, certificates" },
];

let dialog;

function results(q) {
  const items = [];
  const courses = sortResults(filterCatalog(CATALOG, { q }), "relevance", !!q).slice(0, q ? 6 : 5);
  courses.forEach((c) => items.push({ kind: c.status === "published" ? "Course" : "Planned", title: c.title, hint: c.summary, href: `#/course/${c.id}` }));
  if (q) {
    searchLessons(CATALOG, q, 6).forEach((r) => items.push({ kind: "Lesson", title: r.lesson.title, hint: `${r.course.title} · ${r.module.title}`, href: `#/learn/${r.course.id}/${r.lesson.id}` }));
    const ql = q.toLowerCase();
    LABS.filter((l) => `${l.title} ${l.summary}`.toLowerCase().includes(ql)).forEach((l) => items.push({ kind: "Lab", title: l.title, hint: l.summary, href: `#/labs/${l.id}` }));
    PATHWAYS.filter((p) => `${p.title} ${p.tagline}`.toLowerCase().includes(ql)).forEach((p) => items.push({ kind: "Pathway", title: p.title, hint: p.tagline, href: `#/paths/${p.id}` }));
    PAGES.filter((p) => `${p.title} ${p.hint}`.toLowerCase().includes(ql)).forEach((p) => items.push({ kind: "Page", ...p }));
  } else PAGES.slice(0, 4).forEach((p) => items.push({ kind: "Page", ...p }));
  return items;
}

export function openPalette() {
  if (!dialog) {
    dialog = document.createElement("dialog");
    dialog.className = "palette";
    dialog.setAttribute("aria-label", "Search the Academy");
    dialog.innerHTML = `
      <div class="palette-input">${icon.search}
        <label class="sr-only" for="palette-q">Search courses, lessons, labs and pages</label>
        <input id="palette-q" type="search" autocomplete="off" placeholder="Search courses, lessons, labs…" role="combobox" aria-expanded="true" aria-controls="palette-list" aria-autocomplete="list" />
        <button class="icon-btn" type="button" data-close aria-label="Close search">${icon.close}</button>
      </div>
      <div class="palette-results" id="palette-list" role="listbox" aria-label="Results"></div>
      <div class="palette-foot"><span><kbd>↑</kbd> <kbd>↓</kbd> to move</span><span><kbd>Enter</kbd> to open</span><span><kbd>Esc</kbd> to close</span></div>`;
    document.body.append(dialog);
    const input = dialog.querySelector("input");
    const list = dialog.querySelector(".palette-results");
    let active = 0;
    const draw = () => {
      const q = input.value.trim();
      let items = results(q);
      const better = items.length ? "" : suggestQuery(CATALOG, q);
      if (better) items = results(better);
      active = Math.min(active, Math.max(0, items.length - 1));
      list.innerHTML = items.length
        ? (better ? `<p class="muted" role="presentation" style="margin:0;padding:0.6rem 0.75rem">Nothing for “${esc(q)}”. Showing results for “${esc(better)}”.</p>` : "") + items
            .map(
              (it, i) =>
                `<a href="${esc(it.href)}" role="option" id="pal-${i}" aria-selected="${i === active}"><span class="kind">${esc(it.kind)}</span><span><strong>${highlightTerms(esc(it.title), better || q)}</strong><small>${esc(it.hint || "")}</small></span><span aria-hidden="true">→</span></a>`,
            )
            .join("")
        : `<p class="muted" style="padding:1rem">No results for “${esc(q)}”. Try a broader word such as “python”, “security” or “design”.</p>`;
      input.setAttribute("aria-activedescendant", items.length ? `pal-${active}` : "");
    };
    input.addEventListener("input", () => ((active = 0), draw()));
    input.addEventListener("keydown", (e) => {
      const links = [...list.querySelectorAll("a")];
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        active = (active + (e.key === "ArrowDown" ? 1 : -1) + links.length) % Math.max(1, links.length);
        links.forEach((l, i) => l.setAttribute("aria-selected", String(i === active)));
        links[active]?.scrollIntoView({ block: "nearest" });
        input.setAttribute("aria-activedescendant", `pal-${active}`);
      } else if (e.key === "Enter" && links[active]) {
        e.preventDefault();
        location.hash = links[active].getAttribute("href");
        dialog.close();
      }
    });
    list.addEventListener("click", (e) => e.target.closest("a") && dialog.close());
    dialog.addEventListener("click", (e) => {
      if (e.target === dialog || e.target.closest("[data-close]")) dialog.close();
    });
    dialog._draw = draw;
  }
  const input = dialog.querySelector("input");
  input.value = "";
  dialog._draw();
  dialog.showModal();
  input.focus();
}
