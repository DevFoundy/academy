/*
 * Header account menu (disclosure pattern): a button that opens a short list of
 * account actions. Keyboard: ArrowDown opens, ArrowUp/Down move, Home/End jump,
 * Escape closes and returns focus, Tab leaves and closes.
 *
 * The header is redrawn as a whole when the account changes, so an open menu
 * and its focus are put back afterwards. Sync news updates the menu in place.
 */
import { $, $$, esc, toast } from "../core/dom.js";
import * as account from "../services/account.js";

const TONE = { ok: "is-ok", busy: "is-busy", offline: "is-offline", error: "is-error" };
let openMenu = null; // { index, outside } while the menu is open: which item has focus (or -1), and its outside-click listener

export function accountMenuHTML({ user, name, avatar }) {
  const sync = account.describeSync();
  const tone = TONE[sync.tone] || "";
  return `<div class="account-menu" data-account-menu>
    <button class="account-chip" type="button" aria-haspopup="menu" aria-expanded="false" aria-controls="account-menu-list" data-account-trigger>
      ${avatar}<span class="account-chip-name">${esc(name || "Account")}</span>
      <i class="sync-dot ${tone}" aria-hidden="true" data-sync-dot></i><span class="sr-only" data-sync-title>${esc(sync.title)}</span>
    </button>
    <div class="account-menu-panel" hidden>
      <div class="account-menu-id">
        <strong>${esc(name || "Your account")}</strong>
        ${user?.email ? `<span class="muted small">${esc(user.email)}</span>` : ""}
        <span class="sync-line"><i class="sync-dot ${tone}" aria-hidden="true" data-sync-dot></i><span data-sync-title>${esc(sync.title)}</span></span>
      </div>
      <div id="account-menu-list" role="menu" aria-label="Account">
        <a role="menuitem" href="#/profile">Profile</a>
        <a role="menuitem" href="#/dashboard">My learning</a>
        <a role="menuitem" href="#/account">Account and data</a>
        <button role="menuitem" type="button" data-menu-sync>${sync.retry ? "Retry sync now" : "Sync now"}</button>
        <button role="menuitem" type="button" data-menu-signout ${account.isSigningOut() ? "disabled" : ""}>${account.isSigningOut() ? "Signing out…" : "Sign out"}</button>
      </div>
    </div>
  </div>`;
}

/** Update the dot and words without touching anything else in the header. */
function showSync() {
  const root = $("[data-account-menu]");
  if (!root) return;
  const sync = account.describeSync();
  $$("[data-sync-dot]", root).forEach((el) => (el.className = `sync-dot ${TONE[sync.tone] || ""}`));
  $$("[data-sync-title]", root).forEach((el) => el.textContent !== sync.title && (el.textContent = sync.title));
  $("[data-menu-sync]", root).textContent = sync.retry ? "Retry sync now" : "Sync now";
}
account.onSync(showSync);

/** The result of pressing Sync, in the same words everywhere. */
export function syncToast() {
  const sync = account.describeSync();
  toast(sync.tone === "ok" ? "Synced" : `${sync.title}. ${sync.detail}`, { timeout: sync.tone === "ok" ? 2400 : 6000 });
}

/** Sign out and say what happened to anything that couldn't be uploaded. */
export async function signOutWithToast() {
  try {
    const { unsynced } = await account.signOut();
    toast(unsynced ? "Signed out. Some changes couldn't upload yet. They're kept on this device and will sync next time you sign in here." : "Signed out. Your progress was removed from this device. Profile photos stay, because they are never uploaded.", { timeout: unsynced ? 8000 : 6000 });
  } catch {
    toast("Couldn't sign out. You're still signed in and nothing was lost. Please try again.");
  }
}

export function wireAccountMenu(host = document) {
  const root = $("[data-account-menu]", host);
  if (!root) return;
  const trigger = $("[data-account-trigger]", root);
  const panel = $(".account-menu-panel", root);
  const items = () => $$('[role="menuitem"]', panel);
  const outside = (e) => {
    if (!root.contains(e.target)) close();
  };
  function close(focusTrigger = false) {
    openMenu = null;
    panel.hidden = true;
    trigger.setAttribute("aria-expanded", "false");
    document.removeEventListener("pointerdown", outside, true);
    if (focusTrigger) trigger.focus();
  }
  function open(focusFirst = false) {
    panel.hidden = false;
    showSync(); // "Synced 3 min ago" may have moved on
    openMenu = { index: -1, outside };
    trigger.setAttribute("aria-expanded", "true");
    document.addEventListener("pointerdown", outside, true);
    if (focusFirst) items()[0]?.focus();
  }
  panel.addEventListener("focusin", (e) => openMenu && (openMenu.index = items().indexOf(e.target)));
  if (openMenu) {
    // Redrawn while open: carry on where the learner was.
    const { index } = openMenu;
    document.removeEventListener("pointerdown", openMenu.outside, true);
    open();
    if (document.activeElement === document.body) (items()[index] || trigger).focus({ preventScroll: true });
  }
  trigger.addEventListener("click", () => (panel.hidden ? open() : close()));
  trigger.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      e.stopPropagation();
      open(true);
    }
  });
  root.addEventListener("keydown", (e) => {
    if (panel.hidden) return;
    const list = items();
    const i = list.indexOf(document.activeElement);
    if (e.key === "Escape") { e.preventDefault(); close(true); }
    else if (e.key === "ArrowDown") { e.preventDefault(); list[(i + 1) % list.length].focus(); }
    else if (e.key === "ArrowUp") { e.preventDefault(); list[i < 1 ? list.length - 1 : i - 1].focus(); }
    else if (e.key === "Home") { e.preventDefault(); list[0].focus(); }
    else if (e.key === "End") { e.preventDefault(); list[list.length - 1].focus(); }
    else if (e.key === "Tab") close();
  });
  panel.addEventListener("click", async (e) => {
    const b = e.target.closest("button");
    if (!b) {
      if (e.target.closest("a")) close();
      return;
    }
    close(true);
    if (b.hasAttribute("data-menu-sync")) {
      await account.syncNow();
      syncToast();
    } else if (b.hasAttribute("data-menu-signout")) {
      b.disabled = true; // the upload before signing out can be slow
      b.textContent = "Signing out…";
      await signOutWithToast();
    }
  });
}
