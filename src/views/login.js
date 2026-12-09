/* Sign-in screen ("Continue with Google") and the guest-progress migration prompt. */
import { $, esc, toast } from "../core/dom.js";
import * as account from "../services/account.js";

const GOOGLE_G = `<svg class="g-logo" viewBox="0 0 48 48" aria-hidden="true" width="18" height="18"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>`;

/** Full-page sign-in. `reason` explains why it appeared (e.g. a gated page). */
export function renderLogin(main, { reason = "" } = {}) {
  const draw = () => {
    const s = account.syncStatus();
    const busy = s.signingIn || s.auth === "initializing";
    main.innerHTML = `
    <div class="wrap auth-page">
      <section class="card auth-card" aria-labelledby="auth-h">
        <p class="label"><span class="star" aria-hidden="true"></span>DevFoundy Academy</p>
        <h1 id="auth-h">Welcome to the <em>Academy.</em></h1>
        ${reason ? `<p class="auth-reason">${esc(reason)}</p>` : ""}
        <p class="lead">Sign in to start courses, save your progress and earn certificates.</p>
        <button class="btn btn-google" type="button" data-signin ${busy ? "disabled aria-busy=\"true\"" : ""}>
          ${busy ? `<span class="spinner spinner-sm" aria-hidden="true"></span>` : GOOGLE_G}
          <span>${s.auth === "initializing" ? "Checking your sign-in…" : s.signingIn ? "Waiting for Google…" : "Continue with Google"}</span>
        </button>
        <div role="status" aria-live="polite">${s.authError ? `<div class="notice err small"><p>${esc(s.authError)}</p></div>` : ""}</div>
        <ul class="auth-points">
          <li><strong>Learn on any device.</strong> Lessons, notes, bookmarks and results sync automatically between your Mac, PC, phone and tablet.</li>
          <li><strong>Private by default.</strong> We store only your learning data, under your Google account ID, readable by you alone. No ads, no trackers, no password to remember.</li>
          <li><strong>Yours to keep.</strong> Export or delete your data at any time from your account page.</li>
        </ul>
        <p class="small muted">You can browse the <a href="#/courses">course catalogue</a> and <a href="#/paths">pathways</a> without signing in.</p>
      </section>
    </div>`;
    $("[data-signin]", main)?.addEventListener("click", async () => {
      try {
        await account.signIn();
      } catch {
        /* message shown via authError */
      }
    });
  };
  draw();
  return account.onChange(draw);
}

/** Asked once per account when this browser holds guest progress. */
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
      <p>This browser has progress saved without an account: <strong>${courses} course${courses === 1 ? "" : "s"}</strong> and <strong>${lessons} completed lesson${lessons === 1 ? "" : "s"}</strong>, plus any notes and bookmarks.</p>
      <p>You're signed in as <strong>${esc(m?.email || m?.name || "your Google account")}</strong>. If this is your progress, add it and it will be merged with anything already in your account. Nothing newer is overwritten.</p>
      <div class="actions">
        <button class="btn btn-primary" type="button" data-merge>Yes, add it to my account</button>
        <button class="btn btn-outline" type="button" data-keep>No, keep it separate</button>
      </div>
      <p class="small muted">Not your progress (for example, a shared computer)? Choose “keep it separate”: it stays in this browser's guest data and is not uploaded.</p>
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
