/* The frame shared by lessons, assessments and the capstone: course contents, access checks, the save prompt. */
import { $, $$, esc, icon, toast } from "../../core/dom.js";
import { CATALOG_BY_ID, loadCourse, CourseNotFound } from "../../data/loader.js";
import { courseProgress, certificateStatus, guestCanOpen, noteCompletion } from "../../core/progress.js";
import { sequenceAround, finalUnlocked } from "../../core/roadmap.js";
import { professionalNotice } from "../../data/professional-notice.js";
import { bloom } from "../../components/bloom.js";
import { loadReader, saveReader, perFrame, readerPanelHtml } from "./reader.js";
import * as account from "../../services/account.js";

/**
 * The course, or null when there is nothing to draw: it doesn't exist (this
 * says so on the page), or the learner has gone to another page meanwhile.
 */
export async function getCourse(id, main, isCurrent = () => true) {
  try {
    const course = await loadCourse(id);
    return isCurrent() ? course : null;
  } catch (e) {
    if (e instanceof CourseNotFound) {
      const entry = CATALOG_BY_ID.get(id);
      const { notFound } = await import("../about.js");
      if (isCurrent()) notFound({ main, path: `/learn/${id}`, message: entry ? `“${entry.title}” is still in development, so its lessons aren't available yet.` : "We couldn't find that course." });
      return null;
    }
    throw e;
  }
}

/* ---------------------------------------------------------------- shell */

export { finalUnlocked };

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

