/*
 * DevFoundy Academy — application bootstrap.
 * Native ES modules, no build step. See docs/ARCHITECTURE.md.
 */
import { createStore, THEME_KEY } from "./core/store.js";
import { parseHash, matchRoute, legacyRedirect } from "./core/router.js";
import { $, $$, esc, icon, toast } from "./core/dom.js";
import { CATALOG_BY_ID, loadCourse } from "./data/loader.js";
import { flatLessons, guestCanOpen } from "./core/progress.js";
import { openPalette } from "./components/palette.js";
import { offerFounderNote, withdrawFounderNote } from "./components/founder-note.js";
import { needsFounderNote } from "./data/professional-notice.js";
import { reviewSummary } from "./core/review.js";
import * as account from "./services/account.js";
import { startOffline } from "./services/offline.js";
import { accountMenuHTML, wireAccountMenu } from "./components/account-menu.js";
import { isStaleModuleError, recoverFromStaleModules } from "./core/stale-modules.js";
import { avatarHtml } from "./components/avatar.js";
import { mediaUrl, onMediaChange } from "./services/profile-media.js";

export const store = createStore();
const main = $("#main");

/* ------------------------------------------------------------------ theme */
const root = document.documentElement;
function applyTheme(theme) {
  root.dataset.theme = theme;
  $('meta[name="theme-color"]')?.setAttribute("content", theme === "dark" ? "#161419" : "#f7f6f4");
  $$("[data-theme-toggle]").forEach((b) => {
    const label = theme === "dark" ? "Switch to light mode" : "Switch to dark mode";
    b.setAttribute("aria-label", label);
    b.title = label;
  });
}
function toggleTheme() {
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(next);
  try {
    localStorage.setItem(THEME_KEY, next);
  } catch {}
  store.setTheme(next);
}
window.addEventListener("storage", (e) => {
  if (e.key === THEME_KEY && (e.newValue === "dark" || e.newValue === "light")) applyTheme(e.newValue);
  if (e.key === store.key()) {
    store.reload();
    store.announceIncoming(store.get(), { shared: true });
    renderHeader();
  }
});
matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (e) => {
  let saved = null;
  try {
    saved = localStorage.getItem(THEME_KEY);
  } catch {}
  if (!saved) applyTheme(e.matches ? "dark" : "light");
});

/* ------------------------------------------------------------------ connection */
const netBanner = $("#net-banner");
const syncNet = () => { if (netBanner) netBanner.hidden = navigator.onLine; };
addEventListener("online", syncNet);
addEventListener("offline", syncNet);
syncNet();

/** Loading indicator: the mascot's bounce (self-animating SVG that honours reduced motion), or the plain spinner. */
function loaderFigure() {
  return store.get().prefs.mascot === "full" ? `<img class="mascot-loader" src="assets/mascot/loading.svg" alt="" width="72" height="72" />` : `<div class="spinner" aria-hidden="true"></div>`;
}

/* ------------------------------------------------------------------ header */
function renderHeader() {
  const user = account.currentUser();
  const signedIn = user && account.syncStatus().auth === "signed-in";
  const profile = store.get().profile;
  const name = profile.displayName || user?.displayName || "";
  const sync = account.syncStatus().sync;
  const avatar = avatarHtml({ profile, name, photoUrl: profile.avatar === "photo" ? mediaUrl(store.key(), "avatar") : null, googleUrl: signedIn ? user?.photoURL : null, size: 30 });
  $("#nav-actions").innerHTML = `
    <button class="search-trigger" type="button" data-open-search>${icon.search}<span>Search courses…</span> <kbd>⌘K</kbd><span class="sr-only"> (or Ctrl+K): courses and lessons</span></button>
    <button class="icon-btn" type="button" data-theme-toggle>${icon.moon}${icon.sun}</button>
    ${
      signedIn
        ? accountMenuHTML({ user, name, avatar, sync })
        : account.access() === "restoring"
          ? `<span class="btn btn-outline btn-sm" style="visibility:hidden" aria-hidden="true">Sign in</span>`
        : account.isConfigured()
          ? `<a class="btn btn-outline btn-sm" href="#/account">Sign in</a>`
          : `<a class="account-chip" href="#/profile" title="Your profile (saved in this browser)">${avatar}<span>${esc(name || "Profile")}</span></a>`
    }
    <button class="icon-btn menu-btn" type="button" aria-expanded="false" aria-controls="mobile-nav" aria-label="Open menu" data-menu>${icon.menu}</button>`;
  wireAccountMenu($("#nav-actions"));
  applyTheme(root.dataset.theme || "light");
}

