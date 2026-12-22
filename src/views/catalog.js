/* Course catalogue: instant search, filters, sorting, deep-linkable state. */
import { $, $$, esc, debounce, plural } from "../core/dom.js";
import { CATALOG } from "../data/loader.js";
import { SCHOOLS, LEVEL_LABEL, SCHOOL_BY_ID } from "../data/schools.js";
import { PATHWAYS } from "../data/pathways.js";
import { AUDIENCES, catalogView, changeFilter, sortResults, filtersFromQuery, queryFromFilters, isDevelopmentStatus, DURATION_BUCKETS } from "../core/search.js";
import { courseCard, breadcrumbs, emptyState } from "../components/ui.js";

const PAGE_SIZE = 12;

/** Named tracks (sub-areas of a school), derived from the catalogue. */
const TRACKS = [...new Set(CATALOG.map((c) => c.track).filter(Boolean))].sort((a, b) => a.localeCompare(b));

/** Filters kept under "More filters"; the panel opens by itself when a link uses one. */
const MORE_KEYS = ["track", "path", "prereq"];

const select = (name, label, options, value, allLabel) => `
  <label class="field"><span>${label}</span>
    <select name="${name}"><option value="">${allLabel}</option>${options.map(([v, l]) => `<option value="${esc(v)}"${value === v ? " selected" : ""}>${esc(l)}</option>`).join("")}</select>
  </label>`;

/**
 * Which list ("published" or "development") was on screen when the router
 * re-rendered this same page. The router keeps the scroll position on /courses,
 * so switching lists has to move the reader to the top itself.
 */
let previousMode = null;

