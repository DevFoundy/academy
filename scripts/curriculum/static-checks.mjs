/*
 * Curriculum checks that need no code execution. Pure functions over loaded
 * course objects, so tests can feed them broken fixtures.
 *
 * Every check returns [{ level: "error" | "warn", course, where, code, message }].
 */
import { createHash } from "node:crypto";

const MC = new Set(["single", "scenario", "multi"]);
const norm = (s) => String(s ?? "").toLowerCase().replace(/[`*_]/g, "").replace(/\s+/g, " ").trim();
/** For answers and options, where case and punctuation can be the whole point ("ADA" vs "Ada"). */
const exact = (s) => String(s ?? "").replace(/\s+/g, " ").trim();
const finding = (level, course, where, code, message) => ({ level, course, where, code, message });

/** Every question in a course with a stable location label. */
export function questionsOf(course) {
  const out = [];
  for (const m of course.modules || []) {
    for (const l of m.lessons || []) (l.check || []).forEach((q, i) => out.push({ q, where: `${l.id}:check:${i}`, lesson: l.id }));
    (m.assessment?.questions || []).forEach((q, i) => out.push({ q, where: `${m.id}:assessment:${i}` }));
  }
  (course.final?.questions || []).forEach((q, i) => out.push({ q, where: `final:${i}` }));
  return out;
}

export const lessonsOf = (course) => (course.modules || []).flatMap((m) => (m.lessons || []).map((l) => ({ m, l })));

/**
 * Split a body into prose and fenced code the way src/core/markdown.js does: a
 * block opens on ``` or ~~~ and closes only on its own marker, so ~~~ can wrap
 * text that contains ```. Blocks are numbered from 0 across all languages.
 */
export function splitBody(body) {
  const fences = [];
  const prose = [];
  let open = null;
  for (const line of String(body || "").split("\n")) {
    if (open) {
      if (line.trimEnd() === open.marker) {
        fences.push({ index: fences.length, lang: open.lang === "js" ? "javascript" : open.lang || "text", code: open.lines.length ? open.lines.join("\n") + "\n" : "" });
        open = null;
      } else open.lines.push(line);
      continue;
    }
    const m = /^(```|~~~)\s*([\w+-]*)\s*$/.exec(line);
    if (m) open = { marker: m[1], lang: m[2], lines: [] };
    else prose.push(line);
  }
  return { fences, prose: prose.join("\n"), unclosed: !!open };
}
export const fencesOf = (body) => splitBody(body).fences;

/** Hash of everything a learner sees. A review is only valid for the exact content it covered. */
export function contentHash(course) {
  return createHash("sha256").update(JSON.stringify(course)).digest("hex").slice(0, 16);
}

/* -------------------------------------------------------------- identifiers */

export function checkIdentifiers(courses) {
  const out = [];
  const courseIds = new Map();
  const codes = new Map();
  for (const c of courses) {
    if (courseIds.has(c.id)) out.push(finding("error", c.id, "course", "duplicate-course-id", "course id is used twice"));
    courseIds.set(c.id, c);
    if (c.code) {
      if (codes.has(c.code)) out.push(finding("error", c.id, "course", "duplicate-catalogue-code", `${c.code} is also used by ${codes.get(c.code)}`));
      codes.set(c.code, c.id);
    }
    // Progress is stored per lesson id, per assessment (module) id and per milestone id.
    for (const [kind, ids] of [
      ["module", (c.modules || []).map((m) => m.id)],
      ["lesson", lessonsOf(c).map(({ l }) => l.id)],
      ["milestone", (c.project?.milestones || []).map((m) => m.id)],
    ]) {
      const seen = new Set();
      for (const id of ids) {
        if (seen.has(id)) out.push(finding("error", c.id, id, `duplicate-${kind}-id`, `${kind} id "${id}" is used twice`));
        seen.add(id);
      }
    }
    if ((c.modules || []).some((m) => m.id === "final")) out.push(finding("error", c.id, "final", "reserved-module-id", 'a module may not be called "final": it would share the final assessment\'s record'));
  }
  return out;
}

