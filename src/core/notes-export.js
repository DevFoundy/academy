/* Listing, searching and exporting a learner's notes. Pure: no DOM. */

import { dayKey } from "./activity.js";

/** One entry per lesson note or reflection, newest first. Notes for courses that no longer exist are kept. */
export function listNotes(state, catalogById) {
  return Object.entries(state.notes)
    .filter(([, n]) => n?.text?.trim())
    .map(([key, n]) => {
      const [course, raw = ""] = key.split("/");
      const lesson = raw.replace(/:reflection$/, "");
      const entry = catalogById.get(course);
      const found = entry?.modules.flatMap((m) => m.lessons).find((l) => l.id === lesson);
      return { key, course, lesson, reflection: raw.endsWith(":reflection"), courseTitle: entry?.title || course, lessonTitle: found?.title || lesson, exists: !!found, text: n.text, updatedAt: n.updatedAt || 0 };
    })
    .sort((a, b) => b.updatedAt - a.updatedAt);
}

/** Every word must appear somewhere in the note or its lesson and course titles. */
export function filterNotes(notes, { q = "", course = "" } = {}) {
  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  return notes.filter((n) => {
    if (course && n.course !== course) return false;
    const text = `${n.text}\n${n.lessonTitle}\n${n.courseTitle}`.toLowerCase();
    return words.every((w) => text.includes(w));
  });
}

/** Notes as one Markdown document, grouped by course. Note text is copied exactly as written. */
export function notesMarkdown(notes, now = Date.now()) {
  const groups = new Map();
  for (const n of notes) groups.set(n.courseTitle, [...(groups.get(n.courseTitle) || []), n]);
  const body = [...groups]
    .map(([title, list]) => `## ${title}\n\n${list.map((n) => `### ${n.lessonTitle}${n.reflection ? " (reflection)" : ""}\n\n${n.updatedAt ? `Last edited ${dayKey(n.updatedAt)}\n\n` : ""}${n.text.trim()}\n`).join("\n")}`)
    .join("\n");
  return `# My DevFoundy Academy notes\n\nExported ${dayKey(now)}\n\n${body}`;
}
