/* My learning: one next step, this week, courses in progress, review, and the learner's notes, bookmarks and history. */
import { SCHOOL_BY_ID, LEVEL_LABEL } from "../data/schools.js";
import { $, $$, esc, formatHours, timeAgo, formatDate, plural, icon, download, debounce, toast } from "../core/dom.js";
import { CATALOG, CATALOG_BY_ID } from "../data/loader.js";
import { courseProgress } from "../core/progress.js";
import { nextAction, courseStep, stepTitle, stepCta, inProgress, recommendReason, suggestCourses } from "../core/next-action.js";
import { rhythm } from "../core/activity.js";
import { reviewSummary } from "../core/review.js";
import { dueLabel } from "../core/review-session.js";
import { listNotes, filterNotes, notesMarkdown } from "../core/notes-export.js";
import { PATHWAYS } from "../data/pathways.js";
import { arrow, emptyState } from "../components/ui.js";
import { bloom } from "../components/bloom.js";
import { spreadHtml } from "../components/spread.js";
import { coverSvg } from "../data/covers.js";
import { mountWelcomeCompanion } from "../components/study-helper.js";
import * as account from "../services/account.js";

const TABS = [
  ["overview", "Overview"],
  ["notes", "Notes"],
  ["bookmarks", "Bookmarks"],
  ["history", "Practice history"],
  ["completed", "Completed"],
];
const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
/** The course each learning pathway opens with. */
const STARTERS = [...new Set(PATHWAYS.map((p) => p.courses[0]))];
/** Notes longer than this open on request. */
const LONG_NOTE = 360;

function lessonTitle(entry, lessonId) {
  for (const m of entry?.modules || []) for (const l of m.lessons) if (l.id === lessonId) return { lesson: l.title, module: m.title };
  return null;
}

/* ------------------------------------------------------------ overview */

function nextStepHtml(action, state) {
  const { course } = action;
  const p = course && courseProgress(course, state.courses[course.id]);
  const rs = reviewSummary(state.labs.review);
  // The flower shows the course; for a review, the share of questions that are up to date.
  const flower = action.kind === "review" ? { percent: rs.total ? ((rs.total - rs.due) / rs.total) * 100 : 0 } : { percent: p?.lessonPercent || 0 };
  const context =
    action.kind === "start"
      ? `Suggested course · ${esc(LEVEL_LABEL[course.level])} · ${plural(course.lessons, "lesson")}, about ${formatHours(course.hours)}`
      : course
        ? `<a href="#/course/${course.id}">${esc(course.title)}</a> · ${p.lessonsDone} of ${plural(p.lessonsTotal, "lesson")} finished`
        : "";
  return `<section class="next-step" aria-labelledby="next-h">
    <div class="next-text">
      ${context ? `<p class="next-course">${context}</p>` : ""}
      <h2 id="next-h">${esc(action.title)}</h2>
      <p class="next-reason">${esc(action.reason)}</p>
      <div class="actions"><a class="btn" href="${esc(action.href)}">${esc(action.cta)} ${arrow}</a>${action.alt ? `<a class="next-alt" href="${esc(action.alt.href)}">${esc(action.alt.label)}</a>` : ""}</div>
    </div>
    ${bloom({ ...flower, size: 300, className: "next-bloom" })}
  </section>`;
}

/** Words for the learner's rhythm. Rest is normal, and nothing earned is described as gone. */
function rhythmText(r) {
  if (!r.total) return "Finish a lesson, try an exercise or answer a review question, and that day's petal fills.";
  if (r.current > 1) return `${r.current} learning days in this run. Up to two rest days in a row are part of it.`;
  return `${plural(r.total, "learning day")} so far, and ${r.total === 1 ? "it always counts" : "they all still count"}. Rest days are fine.`;
}
const weekHeadline = (r) => (r.goalMet ? `${plural(r.thisWeek, "day")} this week. Goal met.` : `${r.thisWeek} of ${plural(r.goal, "day")} this week`);

