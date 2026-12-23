/*
 * The founder's note on Professional Development: its words, and where it applies.
 * Pure (no DOM), so the static course pages are built from the same source.
 * "Professional" means the school, never the word: "TypeScript for Professional
 * Development" is a programming course.
 */
import { icon } from "../core/dom.js";

export const NOTICE_SCHOOL = "professional";
export const ABOUT_ANCHOR = "professional-development";

export const FOUNDER_NOTE = {
  title: "A note from the founder",
  paragraphs: [
    "DevFoundy Academy is an independent educational initiative created by a student developer who is actively learning and improving their skills in software engineering and technology.",
    "I am not currently a professional software engineer or an accredited career advisor. The Professional Development courses are designed to share researched concepts, practical learning experiences and general guidance.",
    "Although considerable effort is made to ensure accuracy, this content should not be treated as a substitute for professional qualifications, industry experience or individual career advice.",
    "DevFoundy Academy is continuously evolving, and feedback and corrections are always welcome.",
    "Thank you for learning with us.",
  ],
  signature: "— Kenta, Founder of DevFoundy",
};

/**
 * Does the page at this route belong to Professional Development?
 * True for the category in the catalogue, its course pages (planned ones too)
 * and every lesson, assessment and capstone of its published courses.
 */
export function needsFounderNote({ pattern, params = {}, query = {} }, byId) {
  if (pattern === "/courses") return query.school === NOTICE_SCHOOL;
  if (pattern === "/course/:id") return byId.get(params.id)?.school === NOTICE_SCHOOL;
  if (pattern?.startsWith("/learn/:course")) {
    const course = byId.get(params.course);
    return course?.school === NOTICE_SCHOOL && course.status === "published";
  }
  return false;
}

/** The permanent, smaller notice on a course's pages. Empty for every other school. `up` is the path to the site root. */
export function professionalNotice(school, { up = "" } = {}) {
  if (school !== NOTICE_SCHOOL) return "";
  return `<div class="notice pro-notice" role="note">${icon.info}<p><strong>General guidance, not professional advice.</strong> DevFoundy Academy is an independent project by a student developer, not a professional software engineer or accredited career advisor. This course doesn't replace professional qualifications, industry experience or individual career advice. <a href="${up}#/about#${ABOUT_ANCHOR}">About these courses</a></p></div>`;
}