/** Course contents. Also drawn again by the views whenever progress changes, into #learn-nav. */
export function curriculum(course, cstate, current, guest = false) {
  const prog = courseProgress(course, cstate);
  const needsSignIn = (kind, id) => guest && !guestCanOpen(course, { kind, id });
  const item = (href, label, done, isCurrent, locked = false, why = "locked") =>
    `<li><a href="${href}"${isCurrent ? ' aria-current="page"' : ""} class="${locked ? "is-locked" : ""}"><span class="tick${done ? " is-done" : ""}" aria-hidden="true">${done ? icon.check : locked ? icon.lock : ""}</span><span class="cur-label">${label}${done ? '<span class="sr-only"> (completed)</span>' : ""}${locked ? `<span class="sr-only"> (${why})</span>` : ""}</span></a></li>`;
  return `
  <div class="cur-head">
    ${bloom({ percent: prog.percent, size: 46 })}
    <div><a class="cur-course" href="#/course/${course.id}">${esc(course.title)}</a><p class="small muted">${prog.percent}% done · ${prog.lessonsDone} of ${prog.lessonsTotal} lessons</p></div>
  </div>
  <nav aria-label="Course contents"><ol class="cur-modules">
  ${course.modules
    .map((m, mi) => {
      const containsCurrent = m.lessons.some((l) => l.id === current) || current === `assess:${m.id}`;
      const passed = !!cstate?.assessments?.[m.id]?.passed;
      const steps = [...m.lessons.map((l) => !!cstate?.lessons?.[l.id]), passed];
      const done = steps.filter(Boolean).length;
      const signIn = needsSignIn("assessment", m.id);
      return `<li class="cur-module${containsCurrent ? " is-here" : ""}"><details${containsCurrent ? " open" : ""}><summary><span class="cur-title"><span class="sr-only">Module </span>${mi + 1}. ${esc(m.title)}</span><span class="cur-state"><span class="cur-pips" aria-hidden="true">${steps.map((on) => `<i${on ? ' class="on"' : ""}></i>`).join("")}</span><span class="small muted">${signIn ? "Needs sign-in" : `${done} of ${steps.length}<span class="sr-only"> done</span>`}</span></span></summary><ol>
        ${m.lessons.map((l) => item(`#/learn/${course.id}/${l.id}`, esc(l.title), !!cstate?.lessons?.[l.id], l.id === current, signIn, "needs sign-in")).join("")}
        ${item(`#/learn/${course.id}/assessment/${m.id}`, "Module assessment", passed, current === `assess:${m.id}`, signIn, "needs sign-in")}
      </ol></details></li>`;
    })
    .join("")}
  </ol>
  <ol class="cur-end">
    ${item(`#/learn/${course.id}/project`, `Capstone: ${esc(course.project.title)}`, prog.milestonesDone === prog.milestonesTotal, current === "project", needsSignIn("project"), "needs sign-in")}
    ${item(`#/learn/${course.id}/assessment/final`, "Final assessment", !!cstate?.assessments?.final?.passed, current === "assess:final", guest || !finalUnlocked(course, cstate), guest ? "needs sign-in" : "locked")}
    ${item(`#/certificate/${course.id}`, "Certificate", certificateStatus(course, cstate).eligible, false, guest || (!certificateStatus(course, cstate).eligible && !cstate?.completedAt), guest ? "needs sign-in" : "locked")}
  </ol></nav>`;
}

/** Below these widths a panel is a drawer over the page instead of a column beside it (same values in learn.css). */
const DRAWER = { nav: "(max-width: 1080px)", side: "(max-width: 1240px)" };
const isDrawer = (which) => matchMedia(DRAWER[which]).matches;
const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), textarea, select, summary, [tabindex="0"]';

const focusIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9V5a1 1 0 0 1 1-1h4M15 4h4a1 1 0 0 1 1 1v4M20 15v4a1 1 0 0 1-1 1h-4M9 20H5a1 1 0 0 1-1-1v-4M8 12h8"/></svg>`;
const textIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 18 7.5 6l5 12M4.3 14h6.4M14.5 18l3.5-8 3.5 8M15.8 15.2h4.4"/></svg>`;

/** Listeners of the shell on screen. Views redraw the shell without telling it, so each new one ends the last. */
let live = null;

export function shell(main, course, cstate, current, centre, side, guest = false) {
  live?.abort();
  live = new AbortController();
  const { signal } = live;
  const reader = loadReader();
  const { here, prev, next } = sequenceAround(course, current);
  const lessonsTotal = course.modules.reduce((n, m) => n + m.lessons.length, 0);
  const place = here?.kind === "lesson" ? `Lesson ${here.number} of ${lessonsTotal}` : here?.title || course.title;
  const reading = !current.startsWith("assess:");
  // The mascot's dock survives a redraw of the same page (ticking a milestone redraws the capstone).
  const dock = $(".companion", main);

  main.innerHTML = `
  <div class="learn" data-learn data-open="" data-nav="${reader.nav ? "open" : "closed"}" data-side="${reader.side ? "open" : "closed"}" data-focus="${reader.focus ? "on" : "off"}" data-size="${reader.size}" data-width="${reader.width}">
    <div class="learn-bar">
      <button class="btn btn-ghost btn-sm bar-contents" type="button" data-toggle="nav" aria-controls="learn-contents" aria-expanded="false">${icon.list}<span class="bar-text">Contents</span></button>
      <button class="btn btn-ghost btn-sm bar-exit" type="button" data-focus-off>${icon.close}<span>Exit focus</span></button>
      <p class="bar-place"><strong>${esc(place)}</strong><span class="bar-title">${esc(here?.kind === "lesson" ? here.title : course.title)}</span></p>
      <div class="bar-tools" data-bar-tools>
        ${reading ? `<button class="btn btn-ghost btn-sm" type="button" data-reader aria-controls="reader-panel" aria-expanded="false">${textIcon}<span class="bar-text">Text</span></button>` : ""}
        ${side ? `<button class="btn btn-ghost btn-sm bar-notes" type="button" data-toggle="side" aria-controls="learn-side" aria-expanded="false">${icon.note}<span class="bar-text">Notes</span></button>` : ""}
        <button class="btn btn-ghost btn-sm" type="button" data-focus-on>${focusIcon}<span class="bar-text">Focus</span></button>
        <div class="bar-dock" data-companion-slot></div>
      </div>
      ${reading ? readerPanelHtml(reader, { side: !!side }) : ""}
      <div class="read-line" aria-hidden="true"><span data-read-line></span></div>
      <p class="sr-only" role="status" data-learn-status></p>
    </div>
    <div class="learn-grid">
      <aside class="learn-nav" id="learn-contents" aria-label="Course curriculum"><div class="dock"><div class="drawer-head"><strong>Contents</strong><button class="icon-btn" type="button" data-close aria-label="Close contents">${icon.close}</button></div><div id="learn-nav">${curriculum(course, cstate, current, guest)}</div></div></aside>
      <article class="learn-main">${centre}${professionalNotice(course.school)}</article>
      ${side ? `<div class="learn-rail" data-rail></div><aside class="learn-side" id="learn-side" aria-label="Lesson tools"><div class="dock"><div class="drawer-head"><strong>Notes and resources</strong><button class="icon-btn" type="button" data-close aria-label="Close notes and resources">${icon.close}</button></div>${side}</div></aside>` : ""}
    </div>
    <nav class="learn-foot" aria-label="Lesson controls">
      ${prev ? `<a href="${prev.href}" aria-label="Previous: ${esc(prev.title)}">${icon.arrowLeft}<span>Previous</span></a>` : `<a href="#/course/${course.id}">${icon.arrowLeft}<span>Course</span></a>`}
      <button type="button" data-toggle="nav" aria-controls="learn-contents" aria-expanded="false">${icon.list}<span>Contents</span></button>
      ${side ? `<button type="button" class="bar-notes" data-toggle="side" aria-controls="learn-side" aria-expanded="false">${icon.note}<span>Notes</span></button>` : `<a href="#/course/${course.id}">${icon.target}<span>Course</span></a>`}
      ${next ? `<a href="${next.href}" aria-label="Next: ${esc(next.title)}">${icon.arrowRight}<span>Next</span></a>` : `<a href="#/dashboard">${icon.home}<span>Learning</span></a>`}
    </nav>
    <div class="learn-scrim" data-scrim></div>
  </div>`;
  const learn = $("[data-learn]", main);
  if (dock) $("[data-companion-slot]", learn).append(dock);
  wireShell(learn, main, signal);
  return learn;
}

function wireShell(learn, main, signal) {
  const panel = { nav: $(".learn-nav", learn), side: $(".learn-side", learn) };
  const names = Object.keys(panel).filter((k) => panel[k]);
  const settings = $(".reader-panel", learn);
  const settingsBtn = $("[data-reader]", learn);
  const visible = (el) => !!el?.getClientRects().length;
  let opener = null;
  // The page's entrance animates a transform, and a transformed <main> would
  // position the drawers against the whole page instead of the screen.
  const settle = () => main.classList.remove("view-enter");
  main.addEventListener("animationend", (e) => e.target === main && settle(), { signal });

  const paint = () => {
    const drawer = names.find((k) => learn.dataset.open === k && isDrawer(k)) || "";
    learn.dataset.open = drawer;
    for (const k of names) {
      const expanded = drawer ? drawer === k : !isDrawer(k) && learn.dataset[k] === "open";
      $$(`[data-toggle="${k}"]`, learn).forEach((b) => b.setAttribute("aria-expanded", String(expanded)));
      const modal = drawer === k;
      if (modal) {
        panel[k].setAttribute("role", "dialog");
        panel[k].setAttribute("aria-modal", "true");
      } else {
        panel[k].removeAttribute("role");
        panel[k].removeAttribute("aria-modal");
      }
    }
    // Only parts of this view go inert: a drawer left open by the Back button must not disable the next page.
    [$(".learn-bar", learn), $(".learn-main", learn), $(".learn-rail", learn), $(".learn-foot", learn), ...names.map((k) => panel[k])].forEach((el) => el && (el.inert = !!drawer && el !== panel[drawer]));
  };
  const showCurrent = () => {
    const link = $('#learn-nav a[aria-current="page"]', learn);
    const box = $(".dock", panel.nav);
    if (visible(link) && link.getBoundingClientRect().bottom > box.getBoundingClientRect().bottom - 40) box.scrollTop += link.getBoundingClientRect().top - box.getBoundingClientRect().top - box.clientHeight / 3;
    return link;
  };
  /** Where the keyboard goes when a panel opens. */
  const enter = (which) => {
    if (which === "nav") return (showCurrent() || $("a, button", panel.nav))?.focus({ preventScroll: true });
    const note = $("[data-note]", panel.side);
    // A focused text box brings up the on-screen keyboard, so touch starts on the tab instead.
    (visible(note) && !matchMedia("(pointer: coarse)").matches ? note : $('[role="tab"][aria-selected="true"]', panel.side))?.focus({ preventScroll: true });
  };
  const closeDrawer = ({ refocus = true } = {}) => {
    if (!learn.dataset.open) return;
    learn.dataset.open = "";
    paint();
    if (refocus) (visible(opener) ? opener : $("h1", learn))?.focus({ preventScroll: true });
  };
  const toggle = (which, from) => {
    if (!panel[which]) return;
    closeSettings();
    if (learn.dataset.focus === "on") setFocus(false);
    if (isDrawer(which)) {
      if (learn.dataset.open === which) return closeDrawer();
      opener = from || $$(`[data-toggle="${which}"]`, learn).find(visible);
      settle();
      learn.dataset.open = which;
      paint();
      enter(which);
    } else {
      const open = learn.dataset[which] !== "open";
      const inside = panel[which].contains(document.activeElement);
      learn.dataset[which] = open ? "open" : "closed";
      saveReader({ [which]: open });
      paint();
      if (open && which === "side") enter("side");
      else if (open) showCurrent();
      else if (inside) $$(`[data-toggle="${which}"]`, learn).find(visible)?.focus({ preventScroll: true });
    }
  };

  /* Reading settings */
  const closeSettings = ({ refocus = false } = {}) => {
    if (!settings || settings.hidden) return;
    settings.hidden = true;
    settingsBtn.setAttribute("aria-expanded", "false");
    if (refocus) settingsBtn.focus();
  };
  settings?.addEventListener("change", (e) => {
    const key = e.target.name === "reader-size" ? "size" : "width";
    learn.dataset[key] = e.target.value;
    saveReader({ [key]: e.target.value });
  });

  /* Focus mode: only the page's own text, an exit and the position. */
  const setFocus = (on) => {
    const had = learn.contains(document.activeElement) ? document.activeElement : null;
    closeSettings();
    closeDrawer({ refocus: false });
    learn.dataset.focus = on ? "on" : "off";
    saveReader({ focus: on });
    $("[data-learn-status]", learn).textContent = on ? "Focus mode on. Press Escape to leave it." : "Focus mode off.";
    if (had && !visible(had)) $(on ? "[data-focus-off]" : "[data-focus-on]", learn).focus({ preventScroll: true });
    line();
  };

  let lastTap = 0;
  learn.addEventListener("click", (e) => {
    const t = e.target.closest("[data-toggle]");
    if (t) {
      // Guard against a duplicated tap (some touch stacks deliver two clicks).
      if (Date.now() - lastTap < 350) return;
      lastTap = Date.now();
      return toggle(t.dataset.toggle, t);
    }
    if (e.target.closest("[data-focus-on]")) return setFocus(true);
    if (e.target.closest("[data-focus-off]")) return setFocus(false);
    if (e.target.closest("[data-reader]")) {
      if (!settings.hidden) return closeSettings();
      settings.hidden = false;
      settingsBtn.setAttribute("aria-expanded", "true");
      return $("input:checked", settings).focus();
    }
    if (!e.target.closest(".reader-panel")) closeSettings();
    if (e.target.closest("[data-scrim], [data-close]")) return closeDrawer();
    const link = e.target.closest(".learn-nav a, .learn-side a");
    if (link && !link.target) closeDrawer({ refocus: link.getAttribute("href") === location.hash });
  });

  document.addEventListener(
    "keydown",
    (e) => {
      if (!learn.isConnected) return;
      const drawer = learn.dataset.open && panel[learn.dataset.open];
      if (e.key === "Tab" && drawer) {
        const stops = $$(FOCUSABLE, drawer).filter((el) => visible(el) && el.tabIndex >= 0);
        const [first, last] = [stops[0], stops.at(-1)];
        const at = document.activeElement;
        if (!drawer.contains(at) || (e.shiftKey ? at === first : at === last)) {
          e.preventDefault();
          (e.shiftKey ? last : first)?.focus();
        }
        return;
      }
      if (document.querySelector("dialog[open]")) return; // search or another dialog has the keyboard
      const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName) || document.activeElement?.isContentEditable;
      if (e.key === "Escape") {
        if (drawer) closeDrawer();
        else if (settings && !settings.hidden) closeSettings({ refocus: true });
        else if (learn.dataset.focus === "on" && !typing) setFocus(false);
        return;
      }
      // Matched by key position: Option changes the character on a Mac.
      if (!e.altKey || !e.shiftKey || e.ctrlKey || e.metaKey || e.repeat) return;
      const inNote = document.activeElement?.matches("[data-note]");
      if (typing && !(inNote && e.code === "KeyN")) return;
      if (e.code === "KeyF") setFocus(learn.dataset.focus !== "on");
      else if (e.code === "KeyC") toggle("nav");
      else if (e.code === "KeyN" && panel.side) toggle("side");
      else return;
      e.preventDefault();
    },
    { signal },
  );
  // Rotating a tablet can turn a drawer back into a column.
  for (const k of names) matchMedia(DRAWER[k]).addEventListener("change", paint, { signal });

  /* How far down the page: one thin line on the bar. */
  const fill = $("[data-read-line]", learn);
  const article = $(".learn-main", learn);
  const line = perFrame(() => {
    if (!learn.isConnected) return;
    const box = article.getBoundingClientRect();
    const track = box.height - innerHeight;
    const at = track > 0 ? Math.min(1, Math.max(0, -box.top / track)) : 1;
    fill.style.transform = `scaleX(${at.toFixed(4)})`;
  });
  addEventListener("scroll", line, { passive: true, signal });
  addEventListener("resize", line, { passive: true, signal });
  line();
  paint();
  showCurrent();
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
  if (!noteCompletion(course, store)) return false;
  toast(`Course complete! Your certificate for “${course.title}” is ready.`, { timeout: 7000 });
  return true;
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