function weekHtml(r) {
  const active = r.week.map((d, i) => d.active && DAYS[i]).filter(Boolean);
  const today = r.week.findIndex((d) => d.today);
  return `<section class="week" aria-labelledby="week-h">
    <div class="week-bloom">
      ${bloom({ petals: r.week.map((d) => (d.active ? 1 : 0)), current: today, size: 148, label: `${active.length ? `You learned on ${active.join(", ")}.` : "No learning days yet this week."} Today is ${DAYS[today]}.` })}
      ${DAYS.map((d, i) => `<span class="week-day${r.week[i].today ? " is-today" : ""}" style="--a:${(360 / 7) * i}deg" aria-hidden="true">${d[0]}</span>`).join("")}
    </div>
    <div class="week-text">
      <h2 id="week-h" data-week-headline>${weekHeadline(r)}</h2>
      <p class="muted">${rhythmText(r)}</p>
      <details class="goal">
        <summary><span>Weekly goal: <span data-goal-now>${plural(r.goal, "day")}</span></span></summary>
        <fieldset><legend class="sr-only">How many days a week would you like to learn?</legend>
          <div class="goal-picks">${[1, 2, 3, 4, 5, 6, 7].map((n) => `<label><input type="radio" name="goal" value="${n}"${n === r.goal ? " checked" : ""}><span>${n}<span class="sr-only"> ${n === 1 ? "day" : "days"}</span></span></label>`).join("")}</div>
          <p class="small muted">Pick what fits your week. You can change it whenever you like.</p>
        </fieldset>
      </details>
    </div>
  </section>`;
}

function coursesHtml(state, guest) {
  const list = inProgress(state, CATALOG_BY_ID);
  if (!list.length) return "";
  return `<section aria-labelledby="ip-h"><h2 id="ip-h">Courses in progress</h2>
    <ul class="rows">${list
      .map(({ entry, c }) => {
        const p = courseProgress(entry, c);
        const step = courseStep(entry, c, { guest });
        const prefix = step.kind === "resume" ? "Next: " : "";
        return `<li class="course-row">
          ${bloom({ percent: p.lessonPercent, size: 60 })}
          <div class="row-main">
            <h3><a href="#/course/${entry.id}">${esc(entry.title)}</a></h3>
            <p>${step.kind === "locked" ? "The lessons open to guests are finished. Sign in for the rest." : `${prefix}${esc(stepTitle(step))}`}</p>
            <p class="small muted">${p.lessonsDone} of ${plural(p.lessonsTotal, "lesson")}${c.lastAt ? ` · last studied ${timeAgo(c.lastAt)}` : ""}</p>
          </div>
          <a class="btn btn-outline" href="${step.href}" aria-label="${esc(`${stepCta(step)}, ${entry.title}`)}">${esc(stepCta(step))}</a>
        </li>`;
      })
      .join("")}</ul>
  </section>`;
}

function reviewHtml(state, isHero) {
  const s = reviewSummary(state.labs.review);
  const body = !s.total
    ? `<p>Answer the knowledge check in a lesson and its questions come back here later, a few at a time, so they stay with you.</p>`
    : !s.on
      ? `<p>Reviews are paused. ${s.total === 1 ? "Your question is" : `Your ${s.total} questions are`} kept as you left them.</p><a class="btn btn-outline" href="#/review">Open review</a>`
      : s.due
        ? `<p><strong>${plural(s.due, "question")}</strong> ready to revisit, from lessons you've done.</p>${isHero ? "" : `<a class="btn btn-outline" href="#/review">Start review</a>`}`
        : `<p>You're up to date with all ${plural(s.total, "question")}.${s.nextDue ? ` The next ones are ready ${dueLabel(s.nextDue)}.` : ""}</p><a class="text-link" href="#/review">Practise early</a>`;
  return `<section aria-labelledby="rv-h"><h2 id="rv-h">Review</h2>${body}${s.total && s.on ? spreadHtml(state.labs.review) : ""}</section>`;
}

