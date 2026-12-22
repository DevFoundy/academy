/* The frame shared by lessons, assessments and the capstone: course contents, access checks, the save prompt. */
import { $, $$, esc, icon, toast } from "../../core/dom.js";
import { CATALOG_BY_ID, loadCourse, CourseNotFound } from "../../data/loader.js";
import { courseProgress, certificateStatus, guestCanOpen } from "../../core/progress.js";
import { progressBar } from "../../components/ui.js";
import * as account from "../../services/account.js";

export async function getCourse(id, main) {
  try {
    return await loadCourse(id);
  } catch (e) {
    if (e instanceof CourseNotFound) {
      const entry = CATALOG_BY_ID.get(id);
      const { notFound } = await import("../about.js");
      notFound({ main, path: `/learn/${id}`, message: entry ? `“${entry.title}” is still in development, so its lessons aren't available yet.` : "We couldn't find that course." });
      return null;
    }
    throw e;
  }
}

/* ---------------------------------------------------------------- shell */

export function finalUnlocked(course, cstate) {
  return course.modules.every((m) => cstate?.assessments?.[m.id]?.passed);
}

/** Asked each time, not remembered: sign-in can be confirmed while a page is open. */
export const isGuest = () => account.access() === "guest";

/** Call `redraw` when sign-in is confirmed, or the account's data has loaded, under an open page. */
export function watchAccess(redraw) {
  const key = () => `${isGuest()}|${account.isReady()}`;
  let was = key();
  return account.onChange(() => {
    if (key() === was) return;
    was = key();
    if (!isGuest()) $("[data-save-prompt]")?.remove();
    redraw();
  });
}

