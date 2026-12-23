/*
 * Account and data: who is signed in, whether everything is synced, courses
 * kept for offline, export and import, and deletion. The page is drawn once per
 * learner; news about sync, sign-in and saved courses updates its own part, so
 * nothing jumps while someone is typing or reading.
 */
import { $, esc, toast, download, icon, plural, formatDate, debounce } from "../core/dom.js";
import { clearMedia, mediaUrl } from "../services/profile-media.js";
import { breadcrumbs } from "../components/ui.js";
import { avatarHtml } from "../components/avatar.js";
import { syncToast, signOutWithToast } from "../components/account-menu.js";
import { CATALOG_BY_ID } from "../data/loader.js";
import * as account from "../services/account.js";
import * as offline from "../services/offline.js";
import { signInHTML, wireSignIn } from "./login.js";
import { exportPayload, readBackup, previewImport, countState, longestNotes } from "../core/backup.js";

const COUNTS = [
  ["courses", (n) => `${plural(n, "course")} started`],
  ["lessons", (n) => `${plural(n, "completed lesson")}`],
  ["assessments", (n) => `${plural(n, "passed assessment")}`],
  ["notes", (n) => plural(n, "note")],
  ["bookmarks", (n) => plural(n, "bookmark")],
  ["certificates", (n) => plural(n, "certificate")],
  ["reviews", (n) => plural(n, "review question")],
  ["days", (n) => plural(n, "learning day")],
];
const countLines = (counts) => COUNTS.filter(([k]) => counts[k] > 0).map(([k, say]) => say(counts[k]));

/** A reflection is kept beside its lesson's notes, as "course/lesson:reflection". */
const lessonOf = (key) => key.replace(/:reflection$/, "");
function noteTitle(key) {
  const [courseId, lessonId] = lessonOf(key).split("/");
  const course = CATALOG_BY_ID.get(courseId);
  return course?.modules?.flatMap((m) => m.lessons).find((l) => l.id === lessonId)?.title || lessonId;
}

/* ------------------------------------------------------------------ parts */
function syncHTML(state) {
  const s = account.syncStatus();
  const d = account.describeSync(s);
  const heavy = /too large/.test(s.error || "") ? longestNotes(state) : [];
  return `<span class="sync-dot acct-dot" data-tone="${d.tone}" aria-hidden="true"></span>
    <div>
      <h2 id="sync-h">${esc(d.title)}</h2>
      <p>${esc(d.detail)}</p>
      ${heavy.length ? `<p class="small">Your longest notes: ${heavy.map((n) => `<a href="#/learn/${esc(lessonOf(n.key))}">${esc(noteTitle(n.key))}</a> (${Math.round(n.bytes / 1000)} KB)`).join(", ")}.</p>` : ""}
    </div>
    ${s.auth === "signed-in" ? `<button class="btn ${d.retry ? "" : "btn-outline"} btn-sm" type="button" data-sync ${d.tone === "busy" ? 'aria-disabled="true"' : ""}>${d.retry ? "Retry now" : "Sync now"}</button>` : ""}`;
}