function savedHtml(state) {
  const items = [
    ...listNotes(state, CATALOG_BY_ID).map((n) => ({ at: n.updatedAt, href: `#/learn/${n.course}/${n.lesson}`, title: n.text.trim().split("\n")[0].slice(0, 140), sub: `Note on ${n.lessonTitle}`, glyph: icon.note })),
    ...bookmarkList(state).map((b) => ({ at: b.at, href: `#/learn/${b.course}/${b.lesson}`, title: b.lessonTitle, sub: `Bookmark in ${b.courseTitle}`, glyph: icon.bookmark })),
  ].sort((a, b) => b.at - a.at);
  return `<section aria-labelledby="sv-h"><h2 id="sv-h">Notes and bookmarks</h2>${
    items.length
      ? `<ul class="rows">${items.slice(0, 4).map((x) => `<li><a class="link-row" href="${esc(x.href)}">${x.glyph}<span><strong>${esc(x.title)}</strong><span class="small muted">${esc(x.sub)}</span></span><span class="small muted">${timeAgo(x.at)}</span></a></li>`).join("")}</ul>`
      : `<p>Keep a note or a bookmark in any lesson and it shows up here.</p>`
  }</section>`;
}

function recentHtml(state) {
  const items = state.recent.map((r) => ({ r, entry: CATALOG_BY_ID.get(r.course), t: lessonTitle(CATALOG_BY_ID.get(r.course), r.lesson) })).filter((x) => x.t);
  if (!items.length) return "";
  return `<section aria-labelledby="rc-h"><h2 id="rc-h">Recently viewed</h2><ul class="rows">${items
    .slice(0, 5)
    .map(({ r, entry, t }) => `<li><a class="link-row" href="#/learn/${entry.id}/${r.lesson}"><span><strong>${esc(t.lesson)}</strong><span class="small muted">${esc(entry.title)}</span></span><span class="small muted">${timeAgo(r.at)}</span></a></li>`)
    .join("")}</ul></section>`;
}

function suggestedHtml(state, action) {
  const recs = suggestCourses(state, { catalog: CATALOG, starters: STARTERS, limit: 4 }).filter((c) => c.id !== (action.kind === "start" && action.course.id)).slice(0, 3);
  if (!recs.length) return "";
  return `<section aria-labelledby="rec-h"><h2 id="rec-h">Courses you might like next</h2><ul class="rows">${recs
    .map(
      (c) => `<li><a class="link-row is-course" href="#/course/${c.id}"><span class="row-cover" aria-hidden="true">${coverSvg({ id: c.id, school: c.school, title: c.title, label: "" })}</span><span><strong>${esc(c.title)}</strong><span class="small muted">${esc(recommendReason(c, state, CATALOG_BY_ID))}</span><span class="small muted">${esc(SCHOOL_BY_ID.get(c.school)?.short || "")} · ${esc(LEVEL_LABEL[c.level])} · ${formatHours(c.hours)}</span></span></a></li>`,
    )
    .join("")}</ul></section>`;
}

function overview(state, { guest }) {
  const action = nextAction(state, { catalog: CATALOG, catalogById: CATALOG_BY_ID, starters: STARTERS, guest });
  return `<div class="lead-grid">${nextStepHtml(action, state)}${weekHtml(rhythm(state.labs.activity))}</div>
    ${coursesHtml(state, guest)}
    <div class="pair">${reviewHtml(state, action.kind === "review")}${savedHtml(state)}</div>
    <div class="pair">${recentHtml(state)}${suggestedHtml(state, action)}</div>`;
}

/* ------------------------------------------------------------ notes */

// What the learner is looking for, kept across a redraw when synced data arrives.
let search = { q: "", course: "" };

/** Escaped text with the search words marked. */
function marked(text, q) {
  const words = q.split(/\s+/).filter(Boolean).map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  if (!words.length) return esc(text);
  return text
    .split(new RegExp(`(${words.join("|")})`, "gi"))
    .map((part, i) => (i % 2 ? `<mark>${esc(part)}</mark>` : esc(part)))
    .join("");
}

