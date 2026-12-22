#!/usr/bin/env node
/*
 * Assessment integrity metrics and lint for every course.
 *
 *   node scripts/assessment-lint.mjs                 # summary table
 *   node scripts/assessment-lint.mjs --json out.json # full per-course report
 *   node scripts/assessment-lint.mjs --course <id>   # one course, item-level detail
 *
 * Pure analysis: never edits content. Used by tests/assessment-cues.test.mjs.
 *
 * Two families of length metric are computed on purpose:
 *  - "audit" metrics are an exact port of the December 2026 audit script (analyze.mjs, not in this repository)
 *    (raw length; ranks de-duplicated; best of longest#1-3 / shortest#1-3; the
 *    test-wise learner scores 0.5 on every non-choice question). The audit's pass
 *    conditions are stated in these terms, so CI must use them too.
 *  - "rank" metrics are the stricter Learning Science test (markdown stripped; ties
 *    split evenly; every length rank 1..5 tried against each assessment's passMark).
 */
import { pathToFileURL } from "node:url";
import { writeFileSync } from "node:fs";
import { loadCourses } from "./validate-content.mjs";

export const CHOICE = new Set(["single", "scenario"]);
export const THRESHOLDS = {
  bestLengthShareMax: 0.45, // audit A-01 / Phase C
  keyIsLongestShareMax: 0.4, // audit A-01
  rankShareMin: 0.1, // Learning Science test, ranks 1..4
  rankShareMax: 0.4,
  multiOneWrongShareMax: 0.4, // audit A-03
  feedbackCoverageMin: 0.98, // audit Phase C
  multiLengthGuessMax: 0.35, // new: "pick the longer options" on multi-selects
  justificationStrategyMax: 0.45, // new (NEW-A-justification-cue): "drop/pick options that give a reason, then take the longest"
  // new (NEW-A-justification-residual): "drop options that give a reason, then guess among the rest", as excess over chance.
  // Course-level standard error is about 0.03, so 0.12 flags clear outliers only. Planned ratchet: 0.08, then 0.05.
  reasonGapExcessMax: 0.12,
  // new (NEW-A-multi-exclusion-cue): share of multi-selects whose wrong options are exactly the longest (or exactly the
  // shortest) ones. Chance is 0.10-0.17 for the usual shapes. Only applied with at least 5 multi-selects.
  multiExclusionMax: 0.3,
  multiExclusionMinItems: 5,
};

const LETTER_REF = /\b(option|answer|choice)\s+[A-D]\b|\(\s?[a-d]\s?\)|\bthe (first|second|third|fourth|last) (option|answer|choice)\b/i;
const ALL_NONE = /^\s*(all|none|both|neither) of (the )?(above|these|them)\b/i;
/**
 * An option "gives a reason" when it contains a causal or purpose connective. Broad on purpose, so that a fix cannot
 * pass by swapping "because" for "given that": the cue is the attached rationale, not the word.
 */
