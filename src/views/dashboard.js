/* Personal learning dashboard: in-progress courses, recommendations, recent lessons, notes, bookmarks, practice history, certificates. */
import { LEVEL_LABEL } from "../data/schools.js";
import { esc, formatHours, timeAgo, formatDate, plural, icon } from "../core/dom.js";
import { CATALOG, CATALOG_BY_ID } from "../data/loader.js";
import { courseProgress, resumeLesson, recommendCourses } from "../core/progress.js";
import { breadcrumbs, progressBar, courseCard, arrow, emptyState } from "../components/ui.js";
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

function lessonTitle(entry, lessonId) {
  for (const m of entry?.modules || []) for (const l of m.lessons) if (l.id === lessonId) return { lesson: l.title, module: m.title };
  return null;
}

export default function dashboard({ main, store, query, setTitle, guest }) {
  setTitle("My learning");
  const tab = TABS.some(([id]) => id === query.tab) ? query.tab : "overview";
  const state = store.get();
  const enrolled = Object.entries(state.courses)
    .map(([id, c]) => ({ entry: CATALOG_BY_ID.get(id), c }))
    .filter((x) => x.entry && x.entry.status === "published")
    .sort((a, b) => (b.c.lastAt || 0) - (a.c.lastAt || 0));
  const inProgress = enrolled.filter((x) => !x.c.completedAt);
  const completed = enrolled.filter((x) => x.c.completedAt);
  const lessonsDone = enrolled.reduce((s, x) => s + Object.keys(x.c.lessons).length, 0);
  const passed = enrolled.reduce((s, x) => s + Object.values(x.c.assessments || {}).filter((a) => a.passed).length, 0);
  const name = state.profile.displayName;

  const overview = () => {
    const recs = recommendCourses(CATALOG, state, 3);
    return `
    <div class="dash-stats">
      <div><strong>${enrolled.length}</strong><span>courses started</span></div>
      <div><strong>${lessonsDone}</strong><span>lessons completed</span></div>
      <div><strong>${passed}</strong><span>assessments passed</span></div>
      <div><strong>${completed.length}</strong><span>courses completed</span></div>
    </div>
    <section aria-labelledby="ip-h"><h2 id="ip-h">In progress</h2>
      ${
        inProgress.length
          ? `<div class="dash-courses">${inProgress
              .map(({ entry, c }) => {
                const p = courseProgress(entry, c);
                const next = resumeLesson(entry, c, { guest });
                const t = lessonTitle(entry, next);
                const openDone = guest && !!c.lessons[next]; // every lesson open to guests is finished
                return `<article class="dash-course card-flat">
                <div class="dash-cover">${coverSvg({ id: entry.id, school: entry.school, title: entry.title, label: entry.hours ? formatHours(entry.hours) : LEVEL_LABEL[entry.level] })}</div>
                <div class="dash-info">
                  <h3><a href="#/course/${entry.id}">${esc(entry.title)}</a></h3>
                  <p class="small muted">${openDone ? "Module 1 lessons finished. Sign in for the rest." : `Next: ${esc(t?.lesson || "")}`}${c.lastAt ? ` · last studied ${timeAgo(c.lastAt)}` : ""}</p>
                  <div class="row small">${progressBar(p.lessonPercent, `${entry.title} lessons`)}<span>${p.lessonsDone}/${p.lessonsTotal} lessons</span></div>
                </div>
                <a class="btn btn-sm" href="#/learn/${entry.id}/${next}">${openDone ? "Review" : "Resume"} ${arrow}</a>
              </article>`;
              })
              .join("")}</div>`
          : emptyState("You haven't started a course yet", "Pick a course from the catalogue. Your progress is saved automatically.", `<a class="btn" href="#/courses">Browse courses</a>`)
      }
    </section>
    ${
      state.recent.length
        ? `<section aria-labelledby="rv-h"><h2 id="rv-h">Recently viewed</h2><ul class="recent-list">${state.recent
            .slice(0, 8)
            .map((r) => {
              const entry = CATALOG_BY_ID.get(r.course);
              const t = lessonTitle(entry, r.lesson);
              if (!entry || !t) return "";
              return `<li><a href="#/learn/${entry.id}/${r.lesson}"><span><strong>${esc(t.lesson)}</strong><span class="muted small">${esc(entry.title)}</span></span><span class="muted small">${timeAgo(r.at)}</span></a></li>`;
            })
            .join("")}</ul></section>`
        : ""
    }
    ${recs.length ? `<section aria-labelledby="rec-h"><h2 id="rec-h">Recommended next</h2><p class="muted small">Chosen from published courses you haven't started, favouring ones that build on what you've begun.</p><div class="grid grid-3">${recs.map((c) => courseCard(c, state)).join("")}</div></section>` : ""}`;
  };

  const notes = () => {
    const list = Object.entries(state.notes)
      .filter(([, n]) => n.text && n.text.trim())
      .sort((a, b) => b[1].updatedAt - a[1].updatedAt);
    if (!list.length) return emptyState("No notes yet", "Open the Notes tab beside any lesson to write notes. They're saved automatically and listed here.");
    return `<ul class="note-list">${list
      .map(([key, n]) => {
        const [cid, rawLid] = key.split("/");
        const lid = rawLid.replace(/:reflection$/, "");
        const entry = CATALOG_BY_ID.get(cid);
        const t = lessonTitle(entry, lid);
        return `<li class="card-flat"><p class="label">${esc(entry?.title || cid)}${rawLid.endsWith(":reflection") ? " · reflection" : ""} · ${timeAgo(n.updatedAt)}</p><h3><a href="#/learn/${esc(cid)}/${esc(lid)}">${esc(t?.lesson || lid)}</a></h3><p class="note-text">${esc(n.text.slice(0, 600))}${n.text.length > 600 ? "…" : ""}</p></li>`;
      })
      .join("")}</ul>`;
  };

  const bookmarks = () => {
    const list = Object.entries(state.bookmarks)
      .filter(([, b]) => b.on)
      .sort((a, b) => b[1].at - a[1].at);
    if (!list.length) return emptyState("No bookmarks yet", "Use the Bookmark button at the top of any lesson to save it here.");
    return `<ul class="recent-list">${list
      .map(([key, b]) => {
        const [cid, lid] = key.split("/");
        const entry = CATALOG_BY_ID.get(cid);
        const t = lessonTitle(entry, lid);
        if (!t) return "";
        return `<li><a href="#/learn/${esc(cid)}/${esc(lid)}"><span><strong>${esc(t.lesson)}</strong><span class="muted small">${esc(entry.title)} · ${esc(t.module)}</span></span><span class="muted small">${timeAgo(b.at)}</span></a></li>`;
      })
      .join("")}</ul>`;
  };

  const history = () => {
    if (!state.practice.length) return emptyState("No practice yet", "Exercises you run and assessments you take are logged here, so you can see what you've practised.");
    return `<div class="table-wrap" tabindex="0"><table class="history"><thead><tr><th scope="col">When</th><th scope="col">Activity</th><th scope="col">Type</th><th scope="col">Result</th></tr></thead><tbody>${state.practice
      .slice(0, 100)
      .map((p) => `<tr><td>${timeAgo(p.at)}</td><td>${esc(p.label || p.ref)}</td><td>${esc(p.kind)}</td><td>${p.passed ? `<span class="ok-text">${icon.check} Passed</span>` : `<span class="muted">Not yet</span>`}${p.score !== undefined ? ` · ${p.score}%` : ""}</td></tr>`)
      .join("")}</tbody></table></div>${state.practice.length > 100 ? `<p class="small muted">Showing the latest 100 of ${state.practice.length}.</p>` : ""}`;
  };

  const done = () => {
    if (!completed.length) return emptyState("No completed courses yet", "Finish every lesson, pass the assessments and check off the capstone milestones to complete a course and get its certificate.");
    return `<div class="dash-courses">${completed
      .map(({ entry, c }) => {
        const cert = state.certificates[entry.id];
        return `<article class="dash-course card-flat"><div class="dash-cover">${coverSvg({ id: entry.id, school: entry.school, title: entry.title, label: entry.hours ? formatHours(entry.hours) : LEVEL_LABEL[entry.level] })}</div><div class="dash-info"><h3><a href="#/course/${entry.id}">${esc(entry.title)}</a></h3><p class="small muted">Completed ${formatDate(c.completedAt)}${cert ? ` · certificate ${esc(cert.id)}` : ""}</p></div><a class="btn btn-sm btn-outline" href="#/certificate/${entry.id}">${cert ? "View certificate" : "Get certificate"}</a></article>`;
      })
      .join("")}</div>`;
  };

  const panels = { overview, notes, bookmarks, history, completed: done };
  main.innerHTML = `
  <div class="wrap page-head">
    ${breadcrumbs([{ label: "Home", href: "#/" }, { label: "My learning" }])}
    <p class="label" style="margin-top:1.2rem"><span class="star" aria-hidden="true"></span>Dashboard</p>
    <h1>${name ? `Welcome back, <em>${esc(name)}.</em>` : `My <em>learning.</em>`}</h1>
    <p class="dash-profile-link"><a class="text-link" href="#/profile">View your profile and achievements</a></p>
    <p class="lead">${
      account.currentUser() && account.syncStatus().auth === "signed-in"
        ? `Your progress syncs to your account and follows you to every device. <a class="text-link" href="#/account">Account and sync</a>`
        : `Your progress is saved in this browser${state.migratedFrom ? " (including progress carried over from the previous Academy)" : ""}. ${account.isUnconfirmed() ? `We can't confirm your sign-in right now, so this is the copy on this device.` : account.isConfigured() ? `<a class="text-link" href="#/account">Sign in or export your data</a> to keep a copy elsewhere.` : `<a class="text-link" href="#/account">Export your data</a> to keep a copy.`}`
    }</p>
  </div>
  <div class="wrap">
    <nav class="tabs" aria-label="Dashboard sections">${TABS.map(([id, label]) => `<a href="#/dashboard${id === "overview" ? "" : `?tab=${id}`}"${tab === id ? ' aria-current="page"' : ""}>${label}${id === "notes" ? ` <span class="count">${Object.values(state.notes).filter((n) => n.text?.trim()).length}</span>` : id === "bookmarks" ? ` <span class="count">${Object.values(state.bookmarks).filter((b) => b.on).length}</span>` : ""}</a>`).join("")}</nav>
    <div class="dash-panel">${panels[tab]()}</div>
  </div>`;
  return mountWelcomeCompanion(store);
}