function noteHtml(n, q) {
  const long = n.text.length > LONG_NOTE || n.text.split("\n").length > 7;
  const id = `note-${n.key.replace(/[^\w-]/g, "-")}`;
  const title = `${marked(n.lessonTitle, q)}${n.reflection ? " (reflection)" : ""}`;
  return `<li class="note">
    <div class="note-head"><h3>${n.exists ? `<a href="#/learn/${esc(n.course)}/${esc(n.lesson)}">${title}</a>` : title}</h3><p class="small muted">${esc(n.courseTitle)} · edited ${timeAgo(n.updatedAt)}</p></div>
    <div><p class="note-text${long && !q ? " is-short" : ""}" id="${id}">${marked(n.text, q)}</p>
    ${long ? `<button class="btn btn-ghost btn-sm" type="button" data-expand aria-controls="${id}" aria-expanded="${!!q}">${q ? "Show less" : "Show the whole note"}</button>` : ""}</div>
  </li>`;
}

function mountNotes(panel, state) {
  const all = listNotes(state, CATALOG_BY_ID);
  if (!all.length) {
    panel.innerHTML = emptyState("No notes yet", "Open Notes beside any lesson and write in your own words. They're saved as you type and collected here.", `<a class="btn" href="#/dashboard">Back to your next step</a>`);
    return;
  }
  const courses = [...new Map(all.map((n) => [n.course, n.courseTitle]))].sort((a, b) => a[1].localeCompare(b[1]));
  if (!courses.some(([id]) => id === search.course)) search.course = "";
  panel.innerHTML = `<form class="note-tools" role="search" aria-label="Your notes">
      <label class="field"><span>Search notes</span><input type="search" name="q" value="${esc(search.q)}" autocomplete="off" /></label>
      <label class="field"><span>Course</span><select name="course"><option value="">All courses</option>${courses.map(([id, title]) => `<option value="${esc(id)}"${id === search.course ? " selected" : ""}>${esc(title)}</option>`).join("")}</select></label>
      <button class="btn btn-outline" type="button" data-export>${icon.download} <span></span></button>
    </form>
    <p class="small muted" role="status" data-count></p>
    <ul class="note-list"></ul>`;
  const form = $("form", panel);
  let shown = [];
  const draw = () => {
    search = { q: form.q.value.trim(), course: form.course.value };
    shown = filterNotes(all, search);
    const narrowed = shown.length !== all.length;
    $("[data-count]", panel).textContent = shown.length ? (narrowed ? `${shown.length} of ${plural(all.length, "note")}` : plural(all.length, "note")) : "No notes match. Try fewer words or another course.";
    $(".note-list", panel).innerHTML = shown.map((n) => noteHtml(n, search.q)).join("");
    const btn = $("[data-export]", panel);
    btn.disabled = !shown.length;
    $("span", btn).textContent = narrowed && shown.length ? `Export ${plural(shown.length, "note")}` : "Export all notes";
  };
  draw();
  form.addEventListener("submit", (e) => e.preventDefault());
  form.addEventListener("input", debounce(draw, 120));
  panel.addEventListener("click", (e) => {
    if (e.target.closest("[data-export]")) {
      download("devfoundy-notes.md", notesMarkdown(shown), "text/markdown;charset=utf-8");
      toast(`Exported ${plural(shown.length, "note")} as Markdown`);
    }
    const more = e.target.closest("[data-expand]");
    if (more) {
      const open = more.getAttribute("aria-expanded") !== "true";
      more.setAttribute("aria-expanded", String(open));
      more.textContent = open ? "Show less" : "Show the whole note";
      document.getElementById(more.getAttribute("aria-controls")).classList.toggle("is-short", !open);
    }
  });
}

/* ------------------------------------------------------------ bookmarks */

function bookmarkList(state) {
  return Object.entries(state.bookmarks)
    .filter(([, b]) => b.on)
    .map(([key, b]) => {
      const [course, lesson] = key.split("/");
      const entry = CATALOG_BY_ID.get(course);
      const t = lessonTitle(entry, lesson);
      return t && { key, course, lesson, at: b.at, lessonTitle: t.lesson, moduleTitle: t.module, courseTitle: entry.title };
    })
    .filter(Boolean)
    .sort((a, b) => b.at - a.at);
}

