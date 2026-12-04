/* Course catalogue: instant search, filters, sorting, deep-linkable state. */
import { $, $$, esc, debounce } from "../core/dom.js";
import { CATALOG } from "../data/loader.js";
import { SCHOOLS, LEVEL_LABEL, SCHOOL_BY_ID } from "../data/schools.js";
import { PATHWAYS } from "../data/pathways.js";
import { filterCatalog, sortResults, filtersFromQuery, queryFromFilters, DURATION_BUCKETS } from "../core/search.js";
import { courseCard, breadcrumbs, emptyState } from "../components/ui.js";

/** Named tracks (sub-areas of a school), derived from the catalogue. */
const TRACKS = [...new Set(CATALOG.map((c) => c.track).filter(Boolean))].sort((a, b) => a.localeCompare(b));

const select = (name, label, options, value, allLabel) => `
  <label class="field"><span>${label}</span>
    <select name="${name}"><option value="">${allLabel}</option>${options.map(([v, l]) => `<option value="${esc(v)}"${value === v ? " selected" : ""}>${esc(l)}</option>`).join("")}</select>
  </label>`;

export default function catalog({ main, query, store, setTitle }) {
  let filters = filtersFromQuery(query);
  const state = store.get();
  const school = filters.school ? SCHOOL_BY_ID.get(filters.school) : null;
  setTitle(school ? `${school.name} courses` : "Courses");

  main.innerHTML = `
  <div class="wrap page-head">
    ${breadcrumbs([{ label: "Home", href: "#/" }, { label: "Courses" }])}
    <p class="label" style="margin-top:1.2rem"><span class="star" aria-hidden="true"></span>Catalogue</p>
    <h1>Find your next <em>course.</em></h1>
    <p class="lead">${CATALOG.filter((c) => c.status === "published").length} published courses and ${CATALOG.filter((c) => c.status !== "published").length} in development across ${SCHOOLS.length} schools. Courses in development show their planned syllabus only.</p>
  </div>
  <div class="wrap catalog">
    <form class="catalog-filters" role="search" aria-label="Filter courses" data-filters>
      <label class="field search-field"><span>Search</span>
        <input type="search" name="q" value="${esc(filters.q || "")}" placeholder="Python, security, design…" autocomplete="off" />
      </label>
      <details class="filter-group" open>
        <summary>Filters</summary>
        <div class="filter-stack">
          ${select("school", "Subject", SCHOOLS.map((s) => [s.id, s.name]), filters.school, "All subjects")}
          ${TRACKS.length ? select("track", "Track", TRACKS.map((t) => [t, t]), filters.track, "All tracks") : ""}
          ${select("level", "Skill level", Object.entries(LEVEL_LABEL), filters.level, "All levels")}
          ${select("duration", "Estimated duration", DURATION_BUCKETS.map((d) => [d.id, d.label]), filters.duration, "Any length")}
          ${select("path", "Learning pathway", PATHWAYS.map((p) => [p.id, p.title]), filters.path, "Any pathway")}
          ${select("prereq", "Prerequisites", [["none", "No prerequisites"], ["any", "Builds on other courses"]], filters.prereq, "Any")}
          ${select("status", "Course status", [["published", "Published"], ["draft", "In development"]], filters.status, "All")}
          <button class="btn btn-ghost btn-sm" type="button" data-clear>Clear all filters</button>
        </div>
      </details>
    </form>
    <section class="catalog-results" aria-labelledby="results-count">
      <div class="results-bar">
        <p id="results-count" class="results-count" aria-live="polite"></p>
        <label class="sort"><span class="muted small">Sort</span>
          <select name="sort" form="" data-sort>
            ${[["relevance", "Recommended"], ["title", "Title A–Z"], ["level", "Level"], ["shortest", "Shortest first"], ["longest", "Longest first"]].map(([v, l]) => `<option value="${v}"${(filters.sort || "relevance") === v ? " selected" : ""}>${l}</option>`).join("")}
          </select>
        </label>
      </div>
      <div class="active-filters chips" data-active></div>
      <div class="grid grid-auto" data-results></div>
    </section>
  </div>`;

  const form = $("[data-filters]", main);
  const results = $("[data-results]", main);
  const count = $("#results-count", main);
  const activeEl = $("[data-active]", main);

  function draw() {
    const list = sortResults(filterCatalog(CATALOG, filters, PATHWAYS), filters.sort, !!filters.q);
    const pub = list.filter((c) => c.status === "published").length;
    count.textContent = `${list.length} course${list.length === 1 ? "" : "s"}${list.length ? ` · ${pub} published` : ""}`;
    results.innerHTML = list.length
      ? list.map((c) => courseCard(c, state)).join("")
      : emptyState("No courses match those filters", filters.q ? `Nothing matched “${filters.q}”. Try a broader search term or remove a filter.` : "Try removing a filter to see more courses.", `<button class="btn btn-outline" type="button" data-clear>Clear filters</button>`);
    const labels = {
      school: (v) => SCHOOL_BY_ID.get(v)?.short,
      track: (v) => v,
      level: (v) => LEVEL_LABEL[v],
      duration: (v) => DURATION_BUCKETS.find((d) => d.id === v)?.label,
      path: (v) => PATHWAYS.find((p) => p.id === v)?.title,
      prereq: (v) => (v === "none" ? "No prerequisites" : "Has prerequisites"),
      status: (v) => (v === "published" ? "Published" : "In development"),
      q: (v) => `“${v}”`,
    };
    activeEl.innerHTML = Object.entries(filters)
      .filter(([k, v]) => v && labels[k])
      .map(([k, v]) => `<button class="chip chip-remove" type="button" data-remove="${k}" aria-label="Remove filter ${esc(labels[k](v) || v)}">${esc(labels[k](v) || v)} <span aria-hidden="true">×</span></button>`)
      .join("");
  }

  function sync() {
    history.replaceState(null, "", `#/courses${queryFromFilters(filters)}`);
    const sch = filters.school ? SCHOOL_BY_ID.get(filters.school) : null;
    setTitle(sch ? `${sch.name} courses` : "Courses");
    draw();
  }

  form.addEventListener("submit", (e) => e.preventDefault());
  form.addEventListener("change", (e) => {
    if (e.target.name && e.target.name !== "q") {
      filters = { ...filters, [e.target.name]: e.target.value };
      sync();
    }
  });
  $('input[name="q"]', form).addEventListener("input", debounce((e) => {
    filters = { ...filters, q: e.target.value.trim() };
    sync();
  }, 120));
  $("[data-sort]", main).addEventListener("change", (e) => {
    filters = { ...filters, sort: e.target.value };
    sync();
  });
  main.addEventListener("click", (e) => {
    if (e.target.closest("[data-clear]")) {
      filters = {};
      $$("select", form).forEach((s) => (s.value = ""));
      $('input[name="q"]', form).value = "";
      sync();
    }
    const rm = e.target.closest("[data-remove]");
    if (rm) {
      const k = rm.dataset.remove;
      filters = { ...filters, [k]: "" };
      const el = form.elements[k];
      if (el) el.value = "";
      sync();
    }
  });
  if (matchMedia("(max-width: 860px)").matches) $(".filter-group", main).open = false;
  draw();
}
