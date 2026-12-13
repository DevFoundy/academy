/*
 * Profile avatar + banner rendering, shared by the header, dashboard and profile page.
 * Resolution order for the avatar:
 *   photo (if this device has it) → mascot outfit → Google photo → initial.
 * A "photo" choice made on another device falls back gracefully here.
 */
import { esc } from "../core/dom.js";
import { ACCENT_BY_ID } from "../core/profile.js";

export const accentOf = (profile) => ACCENT_BY_ID[profile?.accent] || ACCENT_BY_ID.orange;

/** Inline style that exposes the learner's accent as CSS custom properties. */
export const accentStyle = (profile) => {
  const a = accentOf(profile);
  return `--accent:${a.hex};--accent-ink:${a.ink}`;
};

/** Which avatar actually shows, given what's available on this device. */
export function resolveAvatar(profile, { photoUrl = null, googleUrl = null } = {}) {
  const choice = profile?.avatar || "";
  if (choice === "photo" && photoUrl) return { kind: "photo", src: photoUrl };
  if (choice.startsWith("mascot:")) return { kind: "mascot", outfit: choice.slice(7) };
  if (choice !== "initial" && googleUrl) return { kind: "google", src: googleUrl };
  return { kind: "initial" };
}

export function initialOf(name) {
  return (String(name || "").trim().charAt(0) || "?").toUpperCase();
}

/**
 * @param {object} o
 * @param {object} o.profile  normalised profile
 * @param {string} [o.name]   name to take the initial from
 * @param {string|null} [o.photoUrl] local photo object URL
 * @param {string|null} [o.googleUrl] account photo URL
 * @param {number} [o.size]
 * @param {string} [o.className]
 * @param {string} [o.alt]   empty = decorative (default)
 */
export function avatarHtml({ profile, name = "", photoUrl = null, googleUrl = null, size = 40, className = "avatar", alt = "" }) {
  const a = resolveAvatar(profile, { photoUrl, googleUrl });
  const style = `${accentStyle(profile)};width:${size}px;height:${size}px`;
  const altAttr = `alt="${esc(alt)}"`;
  switch (a.kind) {
    case "photo":
      return `<img class="${className} is-photo" src="${esc(a.src)}" ${altAttr} width="${size}" height="${size}" style="${style}" decoding="async" />`;
    case "google":
      return `<img class="${className} is-photo" src="${esc(a.src)}" ${altAttr} width="${size}" height="${size}" style="${style}" referrerpolicy="no-referrer" decoding="async" />`;
    case "mascot":
      return `<span class="${className} is-mascot" style="${style}"${alt ? ` role="img" aria-label="${esc(alt)}"` : ' aria-hidden="true"'}><img src="assets/mascot/outfit-${esc(a.outfit)}.svg" alt="" width="${size}" height="${size}" decoding="async" /></span>`;
    default:
      // No name to take an initial from: show the classic mascot rather than "?".
      if (!String(name || "").trim()) return avatarHtml({ profile: { ...profile, avatar: "mascot:core" }, size, className, alt });
      return `<span class="${className} is-initial" style="${style};font-size:${Math.round(size * 0.42)}px"${alt ? ` role="img" aria-label="${esc(alt)}"` : ' aria-hidden="true"'}>${esc(initialOf(name))}</span>`;
  }
}

/** Banner background: uploaded photo, preset pattern, or the accent default. */
export function bannerHtml(profile, { photoUrl = null, className = "profile-banner" } = {}) {
  const b = profile?.banner || "";
  if (b === "photo" && photoUrl) return `<div class="${className} is-photo" style="${accentStyle(profile)}"><img src="${esc(photoUrl)}" alt="" decoding="async" /></div>`;
  const preset = b && b !== "photo" ? b : "spokes";
  return `<div class="${className} banner-${esc(preset)}" style="${accentStyle(profile)}" aria-hidden="true"></div>`;
}
