/* Google sign-in controls, shared by the account page and the course-complete screen. */
import { $, esc } from "../core/dom.js";
import * as account from "../services/account.js";

const GOOGLE_G = `<svg class="g-logo" viewBox="0 0 48 48" aria-hidden="true" width="18" height="18"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>`;

const googleButton = (s, label) => {
  const checking = s.auth === "initializing" && !s.slow;
  const busy = s.signingIn || checking;
  return `<button class="btn ${label ? "btn-primary" : "btn-google"}" type="button" data-signin ${busy ? 'aria-disabled="true" aria-busy="true"' : ""}>
    ${busy ? `<span class="spinner spinner-sm" aria-hidden="true"></span>` : label ? "" : GOOGLE_G}
    <span>${checking ? "Getting sign-in ready…" : s.signingIn ? "Waiting for Google…" : esc(label || "Continue with Google")}</span>
  </button>`;
};

/** The sign-in button with its messages. `label`: use this text instead of the Google-branded button. */
export function signInHTML({ label } = {}) {
  const s = account.syncStatus();
  if (s.auth === "error") return `<div class="notice err" role="status"><p>${esc(s.authError || "Sign-in is unavailable right now.")}</p></div><div class="actions"><button class="btn btn-outline btn-sm" type="button" data-reload>Reload the page</button></div>`;
  return `${googleButton(s, label)}
    <div role="status" aria-live="polite">${s.authError ? `<div class="notice err small"><p>${esc(s.authError)}</p></div>` : s.auth === "initializing" && s.slow ? `<div class="notice small"><p>Sign-in is taking longer than usual. You can keep learning as a guest and sign in later.</p></div>` : ""}</div>`;
}

/** `before` runs in the same click, ahead of the sign-in window. */
export function wireSignIn(host, { before } = {}) {
  $("[data-reload]", host)?.addEventListener("click", () => location.reload());
  $("[data-signin]", host)?.addEventListener("click", async (e) => {
    if (e.currentTarget.getAttribute("aria-disabled") === "true") return;
    before?.();
    try {
      await account.signIn();
    } catch {
      /* message shown via authError */
    }
  });
}