export default function catalog({ main, query, store, setTitle }) {
  let filters = filtersFromQuery(query);
  const development = isDevelopmentStatus(filters.status);
  const mode = development ? "development" : "published";
  if (development) delete filters.duration; // unwritten courses have no length yet
  const state = store.get();
  const openCount = CATALOG.filter((c) => c.status === "published").length;
  const upcomingCount = CATALOG.length - openCount;
  let shown = PAGE_SIZE;
  let list = [];
  let alive = true;

  const updateTitle = () => {
    const school = filters.school ? SCHOOL_BY_ID.get(filters.school) : null;
    setTitle(development ? "Coming next" : school ? `${school.name} courses` : "Courses");
  };
  updateTitle();

  const sorts = [["relevance", "Recommended"], ["title", "Title A–Z"], ["level", "Level"], ...(development ? [] : [["shortest", "Shortest first"], ["longest", "Longest first"]])];

  main.innerHTML = `
  <div data-catalog>
  <div class="wrap page-head catalog-head">
    ${breadcrumbs([{ label: "Home", href: "#/" }, ...(development ? [{ label: "Courses", href: "#/courses" }, { label: "Coming next" }] : [{ label: "Courses" }])])}
    ${
      development
        ? `<h1>Coming <em>next.</em></h1>
    <p class="lead">These ${upcomingCount} courses are still being written, so they have no lessons yet. You can read what each one plans to cover. <a class="text-link" href="#/courses">See courses you can take now</a></p>`
        : `<h1>Find your next <em>course.</em></h1>
    <p class="lead">${openCount} free courses, each ending in a project. <a class="text-link" href="#/#start">Not sure where to start?</a></p>
    <div class="segmented audience" role="group" aria-label="Show courses for">
      <button type="button" data-audience="">Everything</button>${AUDIENCES.map((a) => `<button type="button" data-audience="${a.id}">${esc(a.label)}</button>`).join("")}
    </div>`
    }
  </div>
  <div class="wrap catalog">
    <form class="catalog-filters" role="search" aria-label="Filter courses" data-filters>
      <div class="filter-main${development ? " is-short" : ""}">
        <label class="field search-field"><span>Search</span>
          <input type="search" name="q" value="${esc(filters.q || "")}" placeholder="Python, security, design…" autocomplete="off" />
        </label>
        ${select("school", "Subject", SCHOOLS.map((s) => [s.id, s.name]), filters.school, "All")}
        ${select("level", "Level", Object.entries(LEVEL_LABEL), filters.level, "All")}
        ${development ? "" : select("duration", "Length", DURATION_BUCKETS.map((d) => [d.id, d.label]), filters.duration, "Any")}
      </div>
      <details class="filter-group"${MORE_KEYS.some((k) => filters[k]) ? " open" : ""}>
        <summary>More filters</summary>
        <div class="filter-stack">
          ${TRACKS.length ? select("track", "Track", TRACKS.map((t) => [t, t]), filters.track, "All tracks") : ""}
          ${select("path", "Learning pathway", PATHWAYS.map((p) => [p.id, p.title]), filters.path, "Any pathway")}
          ${select("prereq", "Prerequisites", [["none", "No prerequisites"], ["any", "Builds on other courses"]], filters.prereq, "Any")}
        </div>
      </details>
    </form>
    <section class="catalog-results" aria-label="Courses">
      <div class="results-bar">
        <p id="results-count" class="results-count" role="status"></p>
        <label class="sort"><span class="muted small">Sort</span>
          <select name="sort" form="" data-sort>
            ${sorts.map(([v, l]) => `<option value="${v}"${(filters.sort || "relevance") === v ? " selected" : ""}>${l}</option>`).join("")}
          </select>
        </label>
      </div>
      <div class="active-filters chips" data-active></div>
      <div class="grid grid-auto" data-results></div>
      <div class="more-row" data-more-row hidden><button class="btn btn-outline" type="button" data-more></button></div>
      <p class="upcoming-note" data-upcoming hidden></p>
    </section>
  </div>
  </div>`;

  const page = $("[data-catalog]", main); // listeners live here, so they go when the page goes
  const form = $("[data-filters]", page);
  const results = $("[data-results]", page);
  const count = $("#results-count", page);
  const activeEl = $("[data-active]", page);
  const moreRow = $("[data-more-row]", page);
  const upcoming = $("[data-upcoming]", page);

  const LABELS = {
    school: (v) => SCHOOL_BY_ID.get(v)?.short,
    track: (v) => v,
    level: (v) => LEVEL_LABEL[v],
    duration: (v) => DURATION_BUCKETS.find((d) => d.id === v)?.label,
    path: (v) => PATHWAYS.find((p) => p.id === v)?.title,
    prereq: (v) => (v === "none" ? "No prerequisites" : "Has prerequisites"),
    q: (v) => `“${v}”`,
  };

  /** Count, and the button's own label, after the list or its visible part changes. */
  function drawCount() {
    const visible = Math.min(shown, list.length);
    count.textContent = `${plural(list.length, "course")}${visible < list.length ? ` · showing ${visible}` : ""}`;
    moreRow.hidden = visible >= list.length;
    $("[data-more]", moreRow).textContent = `Show ${Math.min(PAGE_SIZE, list.length - visible)} more`;
  }

  function draw() {
    const view = catalogView(CATALOG, filters, PATHWAYS);
    list = sortResults(view.results, filters.sort, !!filters.q);
    shown = PAGE_SIZE;
    drawCount();
    const upcomingHref = `#/courses${queryFromFilters({ ...filters, status: "development" })}`;
    results.innerHTML = list.length
      ? list.slice(0, shown).map((c) => courseCard(c, state)).join("")
      : emptyState("No courses match those filters", filters.q ? `Nothing matched “${filters.q}”. Try a broader search term or remove a filter.` : "Try removing a filter to see more courses.", `<button class="btn btn-outline" type="button" data-clear>Clear filters</button>`);

    const active = Object.entries(filters).filter(([k, v]) => v && LABELS[k]);
    activeEl.innerHTML =
      active.map(([k, v]) => `<button class="chip chip-remove" type="button" data-remove="${k}" aria-label="Remove filter ${esc(LABELS[k](v) || v)}">${esc(LABELS[k](v) || v)} <span aria-hidden="true">×</span></button>`).join("") +
      (active.length > 1 ? `<button class="chip chip-remove" type="button" data-clear>Clear all</button>` : "");

    const n = view.alsoInDevelopment;
    upcoming.hidden = !n;
    upcoming.innerHTML = n
      ? active.length || filters.audience
        ? `${n === 1 ? "1 course" : `${n} courses`} still being written also ${n === 1 ? "matches" : "match"}. <a class="text-link" href="${esc(upcomingHref)}">See what is coming next</a>`
        : `${n} more courses are being written. <a class="text-link" href="#/courses?status=development">See what is coming next</a>`
      : "";
    $$("[data-audience]", page).forEach((b) => b.setAttribute("aria-pressed", String((filters.audience || "") === b.dataset.audience)));
  }

  /** Put every control back in step with `filters`. */
  function syncControls() {
    for (const el of form.elements) if (el.name) el.value = filters[el.name] || "";
    $("[data-sort]", page).value = filters.sort || "relevance";
  }

  function update(next) {
    filters = next;
    history.replaceState(null, "", `#/courses${queryFromFilters(filters)}`);
    updateTitle();
    draw();
  }

  form.addEventListener("submit", (e) => e.preventDefault());
  form.addEventListener("change", (e) => {
    if (!e.target.name || e.target.name === "q") return;
    update(changeFilter(filters, e.target.name, e.target.value, CATALOG, PATHWAYS));
  });
  const search = $('input[name="q"]', form);
  search.addEventListener("input", debounce(() => {
    if (alive) update({ ...filters, q: search.value.trim() });
  }, 120));
  $("[data-sort]", page).addEventListener("change", (e) => update({ ...filters, sort: e.target.value }));

  page.addEventListener("click", (e) => {
    const audience = e.target.closest("[data-audience]");
    if (audience) {
      update(changeFilter(filters, "audience", audience.dataset.audience, CATALOG, PATHWAYS));
      syncControls();
    }
    if (e.target.closest("[data-clear]")) {
      update(development ? { status: "development" } : {});
      syncControls();
      search.focus();
    }
    const rm = e.target.closest("[data-remove]");
    if (rm) {
      update({ ...filters, [rm.dataset.remove]: "" });
      syncControls();
      // the chip that had focus is gone; stay in the same place
      ($("[data-remove]", activeEl) || search).focus();
    }
    if (e.target.closest("[data-more]")) {
      const from = shown;
      shown += PAGE_SIZE;
      results.insertAdjacentHTML("beforeend", list.slice(from, shown).map((c) => courseCard(c, state)).join(""));
      drawCount();
      results.children[from]?.querySelector("a")?.focus();
    }
  });

  draw();

  if (previousMode && previousMode !== mode) {
    window.scrollTo({ top: 0 });
    const h1 = $("h1", page);
    h1.setAttribute("tabindex", "-1");
    h1.focus({ preventScroll: true });
  }
  previousMode = null;

  return () => {
    alive = false;
    previousMode = /^#\/courses(\?|$)/.test(location.hash) ? mode : null;
  };
}