/** Phone tab bar. The review tab shows how many questions are due. */
let tabRoute = null;
let tabDue = 0;
function renderTabs(route = tabRoute) {
  tabRoute = route;
  const due = (tabDue = reviewSummary(store.get().labs.review).due);
  const on = route?.tab || route?.nav || (route?.pattern === "/" ? "home" : route?.pattern === "/profile" ? "profile" : "");
  const tab = (id, href, label, svg, extra = "") => `<a href="${href}"${on === id ? ' aria-current="page"' : ""}>${svg}<span>${label}</span>${extra}</a>`;
  $("#tabbar").innerHTML = [
    tab("home", "#/", "Home", icon.home),
    tab("courses", "#/courses", "Courses", icon.book),
    tab("dashboard", "#/dashboard", "Learning", icon.target),
    tab("review", "#/review", "Review", icon.reset, due ? `<b class="tab-count">${due > 99 ? "99+" : due}<span class="sr-only"> due</span></b>` : ""),
    tab("profile", "#/profile", "Profile", icon.user),
  ].join("");
}

document.addEventListener("click", (e) => {
  if (e.target.closest("[data-theme-toggle]")) toggleTheme();
  if (e.target.closest("[data-open-search]")) openPalette();
  const menu = e.target.closest("[data-menu]");
  if (menu) {
    const nav = $("#mobile-nav");
    const open = nav.dataset.open !== "true";
    nav.dataset.open = String(open);
    menu.setAttribute("aria-expanded", String(open));
    menu.innerHTML = open ? icon.close : icon.menu;
  }
  if (e.target.closest("#mobile-nav a")) closeMenu();
  const skip = e.target.closest("[data-skip]");
  if (skip) {
    e.preventDefault();
    main.focus();
  }
});
function closeMenu() {
  const nav = $("#mobile-nav");
  nav.dataset.open = "false";
  const b = $("[data-menu]");
  if (b) {
    b.setAttribute("aria-expanded", "false");
    b.innerHTML = icon.menu;
  }
}
document.addEventListener("keydown", (e) => {
  const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName) || document.activeElement?.isContentEditable;
  if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !typing)) {
    e.preventDefault();
    openPalette();
  }
});