/** Ids that already exist for learners must never disappear: saved progress points at them. */
export function idSnapshot(courses) {
  return Object.fromEntries(
    [...courses].sort((a, b) => (a.id < b.id ? -1 : 1)).map((c) => [
      c.id,
      { modules: (c.modules || []).map((m) => m.id), lessons: lessonsOf(c).map(({ l }) => l.id), milestones: (c.project?.milestones || []).map((m) => m.id) },
    ])
  );
}

export function checkSnapshot(courses, snapshot) {
  const out = [];
  const now = idSnapshot(courses);
  for (const [id, before] of Object.entries(snapshot)) {
    if (!now[id]) {
      out.push(finding("error", id, "course", "published-id-removed", "a published course id has disappeared; learners' progress and certificates point at it"));
      continue;
    }
    for (const kind of ["modules", "lessons", "milestones"]) {
      for (const x of before[kind]) if (!now[id][kind].includes(x)) out.push(finding("error", id, x, "published-id-removed", `published ${kind.slice(0, -1)} id "${x}" has disappeared`));
    }
  }
  for (const id of Object.keys(now)) if (!snapshot[id]) out.push(finding("error", id, "course", "id-not-in-snapshot", "new course is missing from the id snapshot; run with --write-ids"));
  return out;
}

/* --------------------------------------------------------------- references */

