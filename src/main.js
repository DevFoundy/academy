/*
 * DevFoundy Academy — application bootstrap.
 * Native ES modules, no build step. See docs/ARCHITECTURE.md.
 */
import { createStore, THEME_KEY } from "./core/store.js";
import { parseHash, matchRoute, legacyRedirect } from "./core/router.js";
import { $, $$, esc, icon, toast } from "./core/dom.js";
import { CATALOG_BY_ID, loadCourse } from "./data/loader.js";
import { flatLessons } from "./core/progress.js";
import { openPalette } from "./components/palette.js";
import * as account from "./services/account.js";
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
  $('meta[name="theme-color"]')?.setAttribute("content", theme === "dark" ? "#1a191e" : "#faf8f1");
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
    <button class="search-trigger" type="button" data-open-search aria-label="Search courses and lessons (Ctrl+K)">${icon.search}<span>Search courses…</span><kbd>⌘K</kbd></button>
    <button class="icon-btn" type="button" data-theme-toggle>${icon.moon}${icon.sun}</button>
    ${
      signedIn
        ? accountMenuHTML({ user, name, avatar, sync })
        : account.isConfigured()
          ? `<a class="btn btn-outline btn-sm" href="#/account">Sign in</a>`
          : `<a class="account-chip" href="#/profile" title="Your profile (saved in this browser)">${avatar}<span>${esc(name || "Profile")}</span></a>`
    }
    <button class="icon-btn menu-btn" type="button" aria-expanded="false" aria-controls="mobile-nav" aria-label="Open menu" data-menu>${icon.menu}</button>`;
  wireAccountMenu($("#nav-actions"));
  applyTheme(root.dataset.theme || "light");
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
const lazy = (path, name = "default") => async (ctx) => (await import(path))[name](ctx);
const ROUTES = [
  { pattern: "/", view: lazy("./views/home.js"), title: null },
  { pattern: "/courses", view: lazy("./views/catalog.js"), nav: "courses", title: "Courses", keepScroll: true },
  { pattern: "/course/:id", view: lazy("./views/course.js"), nav: "courses" },
  { pattern: "/learn/:course", view: lazy("./views/learn.js", "resume"), nav: "dashboard", auth: true },
  { pattern: "/learn/:course/project", view: lazy("./views/learn.js", "project"), nav: "dashboard", auth: true },
  { pattern: "/learn/:course/assessment/:module", view: lazy("./views/learn.js", "assessment"), nav: "dashboard", auth: true },
  { pattern: "/learn/:course/:lesson", view: lazy("./views/learn.js", "lesson"), nav: "dashboard", auth: true },
  { pattern: "/paths", view: lazy("./views/paths.js", "pathList"), nav: "paths", title: "Learning pathways" },
  { pattern: "/paths/:id", view: lazy("./views/paths.js", "pathDetail"), nav: "paths" },
  { pattern: "/labs", view: lazy("./views/labs.js", "labIndex"), nav: "labs", title: "Interactive labs" },
  { pattern: "/labs/:lab", view: lazy("./views/labs.js", "labPage"), nav: "labs", auth: true },
  { pattern: "/profile", view: lazy("./views/profile.js"), nav: "dashboard", title: "Your profile", auth: true },
  { pattern: "/dashboard", view: lazy("./views/dashboard.js"), nav: "dashboard", title: "My learning", auth: true },
  { pattern: "/account", view: lazy("./views/account.js"), title: "Account and data" },
  { pattern: "/certificate/:course", view: lazy("./views/certificate.js", "certificatePage"), auth: true },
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
 * Returns a cleanup fn when it rendered the sign-in or migration screen
 * instead of the page; null to render the page.
 */
async function authGate(r, path) {
  if (!account.requiresSignIn()) return null;
  const s0 = account.syncStatus();
  if (!r.auth && !(path === "/account" && s0.auth !== "signed-in")) return null;
  if (!account.isReady() && s0.auth !== "needs-migration") {
    main.innerHTML = `<div class="loading-state" role="status">${loaderFigure()}<p>Loading your learning progress…</p></div>`;
    await account.ready();
  }
  const s = account.syncStatus();
  const { renderLogin, renderMigration } = await import("./views/login.js");
  if (s.auth === "needs-migration") {
    renderMigration(main, store);
    return () => {};
  }
  if (s.auth === "signed-in") return null;
  if (s.auth === "error") {
    main.innerHTML = `<div class="wrap page-head"><div class="notice err"><p>${esc(s.authError || "Sign-in is unavailable right now.")} <button class="btn btn-sm" type="button" onclick="location.reload()">Reload</button></p></div></div>`;
    return () => {};
  }
  setTitle("Sign in");
  return renderLogin(main, { reason: r.auth ? "Sign in to continue to this page." : "" });
}

let cleanup = null;
let renderToken = 0;
let lastPath = null;
let firstRender = true;

export function navigate(hash, { replace = false } = {}) {
  if (replace) {
    history.replaceState(null, "", hash);
    route();
  } else location.hash = hash;
}

export function setTitle(t) {
  document.title = t ? `${t} — DevFoundy Academy` : "DevFoundy Academy — Learn the technology. Build the future.";
}

async function route() {
  const token = ++renderToken;
  const { path, query } = parseHash(location.hash);
  // In-page anchors such as #/course/x#resources are handled after render.
  const [cleanPath, anchor] = path.split("#");
  const redirect = legacyRedirect(cleanPath, await (cleanPath.startsWith("/lesson/") ? getLegacyMap() : Promise.resolve(null)));
  if (redirect) return navigate(redirect, { replace: true });

  const match = matchRoute(ROUTES, cleanPath);
  $$("[data-nav]").forEach((a) => (a.dataset.nav === match?.route.nav ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current")));
  closeMenu();

  if (typeof cleanup === "function") {
    try {
      cleanup();
    } catch {}
  }
  cleanup = null;

  const samePage = lastPath === cleanPath;
  lastPath = cleanPath;
  const slow = setTimeout(() => {
    if (token === renderToken) main.innerHTML = `<div class="loading-state" role="status">${loaderFigure()}<p>Loading…</p></div>`;
  }, 180);

  try {
    if (!match) {
      const { notFound } = await import("./views/about.js");
      notFound({ main, path: cleanPath });
      setTitle("Page not found");
    } else {
      if (match.route.title !== undefined) setTitle(match.route.title);
      // Learning features need an account (only when accounts are configured).
      const gate = await authGate(match.route, cleanPath);
      if (token !== renderToken) return;
      const result = gate ? gate : await match.route.view({ main, params: match.params, query, store, navigate, setTitle, isCurrent: () => token === renderToken });
      if (token !== renderToken) return;
      cleanup = result || null;
    }
  } catch (err) {
    console.error(err);
    if (token !== renderToken) return;
    const offline = !navigator.onLine;
    // Right after a deploy, cached old modules can clash with fresh new ones.
    // Refresh the cache and reload once (see core/stale-modules.js).
    if (!offline && isStaleModuleError(err)) {
      clearTimeout(slow);
      main.innerHTML = `<div class="loading-state" role="status">${loaderFigure()}<p>Updating to the latest version…</p></div>`;
      if ((await recoverFromStaleModules()) || token !== renderToken) return;
    }
    main.innerHTML = `<div class="wrap page-head"><div class="empty"><h1 style="font-size:var(--step-3)">Something went wrong loading this page</h1><p class="muted">${offline ? "You appear to be offline. Course content loads on demand, so reconnect and try again." : "The page failed to load. Try again, or go back to the catalogue."}</p><div class="actions" style="justify-content:center"><button class="btn" type="button" data-retry>Try again</button><a class="btn btn-outline" href="#/courses">Browse courses</a></div></div></div>`;
    $("[data-retry]", main)?.addEventListener("click", route);
  } finally {
    clearTimeout(slow);
  }
  if (token !== renderToken) return;

  if (!samePage || !match?.route.keepScroll) {
    main.classList.remove("view-enter");
    void main.offsetWidth;
    main.classList.add("view-enter");
    if (anchor) document.getElementById(anchor)?.scrollIntoView();
    else window.scrollTo({ top: 0 });
    if (!firstRender) {
      const h1 = $("h1", main);
      if (h1) {
        h1.setAttribute("tabindex", "-1");
        h1.focus({ preventScroll: true });
      } else main.focus({ preventScroll: true });
    }
  }
  firstRender = false;
}

/* ------------------------------------------------------------------ boot */
async function boot() {
  renderHeader();
  // Re-render on auth transitions (sign-in, sign-out, migration answered, account switch).
  let lastAuth = account.syncStatus().auth;
  account.onChange((st) => {
    renderHeader();
    if (st.auth !== lastAuth) {
      lastAuth = st.auth;
      if (st.auth !== "initializing") route();
    }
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
  onMediaChange(renderHeader);
  account.init(store).catch((e) => console.warn("Account services unavailable:", e));
  window.addEventListener("hashchange", route);
  await route();

  if (store.hasLegacy() && CATALOG_BY_ID.get("ai-assisted-development")?.status === "published") {
    const info = store.migrateFromLegacy(await getLegacyMap());
    if (info && info.lessons) toast(`Welcome back — we carried over ${info.lessons} completed lesson${info.lessons === 1 ? "" : "s"} from the previous Academy.`, { timeout: 7000 });
  }
  if (!store.isWritable()) toast("This browser is blocking storage, so progress can't be saved on this device.");
}

boot();
