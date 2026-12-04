/* Account, sync and data controls: guest mode, Google sign-in, display name, export, import, delete. */
import { $, esc, toast, download, formatDate, timeAgo, icon } from "../core/dom.js";
import { breadcrumbs } from "../components/ui.js";
import * as account from "../services/account.js";
import { normalizeState, mergeStates } from "../core/state.js";

export default function accountPage({ main, store, setTitle }) {
  setTitle("Account and data");
  const draw = () => {
    const s = account.syncStatus();
    const user = account.currentUser();
    const state = store.get();
    const courses = Object.keys(state.courses).length;
    main.innerHTML = `
    <div class="wrap page-head">
      ${breadcrumbs([{ label: "Home", href: "#/" }, { label: "Account and data" }])}
      <p class="label" style="margin-top:1.2rem"><span class="star" aria-hidden="true"></span>Your data</p>
      <h1>Account &amp; <em>data.</em></h1>
      <p class="lead">You can learn without an account. Progress, notes and bookmarks are saved in this browser. An optional account syncs them across your devices.</p>
    </div>
    <div class="wrap grid grid-2 account-grid">
      <section class="card" aria-labelledby="sync-h">
        <h2 id="sync-h">Sync across devices</h2>
        ${
          !s.configured
            ? `<div class="notice"><p><strong>Accounts aren't enabled on this deployment yet.</strong> Everything works in guest mode, with progress stored in this browser only. Use “Export my data” to move your progress to another browser. (Site maintainers: see <code>docs/ACCOUNTS_AND_CERTIFICATES.md</code> to enable Google sign-in.)</p></div>`
            : user
              ? `<p>Signed in as <strong>${esc(user.displayName || user.email)}</strong>${user.email ? ` <span class="muted small">(${esc(user.email)})</span>` : ""}.</p>
                 <p class="small muted">${s.lastSyncedAt ? `Last synced ${timeAgo(s.lastSyncedAt)}.` : "Syncing…"} ${s.error ? `<span class="err-text">${esc(s.error)}</span>` : ""}</p>
                 <div class="actions"><button class="btn btn-outline btn-sm" type="button" data-sync>Sync now</button><button class="btn btn-ghost btn-sm" type="button" data-signout>Sign out</button></div>`
              : `<p>Sign in with Google to back up your progress and continue on another device. When you sign in, the progress already on this device is merged into your account, so nothing is lost.</p>
                 ${s.status === "error" ? `<div class="notice err"><p>${esc(s.error)}</p></div>` : ""}
                 <div class="actions"><button class="btn btn-primary" type="button" data-signin>${icon.user} Continue with Google</button></div>
                 <p class="small muted">We store your learning progress, notes, bookmarks and display name. We don't use your data for advertising.</p>`
        }
      </section>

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
        <p class="small">Download everything the Academy stores about your learning as a JSON file. Importing merges a file into this browser without deleting newer progress.</p>
        <p class="small muted">${courses} course${courses === 1 ? "" : "s"} · ${Object.keys(state.notes).length} notes · ${Object.values(state.bookmarks).filter((b) => b.on).length} bookmarks · ${Object.keys(state.certificates).length} certificates</p>
        <div class="actions">
          <button class="btn btn-outline btn-sm" type="button" data-export>${icon.download} Export my data</button>
          <label class="btn btn-ghost btn-sm file-btn">Import a file<input type="file" accept="application/json,.json" data-import class="sr-only" /></label>
        </div>
      </section>

      <section class="card danger-zone" aria-labelledby="del-h">
        <h2 id="del-h">Delete data</h2>
        <p class="small">Removes your progress, notes, bookmarks and certificates from this browser${user ? " and deletes your account data" : ""}. This can't be undone, so export first if you might want it back.</p>
        <form data-delete>
          <label class="field"><span>Type <strong>DELETE</strong> to confirm</span><input name="confirm" autocomplete="off" /></label>
          <div class="actions"><button class="btn btn-danger btn-sm" type="submit">${user ? "Delete my account and data" : "Delete data from this browser"}</button></div>
        </form>
      </section>
    </div>
    <div class="wrap"><p class="small muted" style="margin-top:2rem">Privacy: the Academy has no analytics or advertising trackers. Guest progress never leaves your browser. When you first use Python or SQL exercises, the Pyodide and sql.js runtimes are downloaded from the jsDelivr CDN; your code is not sent anywhere. With an account, your learning data is stored in Google Cloud Firestore under your user ID and is readable only by you.</p></div>`;

    $("[data-signin]", main)?.addEventListener("click", async () => {
      try {
        await account.signIn();
      } catch (e) {
        toast(e.code === "auth/popup-closed-by-user" ? "Sign-in was cancelled." : "Sign-in failed. Please try again.");
      }
    });
    $("[data-signout]", main)?.addEventListener("click", async () => {
      await account.signOut();
      toast("Signed out. Your progress stays on this device.");
    });
    $("[data-sync]", main)?.addEventListener("click", async () => {
      await account.syncNow();
      toast("Synced");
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
        toast("Imported and merged into this browser.");
        draw();
      } catch {
        toast("That file couldn't be read. Choose a JSON export from the Academy.");
      }
    });
    $("[data-delete]", main).addEventListener("submit", async (e) => {
      e.preventDefault();
      if (e.target.confirm.value.trim() !== "DELETE") {
        toast("Type DELETE to confirm.");
        return;
      }
      try {
        if (user) await account.deleteAccountData();
        store.reset();
        toast(user ? "Your account and data were deleted." : "Data deleted from this browser.");
        draw();
      } catch (err) {
        console.warn(err);
        toast("Couldn't delete your account data. Please try again.");
      }
    });
  };
  draw();
  return account.onChange(draw);
}