function mountBookmarks(panel, store, onCount) {
  const list = bookmarkList(store.get());
  if (!list.length) {
    panel.innerHTML = emptyState("No bookmarks yet", "Press Bookmark at the top of any lesson to find it here later.", `<a class="btn" href="#/dashboard">Back to your next step</a>`);
    return;
  }
  const kept = (b) => `<a class="link-row" href="#/learn/${esc(b.course)}/${esc(b.lesson)}"><span><strong>${esc(b.lessonTitle)}</strong><span class="small muted">${esc(b.courseTitle)} · ${esc(b.moduleTitle)}</span></span><span class="small muted">${timeAgo(b.at)}</span></a><button class="icon-btn" type="button" data-remove aria-label="Remove bookmark: ${esc(b.lessonTitle)}">${icon.close}</button>`;
  const gone = (b) => `<p class="undo-row"><span>Removed “${esc(b.lessonTitle)}”.</span> <button class="btn btn-ghost btn-sm" type="button" data-undo>Undo</button></p>`;
  panel.innerHTML = `<ul class="rows bookmark-list">${list.map((b, i) => `<li data-i="${i}">${kept(b)}</li>`).join("")}</ul><p class="sr-only" role="status"></p>`;
  panel.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-remove], [data-undo]");
    if (!btn) return;
    const li = btn.closest("li");
    const b = list[li.dataset.i];
    const undo = btn.hasAttribute("data-undo");
    // Another tab may already have changed it, so set it to what was asked for instead of flipping it.
    if (store.isBookmarked(b.course, b.lesson) !== undo) store.toggleBookmark(b.course, b.lesson);
    li.innerHTML = undo ? kept(b) : gone(b);
    $(undo ? "[data-remove]" : "[data-undo]", li).focus();
    $("[role=status]", panel).textContent = undo ? "Bookmark restored." : "Bookmark removed. Undo is available.";
    onCount();
  });
}

/* ------------------------------------------------------------ history, completed */

const KIND_LABEL = { exercise: "Exercise", assessment: "Assessment", lab: "Lab" };

function historyHtml(state) {
  if (!state.practice.length) return emptyState("No practice yet", "Exercises you run and assessments you take are listed here, so you can see what you've practised.", `<a class="btn" href="#/dashboard">Back to your next step</a>`);
  const link = (p) => {
    const entry = CATALOG_BY_ID.get(p.course);
    if (!entry || entry.status !== "published") return "";
    if (p.kind === "assessment") return p.ref === "final" || entry.modules.some((m) => m.id === p.ref) ? `#/learn/${entry.id}/assessment/${p.ref}` : "";
    return lessonTitle(entry, p.ref) ? `#/learn/${entry.id}/${p.ref}` : "";
  };
  return `<ul class="rows history">${state.practice
    .slice(0, 100)
    .map((p) => {
      const href = link(p);
      const label = esc(p.label || p.ref);
      return `<li><span class="history-what"><strong>${href ? `<a href="${esc(href)}">${label}</a>` : label}</strong><span class="small muted">${esc(KIND_LABEL[p.kind] || p.kind)} · ${timeAgo(p.at)}</span></span><span class="history-result">${p.score !== undefined ? `${esc(p.score)}% · ` : ""}${p.passed ? `<span class="ok-text">${icon.check} Passed</span>` : `<span class="muted">Not yet</span>`}</span></li>`;
    })
    .join("")}</ul>${state.practice.length > 100 ? `<p class="small muted">Showing the latest 100 of ${state.practice.length}.</p>` : ""}`;
}

