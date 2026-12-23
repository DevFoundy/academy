// Usage: node strict-gate.mjs <repo> <course-id> [...]
// Validates a draft course as if it were published (350-word lessons, 6+ lessons, 4+ question types)
// and lints answer cues: correct-option length rank distribution, "always pick length rank k" vs passMark,
// letter/position references in feedback, and option count.
import path from "node:path"; import { pathToFileURL } from "node:url";
const [repo, ...ids] = process.argv.slice(2);
const { validateCourse, courseStats, countWords } = await import(pathToFileURL(path.join(repo, "src/core/schema.js")).href);
const { ROSTER } = await import(pathToFileURL(path.join(repo, "content/roster.js")).href);
const { DRAFTS } = await import(pathToFileURL(path.join(repo, "content/drafts.js")).href);
let bad = false;
for (const id of ids) {
  const c = (await import(pathToFileURL(path.join(repo, "content/courses", id + ".js")).href + "?t=" + Date.now())).default;
  const known = new Set([...ROSTER, ...DRAFTS.map((d) => d.id), id]);
  const { errors, warnings } = validateCourse({ ...c, status: "published" }, { knownCourseIds: known });
  const s = courseStats(c);
  const lessons = c.modules.flatMap((m) => m.lessons);
  const words = lessons.map((l) => countWords(l.body));
  console.log(`\n== ${id} [file status: ${c.status}] ${s.modules} modules, ${s.lessons} lessons, ${s.words} words (min ${Math.min(...words)}, max ${Math.max(...words)}), ${s.questions} questions, ${s.exercises} exercises, ~${s.hours} h`);
  errors.forEach((e) => console.log("  ERROR", e)); warnings.forEach((w) => console.log("  warn ", w));
  if (errors.length) bad = true;
  if (s.hours >= 40 || s.hours < 10) { console.log("  ERROR hours out of band (10–40):", s.hours); bad = true; }
  // answer-cue lint
  const rankOf = (opts, k) => { const len = opts.map((o) => o.length); const sorted = [...len].sort((a, b) => b - a); return sorted.indexOf(len[k]); };
  const isChoice = (q) => q.type === "single" || q.type === "scenario";
  const all = [];
  const sets = [];
  lessons.forEach((l) => sets.push({ name: `check:${l.id}`, qs: l.check, passMark: 0.7 }));
  c.modules.forEach((m) => sets.push({ name: `module:${m.id}`, qs: m.assessment.questions, passMark: m.assessment.passMark || 0.7, scoredSet: true }));
  sets.push({ name: "final", qs: c.final.questions, passMark: c.final.passMark || 0.7, scoredSet: true });
  for (const set of sets) for (const q of set.qs) {
    const txt = [q.explain, ...(q.feedback || [])].join(" ");
    if (/\b(option|answer|choice)\s+[A-D]\b|\b(first|second|third|fourth|last) (option|answer|choice)\b|\ball of the above\b|\bnone of the above\b/i.test(txt + " " + (q.options || []).join(" "))) { console.log(`  ERROR letter/position reference in ${set.name}: ${q.prompt.slice(0, 60)}`); bad = true; }
    if (isChoice(q)) { all.push(rankOf(q.options, q.answer)); if (q.options.length < 3) console.log(`  warn  only ${q.options.length} options in ${set.name}`); }
  }
  const n = all.length; const dist = [0, 1, 2, 3].map((k) => all.filter((r) => r === k).length);
  console.log(`  correct-option length rank (0 = longest): ${dist.map((d, k) => `r${k}=${d} (${Math.round((100 * d) / n)}%)`).join(", ")} of ${n}`);
  // Same rule as tests/learning-science.test.mjs: every length rank holds 10–40% of keys.
  dist.forEach((d, k) => { const share = d / n; if (share < 0.1 || share > 0.4) { console.log(`  ERROR length rank ${k} holds ${Math.round(100 * share)}% of keys (allowed 10–40%)`); bad = true; } });
  for (const set of sets.filter((x) => x.scoredSet)) {
    const scored = set.qs.filter((q) => q.type !== "short").length;
    for (let k = 0; k < 4; k++) {
      const hits = set.qs.filter((q) => isChoice(q) && rankOf(q.options, q.answer) === k).length;
      if (hits / scored >= set.passMark) { console.log(`  ERROR ${set.name}: always picking length rank ${k} would pass`); bad = true; }
    }
    if (set.name !== "final" && set.qs.length < 4) { console.log(`  ERROR ${set.name} has <4 questions`); bad = true; }
  }
  const types = new Set([...c.modules.flatMap((m) => m.assessment.questions.map((q) => q.type)), ...c.final.questions.map((q) => q.type)]);
  console.log(`  assessment question types: ${[...types].join(", ")}`);
  const noMistakes = lessons.filter((l) => !/##\s*Common mistakes/i.test(l.body)).map((l) => l.id);
  if (noMistakes.length) console.log("  warn  lessons without a '## Common mistakes' section:", noMistakes.join(", "));
}
console.log(bad ? "\nSTRICT GATE: FAIL" : "\nSTRICT GATE: PASS");
process.exit(bad ? 1 : 0);