/* ------------------------------------------------------------------ routes */
// personal: uses the learner's own data, so wait until we know whose it is.
// opens:    what a guest is asking for; guestCanOpen() decides.
// live:     holds unsaved work on screen (code, answers), so don't redraw it needlessly.
const lazy = (path, name = "default") => async (ctx) => (await import(path))[name](ctx);
const ROUTES = [
  { pattern: "/", view: lazy("./views/home.js"), title: null, live: true },
  { pattern: "/courses", view: lazy("./views/catalog.js"), nav: "courses", title: "Courses", keepScroll: true },
  { pattern: "/course/:id", view: lazy("./views/course.js"), nav: "courses" },
  { pattern: "/learn/:course", view: lazy("./views/learn/lesson.js", "resume"), nav: "dashboard", personal: true },
  { pattern: "/learn/:course/project", view: lazy("./views/learn/project.js", "project"), nav: "dashboard", personal: true, live: true, opens: () => ({ kind: "project" }) },
  { pattern: "/learn/:course/assessment/:module", view: lazy("./views/learn/assessment.js", "assessment"), nav: "dashboard", personal: true, live: true, opens: (p) => ({ kind: "assessment", id: p.module }) },
  { pattern: "/learn/:course/:lesson", view: lazy("./views/learn/lesson.js", "lesson"), nav: "dashboard", personal: true, live: true, opens: (p) => ({ kind: "lesson", id: p.lesson }) },
  { pattern: "/paths", view: lazy("./views/paths.js", "pathList"), nav: "paths", title: "Learning pathways" },
  { pattern: "/paths/:id", view: lazy("./views/paths.js", "pathDetail"), nav: "paths" },
  { pattern: "/labs", view: lazy("./views/labs.js", "labIndex"), nav: "labs", title: "Interactive labs" },
  { pattern: "/labs/:lab", view: lazy("./views/labs.js", "labPage"), nav: "labs", personal: true, live: true },
  { pattern: "/profile", view: lazy("./views/profile.js"), nav: "dashboard", tab: "profile", title: "Your profile", personal: true },
  { pattern: "/dashboard", view: lazy("./views/dashboard.js"), nav: "dashboard", title: "My learning", personal: true },
  { pattern: "/review", view: lazy("./views/review.js"), nav: "dashboard", tab: "review", title: "Review", personal: true, live: true },
  { pattern: "/account", view: lazy("./views/account.js"), title: "Account and data", personal: true },
  { pattern: "/certificate/:course", view: lazy("./views/certificate.js", "certificatePage"), personal: true, opens: () => ({ kind: "certificate" }) },
  { pattern: "/verify", view: lazy("./views/certificate.js", "verifyPage"), title: "Verify a certificate" },
  { pattern: "/verify/:id", view: lazy("./views/certificate.js", "verifyPage"), title: "Verify a certificate" },
  { pattern: "/about", view: lazy("./views/about.js"), nav: "about", title: "About" },
];

let legacyMap = null;
async function getLegacyMap() {
  if (legacyMap) return legacyMap;
  legacyMap = {};
  try {
    const flagship = await loadCourse("ai-assisted-development");
    flatLessons(flagship).forEach(({ lesson }) => lesson.legacyId && (legacyMap[lesson.legacyId] = lesson.id));
  } catch {}
  return legacyMap;
}

/**
 * Returns a cleanup fn when it rendered the migration question or the sign-in
 * screen instead of the page; null to render the page. Guests never wait here:
 * if the sign-in service is slow or blocked, their pages still open.
 */
async function gate({ route: r, params }, isCurrent) {
  if (!r.personal) return null;
  const migrating = () => account.syncStatus().auth === "needs-migration";
  if (account.access() !== "guest" && !account.isReady()) {
    main.innerHTML = `<div class="loading-state" role="status">${loaderFigure()}<p>Loading your learning progress…</p></div>`;
    await account.ready();
    if (!isCurrent()) return null;
  }
  if (migrating()) {
    const { renderMigration } = await import("./views/login.js");
    if (!isCurrent()) return null;
    setTitle("Add your progress?");
    renderMigration(main, store);
    return () => {};
  }
  if (!r.opens || account.access() !== "guest") return null;
  const course = CATALOG_BY_ID.get(params.course);
  const page = r.opens(params);
  if (guestCanOpen(course, page)) return null;
  const { renderLocked } = await import("./views/login.js");
  if (!isCurrent()) return null;
  setTitle(`Sign in · ${course.title}`);
  return renderLocked(main, { course, page });
}

let cleanup = null;
let renderToken = 0;
let lastPath = null;
let firstRender = true;
/** Whose data, and which access, the page on screen was drawn for. */
let shown = {};
const viewKey = () => `${store.key()}|${account.access() === "guest" ? "guest" : "member"}|${account.syncStatus().auth === "needs-migration"}`;

