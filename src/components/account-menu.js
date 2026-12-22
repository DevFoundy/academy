/*
 * Header account menu (disclosure pattern): a button that opens a short list of
 * account actions. Keyboard: ArrowDown opens, ArrowUp/Down move, Home/End jump,
 * Escape closes and returns focus, Tab leaves and closes.
 */
import { $, $$, esc, toast } from "../core/dom.js";
import * as account from "../services/account.js";

const SYNC_LABEL = { saving: "Saving…", loading: "Loading your progress…", offline: "Offline · saved on this device", error: "Sync failed", synced: "All changes synced" };

export function accountMenuHTML({ user, name, avatar, sync }) {
  const label = SYNC_LABEL[sync] || "";
  const tone = sync === "error" ? "is-error" : sync === "offline" ? "is-offline" : sync === "synced" ? "is-ok" : "is-busy";
  return `<div class="account-menu" data-account-menu>
    <button class="account-chip" type="button" aria-haspopup="menu" aria-expanded="false" aria-controls="account-menu-list" data-account-trigger>
      ${avatar}<span class="account-chip-name">${esc(name || "Account")}</span>
      <i class="sync-dot ${tone}" aria-hidden="true"></i><span class="sr-only">${esc(label)}</span>
    </button>
    <div class="account-menu-panel" id="account-menu-list" role="menu" aria-label="Account" hidden>
      <div class="account-menu-id">
        <strong>${esc(name || "Your account")}</strong>
        ${user?.email ? `<span class="muted small">${esc(user.email)}</span>` : ""}
        ${label ? `<span class="sync-line"><i class="sync-dot ${tone}" aria-hidden="true"></i>${esc(label)}</span>` : ""}
      </div>
      <a role="menuitem" href="#/profile">Profile</a>
      <a role="menuitem" href="#/dashboard">My learning</a>
      <a role="menuitem" href="#/account">Account &amp; data</a>
      <button role="menuitem" type="button" data-menu-sync>Sync now</button>
      <button role="menuitem" type="button" data-menu-signout ${account.isSigningOut() ? "disabled" : ""}>${account.isSigningOut() ? "Signing out…" : "Sign out"}</button>
    </div>
  </div>`;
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
    panel.hidden = true;
    trigger.setAttribute("aria-expanded", "false");
    document.removeEventListener("pointerdown", outside, true);
    if (focusTrigger) trigger.focus();
  }
  function open(focusFirst = false) {
    panel.hidden = false;
    trigger.setAttribute("aria-expanded", "true");
    document.addEventListener("pointerdown", outside, true);
    if (focusFirst) items()[0]?.focus();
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
    else if (e.key === "ArrowUp") { e.preventDefault(); list[(i - 1 + list.length) % list.length].focus(); }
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
      const r = await account.syncNow();
      toast(r.sync === "synced" ? "Synced" : r.sync === "offline" ? "You're offline. Changes are saved here and will sync when you reconnect." : "Sync failed. Try again in a moment.");
    } else if (b.hasAttribute("data-menu-signout")) {
      b.disabled = true; // the upload before signing out can be slow
      b.textContent = "Signing out…";
      try {
        const { unsynced } = await account.signOut();
        toast(unsynced ? "Signed out. Some changes couldn't upload yet; they're kept on this device and will sync next time you sign in." : "Signed out.", { timeout: unsynced ? 7000 : 3600 });
      } catch {
        toast("Couldn't sign out. Please try again.");
      }
    }
  });
}
