/*
 * Student profile + mascot preferences: allowed values and normalisation.
 * Pure module (no DOM). Everything here lives INSIDE the existing synced
 * `profile` and `prefs` maps of the learner state, because the Firestore rules
 * only allow a fixed set of top-level state keys.
 *
 * Uploaded photos are never part of this data: they stay on the device
 * (see services/profile-media.js). `avatar: "photo"` only records the choice.
 */
import { SCHOOLS } from "../data/schools.js";

export const BIO_MAX = 240;
export const NAME_MAX = 80;
export const MAX_SUBJECTS = 6;

/** Accent colours: fixed palette (values end up in style attributes, so never free text). */
export const ACCENTS = [
  { id: "orange", label: "DevFoundy orange", hex: "#fb633e", ink: "#212023" },
  { id: "ink", label: "Ink", hex: "#302c32", ink: "#fffdf6" },
  { id: "blue", label: "Studio blue", hex: "#3339a9", ink: "#fffdf6" },
  { id: "green", label: "Forest", hex: "#1d6b45", ink: "#fffdf6" },
  { id: "plum", label: "Plum", hex: "#7a3aa0", ink: "#fffdf6" },
  { id: "gold", label: "Gold", hex: "#f2c36b", ink: "#212023" },
];
export const ACCENT_BY_ID = Object.fromEntries(ACCENTS.map((a) => [a.id, a]));

/** Mascot outfits. Ids match COSTUMES in src/mascot/model.js. */
export const OUTFITS = [
  { id: "core", label: "Classic DevFoundy" },
  { id: "coder", label: "Coding companion" },
  { id: "student", label: "Student" },
  { id: "scientist", label: "Scientist" },
  { id: "musician", label: "Musician" },
  { id: "creator", label: "Creative designer" },
];
export const OUTFIT_IDS = OUTFITS.map((o) => o.id);

/** Expressions a learner can pick as their favourite (ids match EXPRESSIONS in the rig). */
export const FAVOURITE_EXPRESSIONS = [
  { id: "happy", label: "Happy" },
  { id: "delighted", label: "Delighted" },
  { id: "proud", label: "Proud" },
  { id: "thoughtful", label: "Thoughtful" },
  { id: "focused", label: "Focused" },
  { id: "wink", label: "Wink" },
  { id: "surprised", label: "Surprised" },
  { id: "sleepy", label: "Sleepy" },
];
const EXPRESSION_IDS = FAVOURITE_EXPRESSIONS.map((e) => e.id);

/** Profile banners. "photo" = an uploaded image kept on this device. */
export const BANNERS = [
  { id: "spokes", label: "Spokes" },
  { id: "grid", label: "Blueprint grid" },
  { id: "dusk", label: "Dusk" },
  { id: "paper", label: "Paper" },
  { id: "band", label: "Studio band" },
];
const BANNER_IDS = BANNERS.map((b) => b.id);

/**
 * Mascot display modes (synced preference):
 *   full  – animated companion (static anyway when the OS asks for reduced motion)
 *   still – companion shown, no animation
 *   off   – companion hidden everywhere
 */
export const MASCOT_MODES = ["full", "still", "off"];

const str = (v, max) => String(v ?? "").replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, max);
const pick = (v, allowed, fallback) => (allowed.includes(v) ? v : fallback);
const num = (v) => (Number.isFinite(v) ? v : 0);

/** avatar: "" (automatic: Google photo when signed in, else initial) | "initial" | "google" | "photo" | "mascot:<outfit>" */
export function normalizeAvatar(v) {
  if (v === "initial" || v === "google" || v === "photo") return v;
  if (typeof v === "string" && v.startsWith("mascot:") && OUTFIT_IDS.includes(v.slice(7))) return v;
  return "";
}
/** banner: "" (default) | "photo" | "<preset id>" */
export const normalizeBanner = (v) => (v === "photo" || BANNER_IDS.includes(v) ? v : "");

export function emptyProfile() {
  return { displayName: "", bio: "", accent: "orange", avatar: "", banner: "", subjects: [], outfit: "core", expression: "happy", updatedAt: 0 };
}

export function normalizeProfile(input) {
  const p = input && typeof input === "object" && !Array.isArray(input) ? input : {};
  const schools = SCHOOLS.map((s) => s.id);
  const subjects = Array.isArray(p.subjects) ? [...new Set(p.subjects.filter((s) => schools.includes(s)))].slice(0, MAX_SUBJECTS) : [];
  return {
    displayName: str(p.displayName, NAME_MAX),
    bio: String(p.bio ?? "").replace(/[\u0000-\u0009\u000b-\u001f\u007f]/g, " ").trim().slice(0, BIO_MAX),
    accent: pick(p.accent, Object.keys(ACCENT_BY_ID), "orange"),
    avatar: normalizeAvatar(p.avatar),
    banner: normalizeBanner(p.banner),
    subjects,
    outfit: pick(p.outfit, OUTFIT_IDS, "core"),
    expression: pick(p.expression, EXPRESSION_IDS, "happy"),
    updatedAt: num(p.updatedAt),
  };
}

export function normalizePrefs(input) {
  const p = input && typeof input === "object" && !Array.isArray(input) ? input : {};
  return {
    theme: p.theme === "dark" || p.theme === "light" ? p.theme : "",
    mascot: pick(p.mascot, MASCOT_MODES, "full"),
    updatedAt: num(p.updatedAt),
  };
}
