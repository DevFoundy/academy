/* Account dashboard: Google profile, sync status, learning summary, display name, export/import, deletion. */
import { $, esc, toast, download, timeAgo, icon } from "../core/dom.js";
import { clearMedia } from "../services/profile-media.js";
import { breadcrumbs } from "../components/ui.js";
import * as account from "../services/account.js";
import { signInHTML, wireSignIn } from "./login.js";
import { normalizeState, mergeStates } from "../core/state.js";

const SYNC_LABEL = {
  loading: "Loading your progress…",
  saving: "Saving…",
  synced: "Synced",
  offline: "Offline — saved locally",
  error: "Sync failed — retry available",
};

function summary(state) {
  const courses = Object.values(state.courses);
  const completed = courses.filter((c) => c.completedAt).length;
  const lessons = courses.reduce((n, c) => n + Object.keys(c.lessons).length, 0);
  const passed = courses.reduce((n, c) => n + Object.values(c.assessments).filter((a) => a.passed).length, 0);
  return { started: courses.length, completed, lessons, passed, notes: Object.keys(state.notes).length, bookmarks: Object.values(state.bookmarks).filter((b) => b.on).length, certificates: Object.keys(state.certificates).length };
}

export default function accountPage({ main, store, setTitle }) {
  setTitle("Account and data");
  let busy = "";
  let left = false; // the router has moved on; a slow action must not redraw over the new page
  const accounts = account.isConfigured();
  const draw = () => {
    if (left) return;
    const s = account.syncStatus();
    const unconfirmed = account.isUnconfirmed(); // an account's copy on this device, sign-in not confirmed
    const user = s.auth === "signed-in" ? account.currentUser() : null;
    const state = store.get();
    const n = summary(state);
    const initial = (user?.displayName || user?.email || "?").charAt(0).toUpperCase();
    main.innerHTML = `
    <div class="wrap page-head">
      ${breadcrumbs([{ label: "Home", href: "#/" }, { label: "Account and data" }])}
      <p class="label" style="margin-top:1.2rem"><span class="star" aria-hidden="true"></span>${user ? "Your account" : "Your data"}</p>
      <h1>${user ? `Hi, <em>${esc((user.displayName || "learner").split(" ")[0])}.</em>` : `Account &amp; <em>data.</em>`}</h1>
      <p class="lead">${user ? "Your progress, notes and results sync automatically to every device where you sign in with this Google account." : unconfirmed ? "We can't confirm your sign-in right now. This is the copy of your learning data saved on this device." : accounts ? "You're learning as a guest, so your progress is saved in this browser only. Sign in to keep it in an account, or export a copy." : "Accounts aren't enabled on this deployment yet, so progress is saved in this browser only."}</p>
    </div>
    <div class="wrap grid grid-2 account-grid">
      ${
        user
          ? `<section class="card" aria-labelledby="profile-h">
        <h2 id="profile-h" class="sr-only">Profile</h2>
        <div class="profile-row">
          ${user.photoURL ? `<img class="profile-photo" src="${esc(user.photoURL)}" alt="" referrerpolicy="no-referrer" width="64" height="64" />` : `<span class="profile-photo avatar" aria-hidden="true" style="display:grid;place-items:center;font-size:1.6rem">${esc(initial)}</span>`}
          <div>
            <p style="margin:0"><strong>${esc(user.displayName || "Google account")}</strong></p>
            <p class="small muted" style="margin:0">${esc(user.email)}</p>
          </div>
        </div>
        <div class="stat-row" aria-label="Learning summary">
          <div><strong>${n.completed}</strong><span class="small muted">course${n.completed === 1 ? "" : "s"} completed</span></div>
          <div><strong>${n.started}</strong><span class="small muted">started</span></div>
          <div><strong>${n.lessons}</strong><span class="small muted">lessons done</span></div>
          <div><strong>${n.passed}</strong><span class="small muted">assessments passed</span></div>
        </div>
        <div class="actions"><a class="btn btn-sm" href="#/dashboard">My learning <span aria-hidden="true">→</span></a><button class="btn btn-ghost btn-sm" type="button" data-signout ${busy || account.isSigningOut() ? "disabled" : ""}>Sign out</button></div>
      </section>

      <section class="card" aria-labelledby="sync-h">
        <h2 id="sync-h">Sync</h2>
        <p role="status" aria-live="polite"><span class="sync-pill" data-state="${esc(s.sync)}">${esc(SYNC_LABEL[s.sync] || "Not syncing")}</span></p>
        <p class="small muted">${s.lastSyncedAt ? `Last successful sync ${timeAgo(s.lastSyncedAt)}.` : "Not synced yet on this device."}${s.dirty && s.sync !== "saving" ? " Some changes are waiting to upload; they're safe on this device." : ""}</p>
        ${s.error ? `<div class="notice err small"><p>${esc(s.error)}</p></div>` : ""}
        <div class="actions"><button class="btn btn-outline btn-sm" type="button" data-sync ${busy ? "disabled" : ""} ${busy === "sync" ? 'aria-busy="true"' : ""}>${busy === "sync" ? "Syncing…" : "Sync now"}</button></div>
        <p class="small muted">Sync happens automatically a moment after each change, when you come back online, and when you return to this tab.</p>
      </section>`
          : accounts
            ? `<section class="card" aria-labelledby="sync-h">
        <h2 id="sync-h">Sign in</h2>
        <p class="small">Sign in for later modules, capstone projects, final assessments and certificates, and to carry on from any device. It's free, and there's no new password to remember.</p>
        ${signInHTML()}
        <p class="small muted">${n.started ? "We'll ask before adding this browser's guest progress to your account." : "Labs and the first module of every course are open without an account."}</p>
      </section>`
            : `<section class="card" aria-labelledby="sync-h">
        <h2 id="sync-h">Sync across devices</h2>
        <div class="notice"><p><strong>Accounts aren't enabled on this deployment yet.</strong> Everything works in guest mode, with progress stored in this browser only. Use “Export my data” to move your progress to another browser. (Site maintainers: see <code>docs/ACCOUNTS_AND_CERTIFICATES.md</code> to enable Google sign-in.)</p></div>
      </section>`
      }

      <section class="card" aria-labelledby="name-h">
        <h2 id="name-h">Display name</h2>
        <p class="small muted">Used on your dashboard and printed on certificates. It doesn't have to be your legal name.</p>
        <form class="row" data-name>
          <label class="field" style="flex:1"><span class="sr-only">Display name</span><input name="name" maxlength="80" value="${esc(state.profile.displayName)}" placeholder="e.g. Sam Rivera" autocomplete="name" /></label>
          <button class="btn btn-sm" type="submit">Save</button>
        </form>
      </section>

      <section class="card" aria-labelledby="exp-h">
        <h2 id="exp-h">Export or import</h2>
        <p class="small">Download everything the Academy stores about your learning as a JSON file. Importing merges a file in without deleting newer progress${user ? ", and the result syncs to your account" : ""}.</p>
        <p class="small muted">${n.started} course${n.started === 1 ? "" : "s"} · ${n.notes} notes · ${n.bookmarks} bookmarks · ${n.certificates} certificates</p>
        <div class="actions">
          <button class="btn btn-outline btn-sm" type="button" data-export>${icon.download} Export my data</button>
          <label class="btn btn-ghost btn-sm file-btn">Import a file<input type="file" accept="application/json,.json" data-import class="sr-only" /></label>
        </div>
      </section>

      ${unconfirmed ? "" : `<section class="card danger-zone" aria-labelledby="del-h">
        <h2 id="del-h">${user ? "Delete account data" : "Delete data"}</h2>
        <p class="small">${
          user
            ? "Permanently deletes your learning data from the Academy's servers and from this device, and removes your Academy sign-in. Google will ask you to confirm it's you. This can't be undone, so export first if you might want it back. Other devices you're signed in on will stop syncing."
            : "Removes your progress, notes, bookmarks and certificates from this browser. This can't be undone, so export first if you might want it back."
        }</p>
        <form data-delete>
          <label class="field"><span>Type <strong>DELETE</strong> to confirm</span><input name="confirm" autocomplete="off" /></label>
          <div class="actions"><button class="btn btn-danger btn-sm" type="submit" ${busy ? "disabled" : ""}>${busy === "delete" ? "Deleting…" : user ? "Delete my account and data" : "Delete data from this browser"}</button></div>
        </form>
      </section>`}
    </div>
    <div class="wrap"><p class="small muted" style="margin-top:2rem">Privacy: the Academy has no analytics or advertising trackers. With an account, your learning data (progress, notes, bookmarks, results, certificates and display name) is stored in Google Cloud Firestore under your account ID and is readable only by you. We receive your Google name, email and profile photo to show them here; we never see your Google password. When you first use Python or SQL exercises, the Pyodide and sql.js runtimes are downloaded from the jsDelivr CDN; your code is not sent anywhere.</p></div>`;

    wireSignIn(main);
    $("[data-signout]", main)?.addEventListener("click", async () => {
      busy = "signout";
      draw();
      try {
        const { unsynced } = await account.signOut();
        toast(unsynced ? "Signed out. Some changes couldn't upload yet; they're kept on this device and will sync next time you sign in." : "Signed out.", { timeout: unsynced ? 7000 : 3600 });
      } catch {
        toast("Couldn't sign out. Please try again.");
      } finally {
        busy = "";
      }
    });
    $("[data-sync]", main)?.addEventListener("click", async () => {
      busy = "sync";
      draw();
      const r = await account.syncNow();
      busy = "";
      draw();
      toast(r.sync === "synced" ? "Synced" : r.sync === "offline" ? "You're offline. Changes are saved here and will sync when you reconnect." : "Sync failed. Try again in a moment.");
    });
    $("[data-name]", main).addEventListener("submit", (e) => {
      e.preventDefault();
      store.setDisplayName(e.target.name.value);
      toast("Display name saved");
    });
    $("[data-export]", main).addEventListener("click", () => {
      const payload = { exportedAt: new Date().toISOString(), app: "DevFoundy Academy", schema: 2, state: store.get() };
      download(`devfoundy-academy-${new Date().toISOString().slice(0, 10)}.json`, JSON.stringify(payload, null, 2));
    });
    $("[data-import]", main).addEventListener("change", async (e) => {
      const file = e.target.files[0];
      if (!file) return;
      try {
        const data = JSON.parse(await file.text());
        const incoming = normalizeState(data.state || data);
        store.replace(mergeStates(store.get(), incoming));
        toast(user ? "Imported and merged. Syncing to your account…" : "Imported and merged into this browser.");
        draw();
      } catch {
        toast("That file couldn't be read. Choose a JSON export from the Academy.");
      }
    });
    $("[data-delete]", main)?.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (e.target.confirm.value.trim() !== "DELETE") {
        toast("Type DELETE to confirm.");
        return;
      }
      busy = "delete";
      draw();
      try {
        // Profile photos/banners live on this device (IndexedDB), so remove them too.
        const bucket = store.key();
        if (user) await account.deleteAccount();
        else store.reset();
        await clearMedia(bucket).catch(() => {});
        toast(user ? "Your account data was deleted." : "Data deleted from this browser.");
      } catch (err) {
        console.warn(err);
        const cancelled = /popup-closed|cancelled/.test(err?.code || "");
        toast(cancelled ? "Deletion cancelled. Nothing was deleted." : err?.message?.startsWith("Allow pop-ups") || err?.code === "academy/partial-delete" ? err.message : "Couldn't delete your account data. Nothing was removed; please try again.");
      } finally {
        busy = "";
        draw();
      }
    });
  };
  draw();
  // Redraw for sign-in and sync news, but never over something being typed.
  const offAccount = account.onChange(() => {
    const el = document.activeElement;
    if (main.contains(el) && el.matches("input:not([type=file])") && account.syncStatus().auth !== "signed-in") return;
    const signIn = main.contains(el) && el.hasAttribute("data-signin");
    draw();
    if (signIn) $("[data-signin]", main)?.focus();
  });
  return () => {
    left = true;
    offAccount();
  };
}