export const JUSTIFICATION = /\b(since|so that|because|as this|as it|which means|in order to|otherwise|so the|so it|so you|so they|so learners|so people|so everyone|given that|due to|which is why|to avoid|to make sure|to ensure|thanks to)\b|, as /i;
const ABSOLUTE = /\b(always|never|only|guarantee[sd]?|every|completely|entirely|impossible|must)\b/i;
const rawLen = (s) => String(s).length;
const strippedLen = (s) => String(s).replace(/[`*_]/g, "").trim().length;
const norm = (s) => String(s).toLowerCase().replace(/[`*_"'“”‘’]/g, "").replace(/\s+/g, " ").trim();

/** Every question in a course with where it lives. */
export function questionsOf(course) {
  const out = [];
  course.modules.forEach((m, mi) => {
    m.lessons.forEach((l, li) => (l.check || []).forEach((q, qi) => out.push({ where: `modules[${mi}].lessons[${li}].check[${qi}]`, label: `CHECK ${mi + 1}.${li + 1}.${qi + 1}`, kind: "check", module: m.id, lesson: l.id, q })));
    (m.assessment?.questions || []).forEach((q, qi) => out.push({ where: `modules[${mi}].assessment.questions[${qi}]`, label: `ASSESS ${mi + 1}.${qi + 1}`, kind: "assessment", module: m.id, q }));
  });
  (course.final?.questions || []).forEach((q, qi) => out.push({ where: `final.questions[${qi}]`, label: `FINAL ${qi + 1}`, kind: "final", q }));
  return out;
}

export const assessmentsOf = (course) => [...course.modules.map((m) => ({ id: m.id, a: m.assessment })), { id: "final", a: course.final }].filter((x) => x.a);

/** Audit port: 1 = longest; ties share the best rank. */
export const lenRank = (opts, i) => {
  const L = opts.map(rawLen);
  return 1 + L.filter((l) => l > L[i]).length;
};

/** Audit port: does strategy "longest#k" / "shortest#k" hit the key? (de-duplicated lengths, first index) */
function strategyHits(q, strategy) {
  const [dir, k] = strategy.split("#");
  const L = q.options.map(rawLen);
  const s = [...new Set(L)].sort((a, b) => (dir === "longest" ? b - a : a - b));
  return L.indexOf(s[+k - 1]) === q.answer;
}
export const STRATEGIES = ["longest#1", "longest#2", "longest#3", "shortest#1", "shortest#2", "shortest#3"];

/** LS port: chance that always picking length-rank r (1 = longest) picks the key; ties split. */
export function rankHit(q, r) {
  const L = q.options.map(strippedLen);
  const target = [...L].sort((a, b) => b - a)[r - 1];
  if (target === undefined) return 0;
  const tied = L.flatMap((x, i) => (x === target ? [i] : []));
  return tied.includes(q.answer) ? 1 / tied.length : 0;
}

/** Multi-select length guesser: tick every option at least as long as the mean option length. */
function multiLengthGuessHit(q) {
  const L = q.options.map(strippedLen);
  const mean = L.reduce((a, b) => a + b, 0) / L.length;
  const pick = L.flatMap((l, i) => (l >= mean ? [i] : []));
  return [...q.answers].sort().join(",") === pick.sort().join(",");
}

/** "Drop options that give a reason, then guess among the rest": chance of hitting the key on one single/scenario item. */
export function reasonGuessHit(q) {
  const o = q.options.map(String), all = o.map((_, i) => i), un = all.filter((i) => !JUSTIFICATION.test(o[i]));
  const pool = un.length ? un : all;
  return pool.includes(q.answer) ? 1 / pool.length : 0;
}

/** Multi-select: are the wrong options exactly the longest ones, or exactly the shortest ones? */
function multiExclusionHit(q) {
  const L = q.options.map(rawLen), w = q.options.length - q.answers.length, idx = L.map((_, i) => i);
  const wrong = idx.filter((i) => !q.answers.includes(i));
  const longest = new Set([...idx].sort((a, b) => L[b] - L[a]).slice(0, w));
  const shortest = new Set([...idx].sort((a, b) => L[a] - L[b]).slice(0, w));
  return { longest: wrong.every((i) => longest.has(i)), shortest: wrong.every((i) => shortest.has(i)) };
}

/** Structural problems that are always errors. */
function structural(q) {
  const p = [];
  const opts = q.options || [];
  if (CHOICE.has(q.type) && !(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < opts.length)) p.push("answer index out of range");
  if (q.type === "multi") {
    const a = q.answers || [];
    if (!a.length) p.push("multi has no correct answers");
    if (a.some((i) => !Number.isInteger(i) || i < 0 || i >= opts.length)) p.push("multi answer index out of range");
    if (new Set(a).size !== a.length) p.push("multi answers repeat an index");
    if (a.length === opts.length) p.push("multi: every option is correct");
  }
  if (opts.length) {
    const seen = new Set();
    for (const o of opts) {
      const n = String(o).replace(/\s+/g, " ").trim(); // exact: case and quotes can matter in code options
      if (seen.has(n)) p.push(`duplicate option "${String(o).slice(0, 50)}"`);
      seen.add(n);
    }
  }
  if (q.type === "order" && new Set((q.items || []).map((x) => String(x).trim())).size !== (q.items || []).length) p.push("order has duplicate items");
  if ((q.type === "fill" || q.type === "code") && !(q.accept || []).length) p.push("no accepted answers");
  if (q.type === "debug" && !(Number.isInteger(q.answerLine) && q.answerLine >= 1 && q.answerLine <= String(q.code || "").split("\n").length)) p.push("debug answerLine outside the code");
  return p;
}

/** Full metrics for one course. */
export function analyseCourse(c) {
  const qs = questionsOf(c);
  const choice = qs.filter(({ q }) => CHOICE.has(q.type));
  const multis = qs.filter(({ q }) => q.type === "multi");
  const withOpts = qs.filter(({ q }) => Array.isArray(q.options));

  // Audit-compatible metrics.
  const rankDist = {};
  choice.forEach(({ q }) => { const r = lenRank(q.options, q.answer); rankDist[r] = (rankDist[r] || 0) + 1; });
  const strat = Object.fromEntries(STRATEGIES.map((s) => [s, choice.filter(({ q }) => strategyHits(q, s)).length]));
  const best = Object.entries(strat).sort((a, b) => b[1] - a[1])[0];
  const testWise = (a) => {
    const list = a?.questions || [];
    if (!list.length) return 0;
    let s = 0;
    for (const q of list) s += CHOICE.has(q.type) ? (strategyHits(q, best[0]) ? 1 : 0) : 0.5;
    return s / list.length;
  };
  const testWiseScores = assessmentsOf(c).map(({ id, a }) => ({ id, score: +testWise(a).toFixed(2), passMark: a.passMark ?? 0.7 }));
  const fbFull = withOpts.filter(({ q }) => Array.isArray(q.feedback) && q.feedback.length === q.options.length && q.feedback.every((s) => String(s).trim().length > 10)).length;

  // Learning Science rank metrics.
  const rankShare = {};
  for (let r = 1; r <= 5; r++) rankShare[r] = choice.length ? +(choice.reduce((s, { q }) => s + rankHit(q, r), 0) / choice.length).toFixed(3) : 0;
  const rankPasses = [];
  for (const { id, a } of assessmentsOf(c)) {
    const scored = a.questions.filter((q) => q.type !== "short").length;
    const passMark = a.passMark ?? 0.7;
    for (let r = 1; r <= 5; r++) {
      const hits = a.questions.filter((q) => CHOICE.has(q.type)).reduce((s, q) => s + rankHit(q, r), 0);
      if (scored && hits / scored >= passMark) rankPasses.push({ assessment: id, rank: r, hits: +hits.toFixed(1), scored });
    }
  }

  // Justification cue on single/scenario items: does the key give a reason less (or more) often than the distractors?
  // drop: ignore options that give a reason (if some do and some don't), take the longest of the rest.
  // pick: take the longest option that gives a reason (if any do), otherwise the longest.
  let jKey = 0, jDis = 0, nDis = 0, jDrop = 0, jPick = 0;
  const jDropHits = [];
  for (const { q, label } of choice) {
    const o = q.options.map(String), all = o.map((_, i) => i), j = o.map((x) => JUSTIFICATION.test(x));
    const longest = (ix) => ix.reduce((a, b) => (rawLen(o[b]) > rawLen(o[a]) ? b : a));
    const un = all.filter((i) => !j[i]), ju = all.filter((i) => j[i]);
    if (j[q.answer]) jKey++;
    all.forEach((i) => { if (i !== q.answer) { nDis++; if (j[i]) jDis++; } });
    if (longest(un.length ? un : all) === q.answer) { jDrop++; if (ju.length) jDropHits.push(label); }
    if (longest(ju.length ? ju : all) === q.answer) jPick++;
  }

  // Residual reason gap: excess over chance of "drop options that give a reason, then guess", and whether a test-wise
  // learner using it (0.5 on every other item type, as in the audit) passes any assessment.
  const reasonExcess = choice.length ? choice.reduce((s2, { q }) => s2 + reasonGuessHit(q) - 1 / q.options.length, 0) / choice.length : 0;
  const reasonTestWise = assessmentsOf(c).map(({ id, a }) => {
    const list = a?.questions || [];
    const score = list.length ? list.reduce((s2, q) => s2 + (CHOICE.has(q.type) ? reasonGuessHit(q) : 0.5), 0) / list.length : 0;
    return { id, score: +score.toFixed(2), passMark: a.passMark ?? 0.7 };
  });

  // Multi-selects.
  const oneWrong = multis.filter(({ q }) => q.options.length - q.answers.length === 1);
  const multiGuess = multis.filter(({ q }) => multiLengthGuessHit(q));
  const exclusion = multis.map(({ q }) => multiExclusionHit(q));
  const exLong = exclusion.filter((x) => x.longest).length, exShort = exclusion.filter((x) => x.shortest).length;
  const correctCounts = {};
  multis.forEach(({ q }) => { const k = `${q.answers.length}/${q.options.length}`; correctCounts[k] = (correctCounts[k] || 0) + 1; });

  // Text-level lint (informational unless listed in THRESHOLDS).
  const letterRefs = qs.filter(({ q }) => LETTER_REF.test([q.explain, ...(q.feedback || [])].join(" "))).map((x) => x.label);
  const allNone = withOpts.filter(({ q }) => q.options.some((o) => ALL_NONE.test(o))).map((x) => x.label);
  const absoluteGiveaway = choice.filter(({ q }) => !ABSOLUTE.test(q.options[q.answer]) && q.options.some((o, i) => i !== q.answer && ABSOLUTE.test(o))).map((x) => x.label);
  const missingExplain = qs.filter(({ q }) => q.type !== "short" && !(q.explain && q.explain.trim().length > 20)).map((x) => x.label);
  const prompts = new Map();
  const duplicateQuestions = [];
  for (const x of qs) {
    const k = norm(`${x.q.scenario || ""} ${x.q.prompt} ${(x.q.options || x.q.items || []).join("|")}`);
    if (prompts.has(k)) duplicateQuestions.push(`${prompts.get(k)} = ${x.label}`);
    else prompts.set(k, x.label);
  }
  const structuralProblems = qs.flatMap((x) => structural(x.q).map((p) => `${x.label}: ${p}`));
  const keyPositions = {};
  choice.forEach(({ q }) => (keyPositions[q.answer] = (keyPositions[q.answer] || 0) + 1));
  const withObjective = qs.filter(({ q }) => q.objective !== undefined).length;

  return {
    id: c.id,
    questions: qs.length,
    choiceQuestions: choice.length,
    audit: {
      keyLengthRankDistribution: rankDist,
      keyIsLongestShare: choice.length ? +((rankDist[1] || 0) / choice.length).toFixed(3) : 0,
      bestLengthStrategy: { strategy: best?.[0] ?? null, correctShareOfChoiceQuestions: choice.length ? +(best[1] / choice.length).toFixed(3) : 0 },
      testWiseLearner: { assessmentsPassed: testWiseScores.filter((t) => t.score >= t.passMark).map((t) => t.id), scores: testWiseScores },
      feedbackCoverage: withOpts.length ? +(fbFull / withOpts.length).toFixed(3) : 1,
    },
    rank: { share: rankShare, passes: rankPasses },
    justification: {
      keyShare: choice.length ? +(jKey / choice.length).toFixed(3) : 0,
      distractorShare: nDis ? +(jDis / nDis).toFixed(3) : 0,
      dropStrategy: choice.length ? +(jDrop / choice.length).toFixed(3) : 0,
      pickStrategy: choice.length ? +(jPick / choice.length).toFixed(3) : 0,
      dropHitsWithReasonedDistractor: jDropHits,
      reasonGuessExcess: +reasonExcess.toFixed(3),
      reasonTestWisePasses: reasonTestWise.filter((t) => t.score >= t.passMark).map((t) => `${t.id}:${t.score}`),
    },
    multi: {
      count: multis.length,
      oneWrongShare: multis.length ? +(oneWrong.length / multis.length).toFixed(3) : 0,
      correctOfTotal: correctCounts,
      lengthGuessShare: multis.length ? +(multiGuess.length / multis.length).toFixed(3) : 0,
      exclusionLongestShare: multis.length ? +(exLong / multis.length).toFixed(3) : 0,
      exclusionShortestShare: multis.length ? +(exShort / multis.length).toFixed(3) : 0,
    },
    lint: { structuralProblems, duplicateQuestions, letterRefs, allNone, missingExplain, absoluteGiveaway, keyPositions, objectiveMappedShare: qs.length ? +(withObjective / qs.length).toFixed(3) : 0 },
  };
}

/** Named pass/fail checks used by CI. Returns { checkName: failureMessage | null }. */
export function evaluate(m) {
  const t = THRESHOLDS;
  const r = {};
  r.bestLength = m.audit.bestLengthStrategy.correctShareOfChoiceQuestions > t.bestLengthShareMax ? `best length strategy ${m.audit.bestLengthStrategy.strategy} hits ${m.audit.bestLengthStrategy.correctShareOfChoiceQuestions} of choice keys (max ${t.bestLengthShareMax})` : null;
  r.keyLongest = m.audit.keyIsLongestShare > t.keyIsLongestShareMax ? `key is the longest option in ${m.audit.keyIsLongestShare} (max ${t.keyIsLongestShareMax})` : null;
  r.testWise = m.audit.testWiseLearner.assessmentsPassed.length ? `test-wise learner passes ${m.audit.testWiseLearner.assessmentsPassed.join(", ")}` : null;
  r.rankPass = m.rank.passes.length ? `always picking one length rank passes ${m.rank.passes.map((p) => `${p.assessment}@r${p.rank}`).join(", ")}` : null;
  const bad = Object.entries(m.rank.share).filter(([k, v]) => +k <= 4 && m.choiceQuestions && (v < t.rankShareMin || v > t.rankShareMax));
  r.rankBalance = bad.length ? `length ranks outside 10–40%: ${bad.map(([k, v]) => `r${k}=${v}`).join(", ")}` : null;
  r.multiOneWrong = m.multi.oneWrongShare > t.multiOneWrongShareMax ? `${m.multi.oneWrongShare} of multi-selects have exactly one wrong option (max ${t.multiOneWrongShareMax})` : null;
  r.multiLength = m.multi.lengthGuessShare > t.multiLengthGuessMax ? `ticking the longer options solves ${m.multi.lengthGuessShare} of multi-selects (max ${t.multiLengthGuessMax})` : null;
  const js = Math.max(m.justification.dropStrategy, m.justification.pickStrategy);
  r.justification = js > t.justificationStrategyMax ? `taking the longest option after ${m.justification.dropStrategy >= m.justification.pickStrategy ? "dropping" : "keeping only"} options that give a reason hits ${js} of choice keys (max ${t.justificationStrategyMax}); keys give a reason in ${m.justification.keyShare}, distractors in ${m.justification.distractorShare}` : null;
  r.reasonGap = m.justification.reasonGuessExcess > t.reasonGapExcessMax ? `dropping options that give a reason, then guessing, beats chance by ${m.justification.reasonGuessExcess} (max ${t.reasonGapExcessMax}); keys give a reason in ${m.justification.keyShare}, distractors in ${m.justification.distractorShare}` : null;
  r.reasonTestWise = m.justification.reasonTestWisePasses.length ? `a learner who drops options that give a reason passes ${m.justification.reasonTestWisePasses.join(", ")}` : null;
  const ex = Math.max(m.multi.exclusionLongestShare, m.multi.exclusionShortestShare);
  r.multiExclusion = m.multi.count >= t.multiExclusionMinItems && ex > t.multiExclusionMax ? `the wrong options are exactly the ${m.multi.exclusionLongestShare >= m.multi.exclusionShortestShare ? "longest" : "shortest"} ones in ${ex} of multi-selects (max ${t.multiExclusionMax})` : null;
  r.feedback = m.audit.feedbackCoverage < t.feedbackCoverageMin ? `feedback coverage ${m.audit.feedbackCoverage} (min ${t.feedbackCoverageMin})` : null;
  r.structure = m.lint.structuralProblems.length ? m.lint.structuralProblems.join("; ") : null;
  r.letterRefs = m.lint.letterRefs.length ? `feedback names options by letter/position: ${m.lint.letterRefs.join(", ")}` : null;
  r.allNone = m.lint.allNone.length ? `all/none of the above: ${m.lint.allNone.join(", ")}` : null;
  r.explain = m.lint.missingExplain.length ? `missing explanation: ${m.lint.missingExplain.join(", ")}` : null;
  r.duplicates = m.lint.duplicateQuestions.length ? `duplicate questions: ${m.lint.duplicateQuestions.join(", ")}` : null;
  return r;
}

export async function analyseAll() {
  return (await loadCourses()).filter((x) => x.course?.status === "published").map((x) => analyseCourse(x.course));
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const args = process.argv.slice(2);
  const all = await analyseAll();
  const only = args.includes("--course") ? args[args.indexOf("--course") + 1] : null;
  const list = only ? all.filter((m) => m.id === only) : all;
  if (args.includes("--json")) writeFileSync(args[args.indexOf("--json") + 1], JSON.stringify({ generated: new Date().toISOString(), thresholds: THRESHOLDS, courses: list.map((m) => ({ ...m, checks: evaluate(m) })) }, null, 2) + "\n");
  const rows = list.map((m) => {
    const e = evaluate(m);
    return { id: m.id, best: m.audit.bestLengthStrategy.correctShareOfChoiceQuestions, jDrop: m.justification.dropStrategy, jPick: m.justification.pickStrategy, rGap: m.justification.reasonGuessExcess, mExcl: Math.max(m.multi.exclusionLongestShare, m.multi.exclusionShortestShare), longest: m.audit.keyIsLongestShare, testWise: m.audit.testWiseLearner.assessmentsPassed.length, rankPass: m.rank.passes.length, oneWrong: m.multi.oneWrongShare, multiLen: m.multi.lengthGuessShare, fb: m.audit.feedbackCoverage, failing: Object.entries(e).filter(([, v]) => v).map(([k]) => k).join(",") };
  });
  console.table(rows);
  const failing = rows.filter((r) => r.failing).length;
  console.log(`${list.length} courses, ${failing} with at least one failing check`);
  if (only) for (const [k, v] of Object.entries(evaluate(list[0]))) if (v) console.log(`  ${k}: ${v}`);
  if (only && args.includes("--items")) {
    // Item-level view for authors: every choice and multi question with option lengths.
    const course = (await loadCourses()).find((x) => x.course?.id === only).course;
    for (const { label, q } of questionsOf(course)) {
      if (!Array.isArray(q.options)) continue;
      const L = q.options.map(rawLen);
      const keys = CHOICE.has(q.type) ? [q.answer] : q.answers;
      const lens = L.map((l, i) => (keys.includes(i) ? `*${l}` : `${l}`)).join(" ");
      const flag = CHOICE.has(q.type) ? `rank ${lenRank(q.options, q.answer)}` : `${q.answers.length}/${q.options.length}`;
      const reasons = q.options.map((o, i) => (JUSTIFICATION.test(String(o)) ? (keys.includes(i) ? "K" : "d") : "-")).join("");
      console.log(`${label.padEnd(15)} ${q.type.padEnd(8)} ${flag.padEnd(6)} [${lens}] reason:${reasons}  ${String(q.prompt).slice(0, 60)}`);
    }
  }
}