function completedHtml(state) {
  const list = Object.entries(state.courses)
    .map(([id, c]) => ({ entry: CATALOG_BY_ID.get(id), c }))
    .filter((x) => x.entry?.status === "published" && x.c.completedAt)
    .sort((a, b) => b.c.completedAt - a.c.completedAt);
  if (!list.length) return emptyState("No completed courses yet", "Finish every lesson, pass the assessments and tick off the project milestones to complete a course and get its certificate.", `<a class="btn" href="#/dashboard">Back to your next step</a>`);
  return `<ul class="rows">${list
    .map(({ entry, c }) => {
      const cert = state.certificates[entry.id];
      return `<li class="course-row">${bloom({ percent: 100, size: 60 })}<div class="row-main"><h3><a href="#/course/${entry.id}">${esc(entry.title)}</a></h3><p class="small muted">Completed ${formatDate(c.completedAt)}${cert ? ` · certificate ${esc(cert.id)}` : ""}</p></div><a class="btn btn-outline" href="#/certificate/${entry.id}" aria-label="${esc(`${cert ? "View" : "Get"} certificate, ${entry.title}`)}">${cert ? "View certificate" : "Get certificate"}</a></li>`;
    })
    .join("")}</ul>`;
}

/* ------------------------------------------------------------ page */

function savedWhere(state) {
  if (account.currentUser() && account.syncStatus().auth === "signed-in") return `Saved to your account and synced to your devices. <a href="#/account">Account and sync</a>`;
  const here = `Saved in this browser${state.migratedFrom ? ", including progress from the previous Academy" : ""}.`;
  if (account.isUnconfirmed()) return `${here} We can't confirm your sign-in right now, so this is the copy on this device.`;
  return `${here} <a href="#/account">${account.isConfigured() ? "Sign in or export your data" : "Export your data"}</a> to keep a copy elsewhere.`;
}

export default function dashboard({ main, store, query, setTitle, guest, background }) {
  setTitle("My learning");
  const tab = TABS.some(([id]) => id === query.tab) ? query.tab : "overview";
  const state = store.get();
  const name = state.profile.displayName;
  // A background redraw keeps the search, and the cursor in it.
  const box = background && document.activeElement?.matches?.(".note-tools [name=q]") ? document.activeElement : null;
  const caret = box && [box.selectionStart, box.selectionEnd];
  if (box) search.q = box.value;
  else if (!background) search = { q: "", course: "" };

  const counts = () => ({ notes: listNotes(store.get(), CATALOG_BY_ID).length, bookmarks: bookmarkList(store.get()).length });
  const count = (id) => (id in counts() ? ` <span class="count" data-n="${id}">${counts()[id]}</span>` : "");
  main.innerHTML = `
  <div class="wrap dash">
    <header class="dash-head">
      <h1>${name ? `Welcome back, ${esc(name)}` : "My learning"}</h1>
      <p class="small muted">${savedWhere(state)}</p>
    </header>
    <nav class="tabs" aria-label="My learning sections">${TABS.map(([id, label]) => `<a href="#/dashboard${id === "overview" ? "" : `?tab=${id}`}"${tab === id ? ' aria-current="page"' : ""}>${label}${count(id)}</a>`).join("")}</nav>
    <div class="dash-panel"></div>
  </div>`;
  const panel = $(".dash-panel", main);
  if (tab === "notes") mountNotes(panel, state);
  else if (tab === "bookmarks") mountBookmarks(panel, store, () => ($('[data-n="bookmarks"]', main).textContent = counts().bookmarks));
  else panel.innerHTML = tab === "history" ? historyHtml(state) : tab === "completed" ? completedHtml(state) : overview(state, { guest });

  // Bring the current tab into view on phones, without moving the page.
  const nav = $(".tabs", main);
  const cur = $("[aria-current]", nav);
  nav.scrollLeft = cur.offsetLeft - (nav.clientWidth - cur.offsetWidth) / 2;

  if (box) {
    const q = $(".note-tools [name=q]", main);
    q?.focus({ preventScroll: true });
    q?.setSelectionRange(...caret);
  }
  $$('[name="goal"]', main).forEach((r) =>
    r.addEventListener("change", () => {
      store.setWeeklyGoal(Number(r.value));
      const now = rhythm(store.get().labs.activity);
      $("[data-week-headline]", main).textContent = weekHeadline(now);
      $("[data-goal-now]", main).textContent = plural(now.goal, "day");
    }),
  );
  return mountWelcomeCompanion(store);
}