export function curriculum(course, cstate, current, guest = false) {
  const prog = courseProgress(course, cstate);
  const needsSignIn = (kind, id) => guest && !guestCanOpen(course, { kind, id });
  const item = (href, label, done, isCurrent, extra = "", locked = false, why = "locked") =>
    `<li><a href="${href}"${isCurrent ? ' aria-current="page"' : ""} class="${locked ? "is-locked" : ""}"><span class="tick${done ? " is-done" : ""}" aria-hidden="true">${done ? icon.check : locked ? icon.lock : ""}</span><span class="cur-label">${label}${done ? '<span class="sr-only"> (completed)</span>' : ""}${locked ? `<span class="sr-only"> (${why})</span>` : ""}</span>${extra}</a></li>`;
  return `
  <div class="cur-head">
    <a class="cur-course" href="#/course/${course.id}">${esc(course.title)}</a>
    <div class="row small">${progressBar(prog.percent, "Course progress")}<span>${prog.percent}%</span></div>
  </div>
  <nav aria-label="Course contents"><ol class="cur-modules">
  ${course.modules
    .map((m, mi) => {
      const containsCurrent = m.lessons.some((l) => l.id === current) || current === `assess:${m.id}`;
      const done = m.lessons.filter((l) => cstate?.lessons?.[l.id]).length;
      const signIn = needsSignIn("assessment", m.id);
      return `<li class="cur-module"><details${containsCurrent ? " open" : ""}><summary><span class="cur-num">${String(mi + 1).padStart(2, "0")}</span><span>${esc(m.title)}${signIn ? '<span class="cur-access">Needs sign-in</span>' : ""}</span><span class="muted small">${done}/${m.lessons.length}</span></summary><ol>
        ${m.lessons.map((l) => item(`#/learn/${course.id}/${l.id}`, esc(l.title), !!cstate?.lessons?.[l.id], l.id === current, "", signIn, "needs sign-in")).join("")}
        ${item(`#/learn/${course.id}/assessment/${m.id}`, "Module assessment", !!cstate?.assessments?.[m.id]?.passed, current === `assess:${m.id}`, "", signIn, "needs sign-in")}
      </ol></details></li>`;
    })
    .join("")}
  </ol>
  <ol class="cur-end">
    ${item(`#/learn/${course.id}/project`, `Capstone: ${esc(course.project.title)}`, prog.milestonesDone === prog.milestonesTotal, current === "project", "", needsSignIn("project"), "needs sign-in")}
    ${item(`#/learn/${course.id}/assessment/final`, "Final assessment", !!cstate?.assessments?.final?.passed, current === "assess:final", "", guest || !finalUnlocked(course, cstate), guest ? "needs sign-in" : "locked")}
    ${item(`#/certificate/${course.id}`, "Certificate", !!cstate?.completedAt, false, "", guest || (!certificateStatus(course, cstate).eligible && !cstate?.completedAt), guest ? "needs sign-in" : "locked")}
  </ol></nav>`;
}

export function shell(main, course, cstate, current, centre, side, guest = false) {
  main.innerHTML = `
  <div class="learn" data-learn>
    <div class="learn-bar">
      <button class="btn btn-ghost btn-sm" type="button" data-toggle="nav" aria-controls="learn-nav" aria-expanded="false">${icon.list} Contents</button>
      <span class="learn-bar-title">${esc(course.title)}</span>
      ${side ? `<button class="btn btn-ghost btn-sm" type="button" data-toggle="side" aria-controls="learn-side" aria-expanded="false">${icon.note} Notes &amp; tools</button>` : ""}
    </div>
    <aside class="learn-nav" id="learn-nav" aria-label="Course curriculum">${curriculum(course, cstate, current, guest)}</aside>
    <article class="learn-main">${centre}</article>
    ${side ? `<aside class="learn-side" id="learn-side" aria-label="Lesson tools">${side}</aside>` : ""}
    <div class="learn-scrim" data-scrim hidden></div>
  </div>`;
  const learn = $("[data-learn]", main);
  const close = () => {
    learn.dataset.open = "";
    $$("[data-toggle]", learn).forEach((b) => b.setAttribute("aria-expanded", "false"));
    $("[data-scrim]", learn).hidden = true;
  };
  learn.addEventListener("click", (e) => {
    const t = e.target.closest("[data-toggle]");
    // Guard against a duplicated tap (some touch stacks deliver two clicks).
    if (t && Date.now() - (learn._lastToggle || 0) < 350) return;
    if (t) {
      learn._lastToggle = Date.now();
      const which = t.dataset.toggle;
      const open = learn.dataset.open !== which;
      close();
      if (open) {
        learn.dataset.open = which;
        t.setAttribute("aria-expanded", "true");
        $("[data-scrim]", learn).hidden = false;
        $(which === "nav" ? "#learn-nav" : "#learn-side", learn)?.querySelector("a, button, textarea, summary")?.focus();
      }
    }
    if (e.target.closest("[data-scrim]") || e.target.closest(".learn-nav a")) close();
  });
  learn.addEventListener("keydown", (e) => e.key === "Escape" && learn.dataset.open && close());
  return learn;
}

/* ----------------------------------------------------------- save prompt */

/** A guest has finished a lesson and hasn't yet answered the "save this" prompt. */
export const wantsSavePrompt = (store) => isGuest() && account.isConfigured() && !account.isUnconfirmed() && !store.savePromptAnswered() && Object.values(store.get().courses).some((c) => Object.keys(c.lessons).length);

/**
 * One quiet, non-modal offer to sign in, placed in the page after `anchor`.
 * It is shown on one page only: "Not now" or simply moving on both count as an
 * answer, and it doesn't come back (reloading isn't moving on). Returns a
 * cleanup function.
 */
export function mountSavePrompt(anchor, store) {
  if (!anchor || $("[data-save-prompt]")) return null;
  anchor.insertAdjacentHTML(
    "afterend",
    `<aside class="save-prompt" data-save-prompt aria-labelledby="save-h">
      <span class="star" aria-hidden="true"></span>
      <div>
        <h2 id="save-h">Save this and continue on any device</h2>
        <p>Your progress is in this browser only. Sign in with Google, free, to keep it in an account.</p>
        <div class="actions"><button class="btn btn-sm" type="button" data-save-signin>Continue with Google</button><button class="btn btn-ghost btn-sm" type="button" data-save-later>Not now</button></div>
        <p class="small" role="status" data-save-status></p>
      </div>
    </aside>`,
  );
  const el = $("[data-save-prompt]");
  const shownAt = location.hash;
  $("[data-save-later]", el).addEventListener("click", () => {
    store.answerSavePrompt();
    el.remove();
    const next = $("[data-next]") || $("main h1");
    if (next?.tagName === "H1") next.tabIndex = -1;
    next?.focus({ preventScroll: true });
  });
  $("[data-save-signin]", el).addEventListener("click", async () => {
    if (account.syncStatus().auth !== "signed-out") return void (location.hash = "#/account"); // sign-in isn't ready: that page explains
    try {
      await account.signIn();
    } catch (e) {
      const status = $("[data-save-status]", el);
      if (status) status.textContent = account.describeAuthError(e);
    }
  });
  return () => location.hash !== shownAt && store.answerSavePrompt();
}

export function maybeCompleteCourse(course, store) {
  const cstate = store.course(course.id);
  if (!cstate?.completedAt && certificateStatus(course, cstate).eligible) {
    store.markCourseComplete(course.id);
    toast(`Course complete! Your certificate for “${course.title}” is ready.`, { timeout: 7000 });
    return true;
  }
  return false;
}

/** The companion explains how to answer each question type the first time the learner reaches one. */
export function tipOnFirstFocus(root, companion) {
  const seen = new Set();
  root.addEventListener("focusin", (e) => {
    const type = e.target.closest(".question")?.dataset.type;
    if (!type || seen.has(type)) return;
    seen.add(type);
    // The question's own label already names the type for screen readers.
    companion.react("question-focus", { type }, { announce: false });
  });
}