export function checkReferences(courses, { knownIds }) {
  const out = [];
  const byId = new Map(courses.map((c) => [c.id, c]));
  for (const c of courses) {
    const text = JSON.stringify(c);
    for (const m of text.matchAll(/#\/(course|learn)\/([a-z0-9-]+)(?:\/([a-z0-9-]+))?(?:\/([a-z0-9-]+))?/g)) {
      const [, , id, a, b] = m;
      if (!knownIds.has(id)) {
        out.push(finding("error", c.id, m[0], "broken-course-link", `links to unknown course "${id}"`));
        continue;
      }
      const target = byId.get(id);
      if (!target || !a) continue;
      const ids = new Set([...target.modules.map((x) => x.id), ...lessonsOf(target).map(({ l }) => l.id), "final"]);
      const last = ["lesson", "assessment"].includes(a) ? b : a;
      if (last && !ids.has(last) && !["project", "certificate"].includes(last)) out.push(finding("error", c.id, m[0], "broken-lesson-link", `no lesson or module "${last}" in ${id}`));
    }
    for (const id of c.prerequisites?.courses || []) {
      if (!knownIds.has(id)) out.push(finding("error", c.id, "prerequisites", "unknown-prerequisite", `prerequisite "${id}" does not exist`));
      if (id === c.id) out.push(finding("error", c.id, "prerequisites", "self-prerequisite", "course lists itself as a prerequisite"));
      const RANK = { beginner: 0, intermediate: 1, advanced: 2 };
      const p = byId.get(id);
      if (p && RANK[p.level] > RANK[c.level]) out.push(finding("warn", c.id, "prerequisites", "prerequisite-harder", `${c.level} course requires the ${p.level} course "${id}"`));
    }
    const prose = lessonsOf(c).map(({ l }) => splitBody(l.body).prose).join("\n");
    for (const m of prose.matchAll(/\]\((?!https:\/\/|#\/|mailto:)([^)\s]{1,80})\)/g)) if (/^(http:|\/|\.\.?\/|www\.)/.test(m[1])) out.push(finding("error", c.id, m[1], "bad-link", "links must be https:// or in-app #/ routes"));
  }
  return out.concat(prerequisiteCycles(courses));
}

export function prerequisiteCycles(courses) {
  const byId = new Map(courses.map((c) => [c.id, c]));
  const state = new Map();
  const out = [];
  const visit = (id, trail) => {
    if (state.get(id) === 2) return;
    if (state.get(id) === 1) {
      out.push(finding("error", id, "prerequisites", "prerequisite-cycle", [...trail.slice(trail.indexOf(id)), id].join(" → ")));
      return;
    }
    state.set(id, 1);
    for (const p of byId.get(id)?.prerequisites?.courses || []) if (byId.has(p)) visit(p, [...trail, id]);
    state.set(id, 2);
  };
  for (const c of courses) visit(c.id, []);
  return out;
}

/* -------------------------------------------------------------- assessments */

const isIndex = (x, n) => Number.isInteger(x) && x >= 0 && x < n;

export function checkAssessments(course) {
  const out = [];
  const err = (where, code, message) => out.push(finding("error", course.id, where, code, message));
  const warn = (where, code, message) => out.push(finding("warn", course.id, where, code, message));
  const prompts = new Map();
  for (const { q, where, lesson } of questionsOf(course)) {
    if (MC.has(q.type)) {
      const opts = q.options || [];
      const seen = new Set();
      opts.forEach((o) => {
        if (seen.has(exact(o))) err(where, "duplicate-option", `option appears twice: "${o}"`);
        seen.add(exact(o));
        // Options are shuffled for each learner, so a position or "all of the above" means nothing.
        if (/^(all|none|both|neither) of (the )?(above|these)\b|^(both|neither) [A-D] (and|or|nor) [A-D]\b/i.test(o)) err(where, "positional-option", `"${o}" breaks when options are shuffled`);
      });
      if (q.type === "multi") {
        const a = q.answers || [];
        if (!a.length || !a.every((x) => isIndex(x, opts.length)) || new Set(a).size !== a.length) err(where, "bad-answer-key", `answers ${JSON.stringify(a)} do not fit ${opts.length} options`);
        else if (a.length === opts.length) err(where, "every-option-correct", "a multi question where every option is correct tests nothing");
      } else if (!isIndex(q.answer, opts.length)) err(where, "bad-answer-key", `answer ${q.answer} does not fit ${opts.length} options`);
      if (q.feedback && q.feedback.length !== opts.length) err(where, "feedback-mismatch", `${q.feedback.length} feedback entries for ${opts.length} options`);
      // Feedback that contradicts the key is the clearest machine-visible sign of a wrong key.
      const right = new Set(q.type === "multi" ? q.answers : [q.answer]);
      (q.feedback || []).forEach((f, i) => {
        if (right.has(i) && /^(incorrect|wrong|not quite|no[,.:])/i.test(f)) err(where, "feedback-contradicts-key", `option ${i} is keyed correct but its feedback says "${f.slice(0, 60)}"`);
        if (!right.has(i) && /^(correct|right|yes)[,.!:]/i.test(f)) err(where, "feedback-contradicts-key", `option ${i} is keyed wrong but its feedback says "${f.slice(0, 60)}"`);
      });
      if (/\b(option|answer|choice) [A-E]\b(?! ?\/)/.test(`${q.explain} ${(q.feedback || []).join(" ")}`) && !/\boption [A-E]\b/i.test(`${q.prompt} ${q.scenario || ""} ${opts.join(" ")}`)) warn(where, "positional-explanation", "explanation refers to an option by letter, but options are shuffled");
    }
    if ((q.type === "fill" || q.type === "code") && !(q.accept || []).some((a) => exact(a))) err(where, "no-accepted-answer", "no accepted answer");
    if (q.type === "fill" && !/____|\?/.test(q.prompt)) err(where, "no-blank", "fill question has neither a ____ blank nor a question");
    if (q.type === "code" && String(q.code).split("____").length !== 2) err(where, "no-blank", "code question needs exactly one ____ blank");
    if (q.type === "debug") {
      const lines = String(q.code).split("\n");
      const line = lines[q.answerLine - 1];
      if (line === undefined || !line.trim()) err(where, "bad-answer-line", `line ${q.answerLine} is empty or missing`);
      else if (q.fix !== undefined && line.trim() === String(q.fix).trim()) err(where, "fix-changes-nothing", "the fix is identical to the faulty line");
    }
    if (q.type === "order" && new Set((q.items || []).map(exact)).size !== (q.items || []).length) err(where, "duplicate-order-item", "two items are identical, so a right order can be marked wrong");
    const key = `${norm(q.scenario)}|${norm(q.prompt)}|${norm(q.code)}|${(q.options || q.items || []).map(norm).sort().join("|")}`;
    if (prompts.has(key)) err(where, "duplicate-question", `same question as ${prompts.get(key)}`);
    prompts.set(key, where);
    void lesson;
  }
  // Review cards are keyed by course/lesson/hash(prompt), so prompts must be unique inside a lesson.
  for (const { l } of lessonsOf(course)) {
    const p = (l.check || []).map((q) => q.prompt);
    if (new Set(p).size !== p.length) err(`${l.id}:check`, "duplicate-check-prompt", "two checks in this lesson share a prompt, so their review cards collide");
    const ex = l.exercise;
    if (!ex) continue;
    if (ex.type === "classify") for (const it of ex.items) if (!ex.categories.includes(it.category)) err(l.id, "unknown-category", `"${it.text}" has category "${it.category}", which is not offered`);
    if (ex.type === "classify") for (const cat of ex.categories) if (!ex.items.some((it) => it.category === cat)) warn(l.id, "empty-category", `no item belongs in "${cat}"`);
    if (ex.type === "match") if (new Set(ex.pairs.map((p) => exact(p[0]))).size !== ex.pairs.length) err(l.id, "ambiguous-match", "two pairs share the same left side"); // equal right sides are fine: the app grades by text
    if (ex.type === "order" && new Set(ex.items.map(exact)).size !== ex.items.length) err(l.id, "duplicate-order-item", "two items are identical");
  }
  // "Pick three" every time is a pattern learners soon use instead of reading the options.
  const multi = questionsOf(course).filter(({ q }) => q.type === "multi");
  const sizes = new Set(multi.map(({ q }) => q.answers.length));
  if (multi.length >= 8 && sizes.size === 1) err("course", "same-number-right", `all ${multi.length} select-all questions have ${[...sizes][0]} right answers`);
  return out;
}

/* --------------------------------------------------------------- duplicates */

function shingles(text, n = 6) {
  const w = norm(text).replace(/[^a-z0-9 ]/g, " ").split(/\s+/).filter(Boolean);
  const s = new Set();
  for (let i = 0; i + n <= w.length; i++) s.add(w.slice(i, i + n).join(" "));
  return s;
}

/**
 * Lessons that repeat each other: share of the shorter lesson's 6-word runs that
 * also appear in the other. An inverted index keeps this fast for 1,400+ lessons.
 */
export function similarLessons(courses, limit = 0.2) {
  const docs = courses.flatMap((c) => lessonsOf(c).map(({ l }) => ({ id: `${c.id}/${l.id}`, s: shingles(splitBody(l.body).prose) })));
  const index = new Map();
  docs.forEach((d, i) => d.s.forEach((x) => (index.has(x) ? index.get(x).push(i) : index.set(x, [i]))));
  const shared = new Map();
  for (const ids of index.values()) {
    if (ids.length < 2 || ids.length > 40) continue; // a phrase in 40+ lessons is boilerplate, not duplication
    for (let a = 0; a < ids.length; a++) for (let b = a + 1; b < ids.length; b++) {
      const k = ids[a] * docs.length + ids[b];
      shared.set(k, (shared.get(k) || 0) + 1);
    }
  }
  const out = [];
  for (const [k, n] of shared) {
    const a = docs[Math.floor(k / docs.length)];
    const b = docs[k % docs.length];
    const ratio = n / Math.max(1, Math.min(a.s.size, b.s.size));
    if (ratio >= limit) out.push({ a: a.id, b: b.id, ratio: Math.round(ratio * 1000) / 1000 });
  }
  return out.sort((x, y) => y.ratio - x.ratio);
}

export function checkDuplicates(courses, limit) {
  const out = similarLessons(courses, limit).map((p) => finding("error", p.a.split("/")[0], p.a.split("/")[1], "duplicate-lesson", `${Math.round(p.ratio * 100)}% of its text repeats ${p.b}`));
  const titles = new Map();
  for (const c of courses) {
    const t = norm(c.title);
    if (titles.has(t)) out.push(finding("error", c.id, "course", "duplicate-course-title", `same title as ${titles.get(t)}`));
    titles.set(t, c.id);
  }
  return out;
}

/* --------------------------------------------------------------- formatting */

export function checkFormatting(course) {
  const out = [];
  for (const { l } of lessonsOf(course)) {
    const parts = splitBody(l.body);
    if (parts.unclosed) out.push(finding("error", course.id, l.id, "unclosed-fence", "a code fence is never closed"));
    const prose = parts.prose.replace(/`[^`\n]*`/g, "x");
    if ((prose.match(/^:::/gm) || []).length % 2) out.push(finding("error", course.id, l.id, "unclosed-callout", "a ::: callout is never closed"));
    if (/^# /m.test(prose)) out.push(finding("error", course.id, l.id, "h1-in-body", "the lesson title is the page's h1; start at ##"));
    const heads = [...prose.matchAll(/^(#{2,6}) /gm)].map((m) => m[1].length);
    heads.forEach((h, i) => { if (h > (i ? heads[i - 1] : 1) + 1) out.push(finding("warn", course.id, l.id, "heading-skip", `heading level jumps to h${h}`)); });
    const dup = prose.match(/(?<![\p{L}\p{N}'’-])(the|a|an|to|of|is|and|in|for|with|it|you|on|are|this)\s+\1(?![\p{L}\p{N}'’-])/u);
    if (dup) out.push(finding("error", course.id, l.id, "doubled-word", `"${dup[0]}"`));
    if (/\b(TODO|TBD|FIXME|lorem ipsum|as an AI (language )?model)\b/i.test(prose.replace(/\bTODO (comment|list|app|note)s?\b/gi, ""))) out.push(finding("warn", course.id, l.id, "placeholder-text", "possible placeholder text"));
    // A table whose rows have different cell counts renders with shifted columns.
    let cols = 0;
    for (const line of prose.split("\n")) {
      if (/^\s*\|.*\|\s*$/.test(line)) {
        const n = line.replace(/\\\|/g, "").trim().slice(1, -1).split("|").length;
        if (cols && n !== cols) out.push(finding("error", course.id, l.id, "ragged-table", `table row has ${n} cells, header has ${cols}: ${line.trim().slice(0, 60)}`));
        cols ||= n;
      } else cols = 0;
    }
  }
  return out;
}

/* ---------------------------------------------------------------- readiness */

export const PASS_SCORE = 90;
export const CRITERIA = { technicalAccuracy: 25, educationalClarity: 20, practicalExercises: 15, assessmentQuality: 15, curriculumStructure: 10, capstoneQuality: 10, accessibilityPresentation: 5 };

/**
 * May this course be published? A review only counts for the exact content it
 * covered. Critical findings block at any score. The score gate applies to every
 * course not listed as legacy; legacy courses below it are reported, not blocked.
 */
export function checkReadiness(course, review, { legacy }) {
  const out = [];
  const isLegacy = legacy.has(course.id);
  const level = isLegacy ? "warn" : "error";
  if (!review) return [finding(level, course.id, "review", "no-review", "no review record")];
  const names = Object.keys(CRITERIA);
  const total = names.reduce((a, k) => a + (review.scores?.[k] ?? NaN), 0);
  if (!Number.isFinite(total) || names.some((k) => review.scores[k] < 0 || review.scores[k] > CRITERIA[k])) out.push(finding("error", course.id, "review", "bad-score", "scores are missing or outside the rubric's range"));
  else {
    if (total !== review.total) out.push(finding("error", course.id, "review", "bad-total", `criteria add up to ${total}, record says ${review.total}`));
    if (total < PASS_SCORE) out.push(finding(level, course.id, "review", "below-pass-score", `scored ${total}, needs ${PASS_SCORE}`));
  }
  const open = (review.findings || []).filter((f) => f.severity === "critical" && f.status !== "fixed" && f.status !== "rejected");
  if (open.length) out.push(finding("error", course.id, "review", "open-critical", `${open.length} open critical finding(s): ${open.map((f) => f.where).join(", ")}`));
  if (review.contentHash !== contentHash(course)) out.push(finding(level, course.id, "review", "stale-review", "the course has changed since it was reviewed; review the change and update the record"));
  return out;
}
