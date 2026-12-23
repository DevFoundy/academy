/*
 * The congratulations screen for someone who finishes a course without being
 * signed in. Learning is open to everyone; the certificate needs an account.
 */
import { $, esc } from "../core/dom.js";
import { signInHTML, wireSignIn } from "../views/login.js";
import * as account from "../services/account.js";

const SIGN_IN_LABEL = "Sign In / Create Account";

/** `heading`: "h1" when this is the page, "h2" inside another one. */
export function courseCompleteHTML(course, { heading = "h1" } = {}) {
  return `<section class="card auth-card course-complete" data-course-complete aria-labelledby="complete-h">
    <p class="label"><span class="star" aria-hidden="true"></span>${esc(course.title)}</p>
    <${heading} id="complete-h" class="complete-title" tabindex="-1">Congratulations! You've completed this course.</${heading}>
    ${
      account.isConfigured()
        ? `<p>Create a free DevFoundy account or sign in to claim your certificate of completion and securely save your learning progress.</p>
    ${account.isUnconfirmed() ? `<p class="auth-reason">You were signed in on this device, but we can't confirm it right now. Your saved progress is safe.</p>` : ""}`
        : `<p>Your progress is saved in this browser. Accounts aren't enabled on this deployment, so certificates can't be issued here.</p>`
    }
    <div class="complete-actions">
      ${account.isConfigured() ? `<div data-signin-host></div>` : ""}
      <a class="btn btn-outline" href="#/courses">Continue Learning</a>
    </div>
  </section>`;
}

/**
 * Wire the panel. Signing in always happens from the certificate page's
 * address, so the learner lands on their certificate afterwards, including
 * when sign-in has to leave the page and come back. Returns a cleanup function.
 */
export function wireCourseComplete(root, course) {
  const host = $("[data-signin-host]", root);
  if (!host) return () => {};
  const target = `#/certificate/${course.id}`;
  let drawn = "";
  const draw = () => {
    const s = account.syncStatus();
    if (s.auth === "signed-in") return; // the router is about to show the certificate
    const key = [s.auth, s.signingIn, s.slow, s.authError].join("|");
    if (key === drawn) return;
    drawn = key;
    const focused = host.contains(document.activeElement);
    host.innerHTML = signInHTML({ label: SIGN_IN_LABEL });
    if (focused) $("button", host)?.focus();
    wireSignIn(host, { before: () => location.hash !== target && (location.hash = target) });
  };
  draw();
  const off = account.onChange(draw);
  return () => {
    off();
    account.clearAuthError();
  };
}
