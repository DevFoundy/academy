/* Course catalogue: instant search, filters, sorting, deep-linkable state. */
import { $, $$, esc, debounce, icon, plural } from "../core/dom.js";
import { CATALOG } from "../data/loader.js";
import { SCHOOLS, LEVEL_LABEL, SCHOOL_BY_ID } from "../data/schools.js";
import { PATHWAYS } from "../data/pathways.js";
import { AUDIENCES, catalogView, changeFilter, facetCounts, nearestCourses, relaxations, sortResults, suggestQuery, filtersFromQuery, queryFromFilters, isDevelopmentStatus, DURATION_BUCKETS } from "../core/search.js";
import { courseCard, breadcrumbs } from "../components/ui.js";
import { offerFounderNote } from "../components/founder-note.js";
import { NOTICE_SCHOOL } from "../data/professional-notice.js";

const PAGE_SIZE = 12;

/** Named tracks (sub-areas of a school), derived from the catalogue. */
const TRACKS = [...new Set(CATALOG.map((c) => c.track).filter(Boolean))].sort((a, b) => a.localeCompare(b));

/** Filters that phones keep behind the "Filters" button. */
const PANEL_KEYS = ["level", "duration", "track", "path", "prereq"];
const CARD = { headingLevel: 2 };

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
    <p class="lead">${openCount} free courses, each ending in a project. <a class="text-link" href="#/#start">Not sure where to start?</a></p>`
    }
  </div>
  <div class="wrap catalog">
    <form class="catalog-filters" role="search" aria-label="Find a course" data-filters>
      <div class="catalog-search">
        <label class="sr-only" for="catalog-q">Search ${development ? "planned courses" : "courses"}</label>
        ${icon.search}<input id="catalog-q" type="search" name="q" value="${esc(filters.q || "")}" placeholder="Try databases" autocomplete="off" enterkeyhint="search" />
      </div>
      <button class="btn btn-outline filter-toggle" type="button" aria-expanded="false" aria-controls="filter-panel" data-filter-toggle></button>
      <div class="subjects" role="group" aria-label="Subject">
        ${[{ id: "", short: "All" }, ...SCHOOLS].map((s) => `<button type="button" data-school="${s.id}">${s.color ? `<span class="subject-swatch" style="background:${s.color}" aria-hidden="true"></span>` : ""}${esc(s.short)} <span class="subject-count" data-count></span></button>`).join("")}
      </div>
      <div class="filter-panel" id="filter-panel" data-filter-panel>
        ${select("level", "Level", Object.entries(LEVEL_LABEL), filters.level, "Any level")}
        ${development ? "" : select("duration", "Length", DURATION_BUCKETS.map((d) => [d.id, d.label]), filters.duration, "Any length")}
        ${select("track", "Track", TRACKS.map((t) => [t, t]), filters.track, "Any track")}
        ${select("path", "Pathway", PATHWAYS.map((p) => [p.id, p.title]), filters.path, "Any pathway")}
        ${select("prereq", "Prerequisites", [["none", "None needed"], ["any", "Builds on other courses"]], filters.prereq, "Any")}
      </div>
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
  const toggle = $("[data-filter-toggle]", page);

  const LABELS = {
    audience: (v) => AUDIENCES.find((a) => a.id === v)?.label,
    school: (v) => SCHOOL_BY_ID.get(v)?.short,
    track: (v) => v,
    level: (v) => LEVEL_LABEL[v],
    duration: (v) => DURATION_BUCKETS.find((d) => d.id === v)?.label,
    path: (v) => PATHWAYS.find((p) => p.id === v)?.title,
    prereq: (v) => (v === "none" ? "No prerequisites" : "Builds on other courses"),
    q: (v) => `“${v}”`,
  };

  /** Count, and the button's own label, after the list or its visible part changes. */
  function drawCount() {
    const visible = Math.min(shown, list.length);
    count.textContent = `${plural(list.length, "course")}${visible < list.length ? `, showing ${visible}` : ""}`;
    moreRow.hidden = visible >= list.length;
    $("[data-more]", moreRow).textContent = `Show ${Math.min(PAGE_SIZE, list.length - visible)} more`;
  }

  /** Nothing matched: say why, then offer the smallest change that finds something. */
  function deadEnd() {
    const better = filters.q ? suggestQuery(CATALOG, filters.q) : "";
    const onlySearch = !!filters.q && !Object.keys(LABELS).some((k) => k !== "q" && filters[k]);
    const drops = onlySearch ? [] : relaxations(CATALOG, filters, PATHWAYS).slice(0, 3);
    const near = filters.q ? (better ? sortResults(catalogView(CATALOG, { q: better }).results, "relevance", true).slice(0, 3) : nearestCourses(CATALOG, filters.q)) : [];
    const drop = ({ key, count: n }) => `<li><button class="btn btn-outline" type="button" data-remove="${key}">Remove ${key === "q" ? "" : "“"}${esc(LABELS[key](filters[key]) || filters[key])}${key === "q" ? "" : "”"}<span class="drop-count">${plural(n, "course")}</span></button></li>`;
    return `<div class="dead-end">
      <h2>${filters.q ? `Nothing found for “${esc(filters.q)}”` : "No course fits all of those filters"}</h2>
      ${better ? `<p class="did-you-mean">Did you mean <button type="button" class="text-link" data-suggest="${esc(better)}">${esc(better)}</button>?</p>` : ""}
      ${drops.length ? `<p>${drops.length > 1 ? "Removing any one of these brings courses back." : "This is what is in the way."}</p><ul class="drop-list">${drops.map(drop).join("")}</ul>` : `<p>Try a broader word, <button type="button" class="text-link" data-clear>${onlySearch ? "clear the search" : "clear everything"}</button> or <a class="text-link" href="#/#start">answer three questions</a> and get a suggestion.</p>`}
    </div>${near.length ? `<div class="near"><h2>${better ? `Courses for “${esc(better)}”` : "Closest matches"}</h2><div class="grid grid-auto">${near.map((c) => courseCard(c, state)).join("")}</div></div>` : ""}`;
  }

  function draw() {
    const view = catalogView(CATALOG, filters, PATHWAYS);
    list = sortResults(view.results, filters.sort, !!filters.q);
    shown = PAGE_SIZE;
    drawCount();
    const upcomingHref = `#/courses${queryFromFilters({ ...filters, status: "development" })}`;
    results.className = list.length ? "grid grid-auto" : "";
    results.innerHTML = list.length ? list.slice(0, shown).map((c) => courseCard(c, state, CARD)).join("") : deadEnd();

    const active = Object.entries(filters).filter(([k, v]) => v && LABELS[k]);
    activeEl.innerHTML =
      active.map(([k, v]) => `<button class="chip chip-remove" type="button" data-remove="${k}" aria-label="Remove filter: ${esc(LABELS[k](v) || v)}">${esc(LABELS[k](v) || v)}${icon.close}</button>`).join("") +
      (active.length > 1 ? `<button class="chip chip-remove" type="button" data-clear>Clear all</button>` : "");

    const n = view.alsoInDevelopment;
    upcoming.hidden = !n;
    upcoming.innerHTML = n
      ? active.length
        ? `${n === 1 ? "1 course" : `${n} courses`} still being written also ${n === 1 ? "matches" : "match"}. <a class="text-link" href="${esc(upcomingHref)}">See what is coming next</a>`
        : `${n} more courses are being written. <a class="text-link" href="#/courses?status=development">See what is coming next</a>`
      : "";
    const counts = facetCounts(CATALOG, filters, "school", SCHOOLS.map((s) => s.id), PATHWAYS);
    $$("[data-school]", page).forEach((b) => {
      const total = counts.get(b.dataset.school);
      b.setAttribute("aria-pressed", String((filters.school || "") === b.dataset.school));
      b.classList.toggle("is-none", !total);
      $("[data-count]", b).textContent = total;
    });
    drawToggle();
  }

  function drawToggle() {
    const used = PANEL_KEYS.filter((k) => filters[k]).length;
    toggle.innerHTML = `${toggle.getAttribute("aria-expanded") === "true" ? "Hide filters" : "Filters"}${used ? `<span class="toggle-count">${used}<span class="sr-only"> in use</span></span>` : ""}`;
  }

  /** Put every control back in step with `filters`. */
  function syncControls() {
    for (const el of form.elements) if (el.name) el.value = filters[el.name] || "";
    $("[data-sort]", page).value = filters.sort || "relevance";
  }

  function update(next) {
    const entered = next.school === NOTICE_SCHOOL && filters.school !== NOTICE_SCHOOL;
    filters = next;
    history.replaceState(null, "", `#/courses${queryFromFilters(filters)}`);
    updateTitle();
    draw();
    if (entered) offerFounderNote(); // filtering changes the address without a navigation, so the router never sees it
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
    const school = e.target.closest("[data-school]");
    if (school) update(changeFilter(filters, "school", filters.school === school.dataset.school ? "" : school.dataset.school, CATALOG, PATHWAYS));
    if (e.target.closest("[data-filter-toggle]")) {
      toggle.setAttribute("aria-expanded", String(toggle.getAttribute("aria-expanded") !== "true"));
      drawToggle();
    }
    const suggest = e.target.closest("[data-suggest]");
    if (suggest) {
      update({ ...filters, q: suggest.dataset.suggest });
      syncControls();
      search.focus();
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
      results.insertAdjacentHTML("beforeend", list.slice(from, shown).map((c) => courseCard(c, state, CARD)).join(""));
      drawCount();
      results.children[from]?.querySelector("a")?.focus();
    }
  });

  draw();
  // The subject row scrolls sideways on phones: bring a linked subject into view.
  const pressed = $('[data-school][aria-pressed="true"]', page);
  if (filters.school && pressed) pressed.parentElement.scrollLeft = pressed.offsetLeft - pressed.parentElement.offsetLeft - 16;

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
