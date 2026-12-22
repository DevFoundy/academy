/* The sign-in screen guests see on locked pages, and the guest-progress migration question. */
import { $, esc, toast, icon, plural, copyText } from "../core/dom.js";
import { STORAGE_KEY } from "../core/store.js";
import { bloom } from "../components/bloom.js";
import * as account from "../services/account.js";

const GOOGLE_G = `<svg class="g-logo" viewBox="0 0 48 48" aria-hidden="true" width="18" height="18"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>`;

const googleButton = (s) => {
  const checking = s.auth === "initializing" && !s.slow;
  const busy = s.signingIn || checking;
  return `<button class="btn btn-google" type="button" data-signin ${busy ? 'aria-disabled="true" aria-busy="true"' : ""}>
    ${busy ? `<span class="spinner spinner-sm" aria-hidden="true"></span>` : GOOGLE_G}
    <span>${checking ? "Getting sign-in ready…" : s.signingIn ? "Waiting for Google…" : "Continue with Google"}</span>
  </button>`;
};

/** Closing the window or being offline isn't a fault, so it doesn't look like one. */
const CALM = new Set(["auth/popup-closed-by-user", "auth/cancelled-popup-request", "auth/user-cancelled", "academy/offline"]);

function signInMessage(s) {
  if (s.signingIn) return `<p class="small muted">Finish signing in in the Google window. It may be behind this one.</p>`;
  if (s.authError) return `<div class="notice small ${CALM.has(s.authErrorCode) ? "" : "err"}"><p>${esc(s.authError)}</p></div>`;
  if (s.auth === "initializing" && s.slow) return `<div class="notice small"><p>Sign-in is taking longer than usual to load. You can keep learning as a guest and sign in later.</p></div>`;
  return "";
}