function previewHTML({ file, name, exportedAt, dropped, preview, signedIn }) {
  const added = countLines(preview.added);
  const inFile = countLines(file);
  return `<div class="acct-preview" role="group" aria-labelledby="preview-h">
    <h3 id="preview-h" tabindex="-1">${preview.changes ? "Ready to merge" : "Nothing new in this file"}</h3>
    <dl>
      <div><dt>File</dt><dd>${esc(file.name || "")}${exportedAt ? `, exported ${esc(formatDate(exportedAt))}` : ""}${name ? `, by ${esc(name)}` : ""}</dd></div>
      <div><dt>Contains</dt><dd>${inFile.length ? esc(inFile.join(", ")) : "No learning activity"}</dd></div>
      <div><dt>Adds here</dt><dd>${added.length ? esc(added.join(", ")) : preview.changes ? "No new items, but some are newer than the copies here and will replace them" : "Nothing. Everything in it is already here"}</dd></div>
    </dl>
    ${dropped ? `<p class="small muted">${plural(dropped, "entry", "entries")} in the file couldn't be read and will be left out.</p>` : ""}
    ${preview.tooLarge && signedIn ? `<div class="notice warn small"><p>Merged, your data would be too large for an account to sync. It would still be saved on this device.</p></div>` : ""}
    ${preview.changes ? `<p class="small muted">Merging never removes progress. Where both sides have the same note, the newer one is kept.${signedIn ? " The result syncs to your account." : ""}</p>` : ""}
    <div class="actions">${preview.changes ? `<button class="btn btn-sm" type="button" data-merge-file>Merge into my data</button>` : ""}<button class="btn btn-ghost btn-sm" type="button" data-cancel-file>${preview.changes ? "Cancel" : "Close"}</button></div>
  </div>`;
}

function offlineRows(state, saved, busyId) {
  const started = Object.entries(state.courses).sort(([, a], [, b]) => b.lastAt - a.lastAt).map(([id]) => id);
  const ids = [...new Set([...saved, ...started])].filter((id) => CATALOG_BY_ID.get(id)?.status === "published");
  if (!ids.length) return `<p class="muted">Start a course and you can keep it here. <a href="#/courses">Browse courses</a></p>`;
  return `<ul class="acct-courses">${ids
    .slice(0, 12)
    .map((id) => {
      const on = saved.includes(id);
      const title = CATALOG_BY_ID.get(id).title;
      const label = busyId === id ? "Saving…" : on ? "Remove" : "Keep for offline";
      return `<li><span><a href="#/course/${esc(id)}">${esc(title)}</a>${on ? `<small>${icon.check} Kept on this device</small>` : ""}</span>
        <button class="btn btn-sm ${on ? "btn-ghost" : "btn-outline"}" type="button" data-offline="${esc(id)}" data-on="${on}" ${busyId ? "disabled" : ""}>${label}<span class="sr-only">: ${esc(title)}</span></button></li>`;
    })
    .join("")}</ul>`;
}

/* ------------------------------------------------------------------- page */
export default function accountPage({ main, store, setTitle }) {
  setTitle("Account and data");
  let left = false; // the router has moved on; a slow action must not draw over the new page
  let drawnFor = "";
  let incoming = null; // a checked file waiting for the learner's answer
  let savingId = "";
  const accounts = account.isConfigured();
  const signedInUser = () => (account.syncStatus().auth === "signed-in" ? account.currentUser() : null);
  const pageKey = () => [signedInUser()?.uid || "", account.isUnconfirmed(), store.key()].join("|");

  /* Each of these redraws one part, if the page is still there. */
  let lastSync = "";
  const drawSync = () => {
    const host = !left && $("[data-sync-host]", main);
    if (!host) return;
    const html = syncHTML(store.get());
    if (html === lastSync) return;
    lastSync = html;
    const focused = host.contains(document.activeElement) && document.activeElement.hasAttribute("data-sync");
    host.innerHTML = html;
    if (focused) $("[data-sync]", host)?.focus();
    // Said once it settles, not at every step of a normal save.
    const d = account.describeSync();
    if (d.tone === "error" || d.tone === "offline") say(`${d.title}. ${d.detail}`);
  };
  let said = "";
  const say = (text) => {
    if (text === said) return;
    said = text;
    const el = $("[data-sync-say]", main);
    if (el) el.textContent = text;
  };
  const drawCounts = () => {
    const el = !left && $("[data-counts]", main);
    if (el) el.textContent = countLines(countState(store.get())).join(", ") || "Nothing saved yet";
  };
  const drawSignIn = () => {
    const host = !left && $("[data-signin-host]", main);
    if (!host) return;
    const focused = host.contains(document.activeElement);
    host.innerHTML = signInHTML();
    wireSignIn(host);
    if (focused) $("button", host)?.focus();
  };
  const drawOffline = async () => {
    const saved = await offline.savedCourses().catch(() => []);
    const host = !left && $("[data-offline-host]", main);
    if (!host) return;
    const status = offline.offlineStatus();
    if (status === "ready") $("[data-offline-about]", main).textContent = "Lessons you've opened already work without a connection. Keep a whole course here before a journey. Python and SQL exercises download their engines from the web, so they may need a connection.";
    const focusedId = host.contains(document.activeElement) ? document.activeElement.dataset.offline : null;
    host.innerHTML =
      status === "ready"
        ? offlineRows(store.get(), saved, savingId)
        : `<p class="muted">${status === "starting" ? "Getting offline copies ready…" : "Offline copies aren't available in this browser or at this address."}</p>`;
    if (focusedId) $(`[data-offline="${CSS.escape(focusedId)}"]`, host)?.focus();
  };
  const drawImport = (message = "") => {
    const host = !left && $("[data-import-host]", main);
    if (!host) return;
    if (message) {
      host.innerHTML = `<div class="notice err small" role="alert"><p>${esc(message)}</p></div>`;
      return;
    }
    host.innerHTML = incoming ? previewHTML({ ...incoming, signedIn: !!signedInUser() }) : "";
    if (incoming) $("#preview-h", host).focus();
  };

  const draw = () => {
    if (left) return;
    drawnFor = pageKey();
    lastSync = "";
    said = "";
    const user = signedInUser();
    const unconfirmed = account.isUnconfirmed(); // an account's copy on this device, sign-in not confirmed
    const { profile } = store.get();
    const name = profile.displayName || user?.displayName || "";
    const avatar = avatarHtml({ profile, name, photoUrl: profile.avatar === "photo" ? mediaUrl(store.key(), "avatar") : null, googleUrl: user?.photoURL, size: 72 });
    main.innerHTML = `
    <div class="wrap page-head">
      ${breadcrumbs([{ label: "Home", href: "#/" }, { label: "Account and data" }])}
      <h1>Account and data</h1>
    </div>
    <div class="wrap acct">
      <section class="acct-id" aria-label="${user ? "Signed in" : "Guest"}">
        ${avatar}
        <div class="acct-who">
          ${
            user
              ? `<p class="acct-name">${esc(name || "Google account")}</p><p class="muted">${esc(user.email)}</p>`
              : `<p class="acct-name">${unconfirmed ? "Sign-in not confirmed" : "You're learning as a guest"}</p><p class="muted">${unconfirmed ? "This is your account's copy on this device. New work is kept with it." : accounts ? "Labs and the first module of every course are open to you." : "Accounts aren't switched on for this copy of the Academy."}</p>`
          }
        </div>
        ${user ? `<button class="btn btn-ghost btn-sm" type="button" data-signout>Sign out</button>` : ""}
      </section>
      <section class="acct-sync" aria-labelledby="sync-h" data-sync-host></section>
      <p class="sr-only" role="status" data-sync-say></p>
      ${
        !user && accounts
          ? `<section class="acct-signin" aria-labelledby="signin-h">
        <div><h2 id="signin-h">Carry on from any device</h2><p>Sign in, free, to open every module, capstone, final assessment and certificate. ${Object.keys(store.get().courses).length && !unconfirmed ? "We ask before adding this browser's progress to your account." : "There's no new password to remember."}</p></div>
        <div data-signin-host></div>
      </section>`
          : ""
      }

      <section class="acct-row" aria-labelledby="name-h">
        <div><h2 id="name-h">Your name</h2><p class="muted">Shown on your dashboard and printed on certificates. It doesn't have to be your legal name.</p></div>
        <form data-name>
          <label class="sr-only" for="acct-name">Display name</label>
          <div class="acct-inline"><input id="acct-name" name="name" maxlength="80" value="${esc(profile.displayName)}" placeholder="e.g. Sam Rivera" autocomplete="name" /><button class="btn btn-outline" type="submit">Save name</button></div>
          <p class="small"><a href="#/profile">Edit the rest of your profile</a></p>
        </form>
      </section>

      <section class="acct-row" aria-labelledby="off-h">
        <div><h2 id="off-h">Courses offline</h2><p class="muted" data-offline-about>Keep a course on this device to read it without a connection.</p></div>
        <div data-offline-host aria-live="polite"><p class="muted">Checking…</p></div>
      </section>

      <section class="acct-row" aria-labelledby="exp-h">
        <div><h2 id="exp-h">Back up and restore</h2><p class="muted">An export is one file with everything the Academy stores about your learning. Importing one adds to what's here and never replaces it.</p></div>
        <div>
          <p class="small">Saved now: <span data-counts></span></p>
          <div class="actions">
            <button class="btn btn-outline" type="button" data-export>${icon.download} Export my data</button>
            <label class="btn btn-ghost file-btn">Import a file<input type="file" accept="application/json,.json" data-import class="sr-only" /></label>
          </div>
          <div data-import-host></div>
        </div>
      </section>

      ${
        unconfirmed
          ? ""
          : `<section class="acct-row" aria-labelledby="del-h">
        <div><h2 id="del-h">${user ? "Delete your account" : "Delete your data"}</h2><p class="muted">${user ? "Removes your learning data from the Academy's servers and this device, and your Academy sign-in. Your Google account isn't affected." : "Removes your progress, notes and certificates from this browser."} This can't be undone.</p></div>
        <details class="acct-delete">
          <summary class="btn btn-danger">${user ? "Delete account and data" : "Delete data from this browser"}</summary>
          <form data-delete>
            <p class="small">${user ? "Google will ask you to confirm it's you. Other devices you're signed in on will stop syncing. " : ""}Export first if you might want anything back.</p>
            <label class="field"><span>Type DELETE to confirm</span><input name="confirm" autocomplete="off" autocapitalize="characters" spellcheck="false" /></label>
            <div class="actions"><button class="btn btn-danger" type="submit">Delete permanently</button></div>
            <p class="small" role="alert" data-delete-status></p>
          </form>
        </details>
      </section>`
      }

      <section class="acct-row" aria-labelledby="priv-h">
        <div><h2 id="priv-h">Privacy</h2></div>
        <div class="acct-privacy">
          <p>The Academy has no analytics and no advertising trackers.</p>
          <p>With an account, your learning data is stored in Google Cloud Firestore under your account ID, readable only by you. We receive your Google name, email and photo to show them here, and never see your password. As a guest, nothing is uploaded.</p>
          <p>Python and SQL exercises download the Pyodide and sql.js engines from the jsDelivr CDN. Your code runs in your browser and isn't sent anywhere.</p>
        </div>
      </section>
    </div>`;
    drawSync();
    drawCounts();
    drawSignIn();
    drawImport();
    drawOffline();
    wire(user);
  };

  function wire(user) {
    $("[data-sync-host]", main).addEventListener("click", async (e) => {
      const button = e.target.closest("[data-sync]");
      if (!button || button.getAttribute("aria-disabled") === "true") return;
      await account.syncNow();
      syncToast();
    });
    $("[data-signout]", main)?.addEventListener("click", async (e) => {
      const button = e.currentTarget;
      button.disabled = true;
      button.textContent = "Signing out…";
      await signOutWithToast();
      if (left) return;
      button.disabled = false;
      button.textContent = "Sign out";
    });
    $("[data-name]", main).addEventListener("submit", (e) => {
      e.preventDefault();
      store.setDisplayName(e.target.name.value);
      if (user) $(".acct-name", main).textContent = store.get().profile.displayName || user.displayName || "Google account";
      toast("Name saved");
    });
    $("[data-export]", main).addEventListener("click", () => {
      download(`devfoundy-academy-${new Date().toISOString().slice(0, 10)}.json`, JSON.stringify(exportPayload(store.get()), null, 2));
      toast("Export downloaded");
    });
    $("[data-import]", main).addEventListener("change", async (e) => {
      const [file] = e.target.files;
      e.target.value = ""; // so the same file can be chosen again
      if (!file) return;
      incoming = null;
      try {
        const { state, exportedAt, dropped } = readBackup(await file.text());
        const preview = previewImport(store.get(), state);
        incoming = { state, exportedAt, dropped, name: state.profile.displayName, preview, file: { ...preview.file, name: file.name } };
        drawImport();
      } catch (err) {
        drawImport(err.code === "bad-import" ? err.message : "That file couldn't be opened. Choose the .json file you got from “Export my data”.");
      }
    });
    $("[data-import-host]", main).addEventListener("click", (e) => {
      const merge = e.target.closest("[data-merge-file]");
      if (!merge && !e.target.closest("[data-cancel-file]")) return;
      if (merge) {
        // Merged again now: something may have synced in since the preview.
        store.replace(previewImport(store.get(), incoming.state).merged);
        toast(!store.isWritable() ? "Merged, but this browser couldn't save it. Free some space and import again." : signedInUser() ? "Merged. Syncing to your account." : "Merged into this browser.");
        const input = $("#acct-name", main);
        if (input && document.activeElement !== input) input.value = store.get().profile.displayName;
        drawCounts();
        drawOffline();
      }
      incoming = null;
      drawImport();
      $("[data-import]", main).focus();
    });
    $("[data-offline-host]", main).addEventListener("click", async (e) => {
      const button = e.target.closest("[data-offline]");
      if (!button) return;
      const id = button.dataset.offline;
      const title = CATALOG_BY_ID.get(id).title;
      try {
        if (button.dataset.on === "true") {
          await offline.removeCourse(id);
          toast(`“${title}” is no longer kept offline.`);
        } else {
          savingId = id;
          drawOffline();
          await offline.saveCourse(id);
          toast(`“${title}” now works offline on this device.`);
        }
      } catch (err) {
        toast(err.message, { timeout: 6000 });
      } finally {
        savingId = "";
        drawOffline();
      }
    });
    $("[data-delete]", main)?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const form = e.target;
      const button = $("[type=submit]", form);
      const status = $("[data-delete-status]", form);
      if (button.disabled) return;
      if (form.confirm.value.trim().toUpperCase() !== "DELETE") {
        status.textContent = "Type the word DELETE in the box first.";
        return form.confirm.focus();
      }
      button.disabled = true;
      button.textContent = "Deleting…";
      status.textContent = "";
      try {
        const bucket = store.key();
        if (user) await account.deleteAccount();
        else store.reset();
        // Profile photos and saved courses live on this device only, so remove them too.
        await Promise.all([clearMedia(bucket), offline.clearOffline()].map((p) => p.catch(() => {})));
        toast(user ? "Your account and data were deleted." : "Your data was deleted from this browser.");
        if (!user) draw();
      } catch (err) {
        console.warn(err);
        if (err?.code === "academy/partial-delete") return toast(err.message, { timeout: 9000 }); // signed out by now, so this form is gone
        const cancelled = /popup-closed|cancelled/.test(err?.code || "");
        const known = ["auth/popup-blocked", "auth/user-mismatch", "academy/offline"].includes(err?.code);
        status.textContent = cancelled ? "Cancelled. Nothing was deleted." : known ? err.message : "That didn't work, and nothing was deleted. Check your connection and try again.";
        button.disabled = false;
        button.textContent = "Delete permanently";
      }
    });
  }

  draw();
  let signInKey = "";
  const offs = [
    account.onChange(() => {
      if (pageKey() !== drawnFor) return draw();
      const s = account.syncStatus();
      const key = [s.auth, s.signingIn, s.slow, s.authError].join("|");
      if (key !== signInKey) drawSignIn();
      signInKey = key;
      drawSync();
    }),
    account.onSync(drawSync),
    store.onPersist(debounce(drawCounts, 400)),
    offline.onOfflineChange(() => savingId || drawOffline()),
  ];
  const ticker = setInterval(drawSync, 30_000); // "Synced 3 min ago" moves on
  return () => {
    left = true;
    clearInterval(ticker);
    offs.forEach((off) => off());
    account.clearAuthError();
  };
}