function runCleanup() {
  const fn = cleanup;
  cleanup = null;
  try {
    fn?.();
  } catch (e) {
    console.warn(e);
  }
}
// Leaving one learner's data for another's: let the open page save into the old bucket first.
store.onBeforeSwitch(() => {
  runCleanup();
  shown.key = null;
});
addEventListener("pagehide", (e) => !e.persisted && runCleanup());

export function navigate(hash, { replace = false } = {}) {
  if (replace) {
    history.replaceState(null, "", hash);
    route();
  } else location.hash = hash;
}

export function setTitle(t) {
  document.title = t ? `${t} — DevFoundy Academy` : "DevFoundy Academy — Learn the technology. Build the future.";
}

function focusHeading() {
  const h1 = $("h1", main);
  if (h1) {
    h1.setAttribute("tabindex", "-1");
    h1.focus({ preventScroll: true });
  } else main.focus({ preventScroll: true });
}

/** `background`: redraw the same page because data arrived, without moving focus or scroll. */
async function route({ background = false } = {}) {
  const token = ++renderToken;
  const isCurrent = () => token === renderToken;
  const { path, query } = parseHash(location.hash);
  // In-page anchors such as #/course/x#resources are handled after render.
  const [cleanPath, anchor] = path.split("#");
  const redirect = legacyRedirect(cleanPath, await (cleanPath.startsWith("/lesson/") ? getLegacyMap() : Promise.resolve(null)));
  if (redirect) return navigate(redirect, { replace: true });

  const match = matchRoute(ROUTES, cleanPath);
  $$("[data-nav]").forEach((a) => (a.dataset.nav === match?.route.nav ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current")));
  closeMenu();
  // The area of the app on screen, for page-wide layout ("learn" hides the tab bar).
  document.body.dataset.view = cleanPath.split("/")[1] || "home";
  renderTabs(match?.route);

  runCleanup();
  shown = { key: viewKey(), live: !!match?.route.live, state: null, gated: false };

  const scrollTop = window.scrollY;
  const samePage = lastPath === cleanPath;
  lastPath = cleanPath;
  const hadFocus = main.contains(document.activeElement);
  let founderNote = false;
  const slow = setTimeout(() => {
    if (token === renderToken && !background) main.innerHTML = `<div class="loading-state" role="status">${loaderFigure()}<p>Loading…</p></div>`;
  }, 180);

  try {
    if (!match) {
      const { notFound } = await import("./views/about.js");
      notFound({ main, path: cleanPath });
      setTitle("Page not found");
    } else {
      if (match.route.title !== undefined) setTitle(match.route.title);
      const gated = await gate(match, isCurrent);
      if (!isCurrent()) return gated?.();
      let result = gated;
      if (!gated) {
        shown.state = store.get();
        shown.key = viewKey();
        // The view writes through a handle tied to this learner's bucket.
        result = await match.route.view({ main, params: match.params, query, store: store.forView(), navigate, setTitle, isCurrent, guest: account.access() === "guest", background });
      }
      const done = typeof result === "function" ? result : null;
      if (!isCurrent()) return done?.();
      shown.gated = !!gated;
      cleanup = done;
      founderNote = !gated && needsFounderNote({ pattern: match.route.pattern, params: match.params, query }, CATALOG_BY_ID);
    }
  } catch (err) {
    console.error(err);
    if (token !== renderToken) return;
    document.querySelectorAll(".companion").forEach((el) => el.remove()); // a view that failed half-way can't clean up after itself
    const offline = !navigator.onLine;
    // Right after a deploy, cached old modules can clash with fresh new ones.
    // Refresh the cache and reload once (see core/stale-modules.js).
    if (!offline && isStaleModuleError(err)) {
      clearTimeout(slow);
      main.innerHTML = `<div class="loading-state" role="status">${loaderFigure()}<p>Updating to the latest version…</p></div>`;
      if ((await recoverFromStaleModules()) || token !== renderToken) return;
    }
    main.innerHTML = `<div class="wrap page-head"><div class="empty"><h1 style="font-size:var(--step-3)">Something went wrong loading this page</h1><p class="muted">${offline ? "You appear to be offline. Course content loads on demand, so reconnect and try again." : "The page failed to load. Try again, or go back to the catalogue."}</p><div class="actions" style="justify-content:center"><button class="btn" type="button" data-retry>Try again</button><a class="btn btn-outline" href="#/courses">Browse courses</a></div></div></div>`;
    $("[data-retry]", main)?.addEventListener("click", () => route());
    if (offline) addEventListener("online", () => token === renderToken && route(), { once: true });
  } finally {
    clearTimeout(slow);
  }
  if (token !== renderToken) return;
  // Before focus moves: nothing behind an open modal can take it.
  if (!founderNote) withdrawFounderNote();

  if (background && samePage && !shown.gated) {
    window.scrollTo({ top: scrollTop });
    // The control in use was redrawn away: put the keyboard back at the top of the page.
    if (hadFocus && !main.contains(document.activeElement)) main.focus({ preventScroll: true });
  }
  else if (!samePage || !match?.route.keepScroll) {
    main.classList.remove("view-enter");
    void main.offsetWidth;
    main.classList.add("view-enter");
    if (anchor) document.getElementById(anchor)?.scrollIntoView();
    else window.scrollTo({ top: 0 });
    if (!firstRender) focusHeading();
  } else if (!firstRender && document.activeElement === document.body) focusHeading(); // the control in use was redrawn away
  firstRender = false;
  if (founderNote) offerFounderNote();
}

/* ------------------------------------------------------------------ boot */
async function boot() {
  account.restoreSession(store);
  renderHeader();
  // Redraw only when the learner's data or access changed (sign-in, sign-out,
  // migration answered, account switch). A guest being confirmed as a guest
  // changes nothing, so it must not wipe code they've started typing.
  let wasReady = account.isReady();
  account.onChange(() => {
    renderHeader();
    const loaded = account.isReady() && !wasReady;
    wasReady = account.isReady();
    if (viewKey() !== shown.key) {
      const [bucket] = viewKey().split("|");
      const sameLearner = shown.key?.split("|")[0] === bucket && !viewKey().endsWith("|true");
      if (shown.live && shown.state && !shown.gated && sameLearner) shown.key = viewKey();
      else route({ background: !!shown.state && !shown.gated });
    } else if (loaded && account.access() === "member" && !shown.live && shown.state && shown.state !== store.get()) route({ background: true });
  });
  // Apply synced theme preference when it arrives from another device.
  let lastProfile = JSON.stringify(store.get().profile);
  store.subscribe((st) => {
    const p = JSON.stringify(st.profile);
    if (p !== lastProfile) {
      lastProfile = p;
      renderHeader();
    }
    const t = st.prefs?.theme;
    if (t && t !== root.dataset.theme) applyTheme(t);
  });
  // Saves happen on every keystroke of a note, so the tab bar is redrawn only when its number changes.
  store.onPersist(() => {
    if (reviewSummary(store.get().labs.review).due !== tabDue) renderTabs();
  });
  onMediaChange(renderHeader);
  account.init(store).catch((e) => console.warn("Account services unavailable:", e));
  startOffline();
  window.addEventListener("hashchange", () => route());
  await route();

  if (store.hasLegacy() && CATALOG_BY_ID.get("ai-assisted-development")?.status === "published") {
    const map = await getLegacyMap();
    const info = store.hasLegacy() ? store.migrateFromLegacy(map) : null;
    if (info && info.lessons) toast(`Welcome back — we carried over ${info.lessons} completed lesson${info.lessons === 1 ? "" : "s"} from the previous Academy.`, { timeout: 7000 });
  }
  if (!store.isWritable()) toast("This browser is blocking storage, so progress can't be saved on this device.");
}

boot();
