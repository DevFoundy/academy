/* The sign-in screen guests see on locked pages, and the guest-progress migration question. */
import { $, esc, toast, icon } from "../core/dom.js";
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

/** The Google button with its messages. Shared by the sign-in screen and the account page. */
export function signInHTML() {
  const s = account.syncStatus();
  if (s.auth === "error") return `<div class="notice err" role="status"><p>${esc(s.authError || "Sign-in is unavailable right now.")}</p></div><div class="actions"><button class="btn btn-outline btn-sm" type="button" data-reload>Reload the page</button></div>`;
  return `${googleButton(s)}
    <div role="status" aria-live="polite">${s.authError ? `<div class="notice err small"><p>${esc(s.authError)}</p></div>` : s.auth === "initializing" && s.slow ? `<div class="notice small"><p>Sign-in is taking longer than usual. You can keep learning as a guest and sign in later.</p></div>` : ""}</div>`;
}

export function wireSignIn(host) {
  $("[data-reload]", host)?.addEventListener("click", () => location.reload());
  $("[data-signin]", host)?.addEventListener("click", async (e) => {
    if (e.currentTarget.getAttribute("aria-disabled") === "true") return;
    try {
      await account.signIn();
    } catch {
      /* message shown via authError */
    }
  });
}

/** What the visitor asked for, and why it needs sign-in. */
function lockedCopy(course, page) {
  const mi = course.modules.findIndex((m) => (page.kind === "assessment" ? m.id === page.id : m.lessons.some((l) => l.id === page.id)));
  if (page.kind === "certificate") return { title: `Sign in to get your <em>certificate.</em>`, why: "A certificate records a whole finished course. We keep that record in your account so it isn't lost with one browser." };
  if (page.kind === "project") return { title: `Sign in to open the <em>capstone project.</em>`, why: "The capstone takes several sittings. Signing in saves the milestones you check off, so you can come back to them on any device." };
  if (page.id === "final") return { title: `Sign in to take the <em>final assessment.</em>`, why: "The final assessment builds on every module, so it needs the results saved in your account." };
  return { title: `Sign in to open <em>module ${mi + 1}.</em>`, why: "The first module of every course is open to everyone. From module 2 on, your place, results and notes are saved to a free account, so you can carry on from any device." };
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
      <section class="card auth-card" aria-labelledby="auth-h">
        <p class="label">${icon.lock} ${esc(course.title)}</p>
        <h1 id="auth-h">${title}</h1>
        <p>${why}</p>
        ${account.isUnconfirmed() ? `<p class="auth-reason">You were signed in on this device, but we can't confirm it right now. Your saved progress is safe.</p>` : ""}
        <div data-signin-host>${signInHTML()}</div>
        <div class="auth-back">
          <h2>Carry on without signing in</h2>
          <ul class="link-list">
            <li><a href="#/learn/${course.id}/${first.lessons[0].id}">Open module 1: ${esc(first.title)}</a></li>
            <li><a href="#/course/${course.id}">Back to the course page</a></li>
          </ul>
        </div>
        <p class="small muted">Signing in is free. What you've done as a guest stays in this browser, and we ask before adding it to your account. We store only your learning data, and only you can read it.</p>
      </section>
    </div>`;
    wireSignIn(main);
  };
  draw();
  return account.onChange(draw);
}

/** Asked at sign-in when this browser holds guest progress the account hasn't been asked about. */
export function renderMigration(main, store) {
  const m = account.pendingMigration();
  const guest = store.peekBucket("devfoundy-academy:v2");
  const courses = guest ? Object.keys(guest.courses).length : 0;
  const lessons = guest ? Object.values(guest.courses).reduce((n, c) => n + Object.keys(c.lessons || {}).length, 0) : 0;
  main.innerHTML = `
  <div class="wrap auth-page">
    <section class="card auth-card" aria-labelledby="mig-h">
      <p class="label"><span class="star" aria-hidden="true"></span>One quick question</p>
      <h1 id="mig-h">Add this device's progress to <em>your account?</em></h1>
      <p>This browser has progress saved without an account: <strong>${courses} course${courses === 1 ? "" : "s"} opened</strong> and <strong>${lessons} completed lesson${lessons === 1 ? "" : "s"}</strong>, plus any notes, bookmarks and lab work.</p>
      <p>You're signed in as <strong>${esc(m?.email || m?.name || "your Google account")}</strong>. If this is your progress, add it and it will be merged with anything already in your account. Nothing newer is overwritten.</p>
      <div class="actions">
        <button class="btn btn-primary" type="button" data-merge>Yes, add it to my account</button>
        <button class="btn btn-outline" type="button" data-keep>No, keep it separate</button>
      </div>
      <p class="small muted">Not your progress (for example, a shared computer)? Choose “keep it separate”: it stays in this browser's guest data and is not uploaded. You'll see it again when you sign out.</p>
    </section>
  </div>`;
  const choose = async (merge, btn) => {
    main.querySelectorAll("button").forEach((b) => (b.disabled = true));
    btn.setAttribute("aria-busy", "true");
    try {
      await account.resolveMigration(merge);
      toast(merge ? "Your progress was added to your account." : "Guest progress kept separate.");
    } catch {
      toast("Something went wrong. Your progress is still saved on this device.");
    }
  };
  $("[data-merge]", main).addEventListener("click", (e) => choose(true, e.currentTarget));
  $("[data-keep]", main).addEventListener("click", (e) => choose(false, e.currentTarget));
}