/** The Google button with its messages. Shared by the sign-in screen and the account page. */
export function signInHTML() {
  const s = account.syncStatus();
  const app = account.inAppBrowser();
  if (s.auth === "error") {
    const offline = s.authErrorCode === "academy/offline";
    return `<div class="signin"><div class="notice ${offline ? "" : "err"}" role="status"><p>${esc(s.authError || "Sign-in is unavailable right now.")}</p></div>${offline ? "" : `<button class="btn btn-outline" type="button" data-reload>Reload the page</button>`}</div>`;
  }
  return `<div class="signin">
    ${app ? `<div class="notice warn small"><p><strong>Open the Academy in your browser first.</strong> Google doesn't allow sign-in inside ${esc(app === "this app" ? "another app" : app)}. Use the menu to open this page in Safari or Chrome, or copy the link.</p></div><button class="btn btn-outline" type="button" data-copy-link>${icon.copy} Copy the link</button>` : ""}
    ${googleButton(s)}
    <div role="status" aria-live="polite">${signInMessage(s)}</div>
    ${s.authErrorCode === "auth/popup-blocked" && !s.signingIn ? `<button class="btn btn-ghost btn-wrap" type="button" data-signin-redirect>Sign in without a pop-up</button>` : ""}
  </div>`;
}

export function wireSignIn(host) {
  const start = (options) => (e) => {
    if (e.currentTarget.getAttribute("aria-disabled") === "true") return;
    account.signIn(options).catch(() => {}); // the message is shown through authError
  };
  $("[data-reload]", host)?.addEventListener("click", () => location.reload());
  $("[data-copy-link]", host)?.addEventListener("click", () => copyText(location.href));
  $("[data-signin]", host)?.addEventListener("click", start());
  $("[data-signin-redirect]", host)?.addEventListener("click", start({ redirect: true }));
}

/** What the visitor asked for, and why it needs sign-in. */
function lockedCopy(course, page) {
  const mi = course.modules.findIndex((m) => (page.kind === "assessment" ? m.id === page.id : m.lessons.some((l) => l.id === page.id)));
  if (page.kind === "certificate") return { title: "Sign in to get your certificate", why: "A certificate records a whole finished course. We keep that record in your account so it isn't lost with one browser." };
  if (page.kind === "project") return { title: "Sign in to open the capstone project", why: "The capstone takes several sittings. Signing in saves the milestones you check off, so you can come back to them on any device." };
  if (page.id === "final") return { title: "Sign in to take the final assessment", why: "The final assessment builds on every module, so it needs the results saved in your account." };
  return { title: `Sign in to open module ${mi + 1}`, why: "The first module of every course is open to everyone. From module 2 on, your place, results and notes are saved to a free account, so you can carry on from any device." };
}

/**
 * Shown to guests in place of a page that needs sign-in. Says why, and always
 * offers a way back to the course and the module that is open.
 */
export function renderLocked(main, { course, page }) {
  const { title, why } = lockedCopy(course, page);
  const first = course.modules[0];
  let drawn = "";
  const draw = () => {
    const s = account.syncStatus();
    if (s.auth === "signed-in" || s.auth === "needs-migration") return; // the router is about to replace this screen
    const key = [s.auth, s.signingIn, s.slow, s.authError].join("|");
    if (key === drawn) return;
    const redraw = drawn !== "";
    drawn = key;
    const host = redraw && $("[data-signin-host]", main);
    if (host) {
      const focused = host.contains(document.activeElement);
      host.innerHTML = signInHTML();
      if (focused) $("button", host)?.focus();
      return wireSignIn(host);
    }
    main.innerHTML = `
    <div class="wrap auth-page">
      <section class="auth-main" aria-labelledby="auth-h">
        <p class="muted auth-course">${icon.lock} ${esc(course.title)}</p>
        <h1 id="auth-h">${esc(title)}</h1>
        <p class="lead">${esc(why)}</p>
        ${account.isUnconfirmed() ? `<p class="auth-reason">You were signed in on this device, but we can't confirm it right now. Your saved progress is safe.</p>` : ""}
        <div data-signin-host>${signInHTML()}</div>
        <p class="small muted">Signing in is free. What you've done as a guest stays in this browser, and we ask before adding it to your account. We store only your learning data, and only you can read it.</p>
      </section>
      <aside class="auth-open" aria-labelledby="auth-open-h">
        ${bloom({ petals: course.modules.map((_, i) => (i ? 0 : 1)), size: 128 })}
        <h2 id="auth-open-h">Module 1 is open to everyone</h2>
        <p>${esc(first.title)}: ${plural(first.lessons.length, "lesson")}, exercises and an assessment, with no account.</p>
        <div class="actions"><a class="btn" href="#/learn/${esc(course.id)}/${esc(first.lessons[0].id)}">Open module 1</a><a class="btn btn-ghost" href="#/course/${esc(course.id)}">Course page</a></div>
      </aside>
    </div>`;
    wireSignIn(main);
  };
  draw();
  const off = account.onChange(draw);
  return () => {
    off();
    account.clearAuthError();
  };
}

/** Asked at sign-in when this browser holds guest progress the account hasn't been asked about. */
export function renderMigration(main, store) {
  const m = account.pendingMigration();
  const guest = store.peekBucket(STORAGE_KEY);
  const courses = Object.values(guest?.courses || {});
  const lessons = courses.reduce((n, c) => n + Object.keys(c.lessons || {}).length, 0);
  const notes = Object.values(guest?.notes || {}).filter((n) => n?.text?.trim()).length;
  const labs = Object.keys(guest?.labs || {}).filter((id) => id !== "activity" && id !== "review").length;
  const found = [plural(courses.length, "course") + " opened", plural(lessons, "lesson") + " completed", notes && plural(notes, "note"), labs && `saved work in ${plural(labs, "lab")}`].filter(Boolean);
  main.innerHTML = `
  <div class="wrap auth-page auth-single">
    <section class="auth-main" aria-labelledby="mig-h">
      <h1 id="mig-h">Add this browser's progress to your account?</h1>
      <p class="lead">You're signed in as <strong>${esc(m?.email || m?.name || "your Google account")}</strong>. This browser also has work saved from before you signed in.</p>
      <ul class="auth-found">${found.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>
      <p>If it's yours, add it: it's combined with what's in your account, and nothing newer is overwritten. If this is a shared computer, keep it separate.</p>
      <div class="actions">
        <button class="btn btn-primary" type="button" data-merge>Add it to my account</button>
        <button class="btn btn-outline" type="button" data-keep>Keep it separate</button>
      </div>
      <p class="small muted" role="status" data-merge-status>Kept separate, it stays in this browser, isn't uploaded, and is there again when you sign out.</p>
    </section>
  </div>`;
  const buttons = [...main.querySelectorAll("button")];
  const choose = async (merge, btn) => {
    buttons.forEach((b) => (b.disabled = true));
    btn.setAttribute("aria-busy", "true");
    btn.textContent = merge ? "Adding…" : "Opening your account…";
    try {
      await account.resolveMigration(merge);
      toast(merge ? "Your progress was added to your account." : "Guest progress kept separate.");
    } catch {
      btn.removeAttribute("aria-busy");
      btn.textContent = merge ? "Add it to my account" : "Keep it separate";
      buttons.forEach((b) => (b.disabled = false));
      const status = $("[data-merge-status]", main);
      if (status) status.textContent = "That didn't work. Your progress is still saved on this device. Please try again.";
    }
  };
  $("[data-merge]", main).addEventListener("click", (e) => choose(true, e.currentTarget));
  $("[data-keep]", main).addEventListener("click", (e) => choose(false, e.currentTarget));
}
