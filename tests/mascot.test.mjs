import { test } from "node:test";
import assert from "node:assert/strict";

// Minimal DOM stand-ins so the player can run under node (animation on, no reduced motion).
const rafQueue = [];
globalThis.matchMedia = () => ({ matches: false, addEventListener() {}, removeEventListener() {} });
globalThis.requestAnimationFrame = (fn) => (rafQueue.push(fn), rafQueue.length);
globalThis.document = { hidden: false, addEventListener() {}, removeEventListener() {} };
const fakeSvg = () => ({ attrs: {}, html: "", setAttribute(k, v) { this.attrs[k] = v; }, set innerHTML(v) { this.html = v; }, get innerHTML() { return this.html; }, querySelectorAll: () => [] });

const { MOTION_BY_ID, MOTIONS: ALL } = await import("../src/mascot/motions.js");
const { COSTUMES, EXPRESSIONS } = await import("../src/mascot/model.js");
const { stillSVG } = await import("../src/mascot/engine.js");
const { MOTIONS, createReactionPolicy, shouldGreet, isReturning, CELEBRATE_GAP_MS } = await import("../src/mascot/events.js");
const { MascotPlayer, activePlayers, mascotStill } = await import("../src/mascot/player.js");
const { OUTFIT_IDS, FAVOURITE_EXPRESSIONS } = await import("../src/core/profile.js");

test("the rig ships all 20 library motions and every reaction uses one", () => {
  assert.equal(ALL.length, 20);
  for (const id of Object.values(MOTIONS)) assert.ok(MOTION_BY_ID[id], `${id} exists`);
});

test("every profile outfit and favourite expression exists in the rig and renders", () => {
  for (const o of OUTFIT_IDS) {
    assert.ok(COSTUMES[o], `costume ${o}`);
    const svg = stillSVG(o, MOTION_BY_ID["DF-01"], 0, { size: 64 });
    assert.match(svg, /^<svg /);
    assert.doesNotMatch(svg, /NaN|undefined/);
  }
  for (const e of FAVOURITE_EXPRESSIONS) assert.ok(EXPRESSIONS[e.id], `expression ${e.id}`);
  assert.match(mascotStill("scientist", { expression: "proud" }), /aria-label="DevFoundy mascot"/);
});

test("every motion renders cleanly with every outfit", () => {
  for (const act of ALL) {
    for (const o of OUTFIT_IDS) assert.doesNotMatch(stillSVG(o, act, act.poster), /NaN/, `${act.id} × ${o}`);
  }
});

const sampleEvents = [
  ["welcome", {}], ["welcome", { returning: true, name: "Kai", resumeTitle: "Intro" }], ["lesson-start", { hasExercise: true }],
  ["exercise-start", { coding: true }], ["exercise-start", {}], ["hint", { remaining: 1 }], ["exercise-result", { passed: true }], ["exercise-result", { passed: false }],
  ["check-result", { correct: true }], ["check-result", { correct: false }], ["check-result", { type: "short", correct: true }], ["quiz-start", { total: 8, passPercent: 70 }],
  ...["single", "multi", "scenario", "fill", "code", "debug", "order", "short"].map((type) => ["question-focus", { type }]),
  ["assessment-result", { passed: true, percent: 90 }], ["assessment-result", { passed: false, percent: 40 }], ["lesson-complete", {}], ["course-complete", { title: "X" }],
];

test("mascot lines never name options by letter/position or claim to be live AI", () => {
  const policy = createReactionPolicy({ now: () => 0 });
  for (const [ev, data] of sampleEvents) {
    for (let i = 0; i < 4; i++) {
      const r = policy.react(ev, data);
      assert.ok(r, ev);
      assert.ok(MOTION_BY_ID[r.motion], `${ev} motion`);
      assert.doesNotMatch(r.line, /\b(option|choice|answer)\s+[A-H]\b|\b[A-H]\)|\bfirst option|\bsecond option|\bletter\b/i, ev);
      assert.doesNotMatch(r.line, /\b(AI|GPT|generat|I think|thinking about your)/i, ev);
    }
  }
});

test("wrong answers get encouragement, never celebration; unanswered gets no reaction", () => {
  const p = createReactionPolicy({ now: () => 0 });
  for (let i = 0; i < 5; i++) {
    const r = p.react("check-result", { correct: false });
    assert.equal(r.motion, MOTIONS.encourage);
  }
  assert.equal(p.react("check-result", { answered: false }), null);
  assert.equal(p.react("assessment-result", { passed: false, percent: 10 }).motion, MOTIONS.encourage);
  assert.equal(p.react("lesson-complete", { done: false }), null);
});

test("celebrations are rationed: quick repeat corrects get a small nod", () => {
  let t = 1_000_000;
  const p = createReactionPolicy({ now: () => t });
  assert.equal(p.react("check-result", { correct: true }).motion, MOTIONS.celebrate);
  t += 1000;
  const second = p.react("check-result", { correct: true });
  assert.equal(second.motion, MOTIONS.nod);
  assert.equal(second.expression, "happy");
  t += CELEBRATE_GAP_MS;
  assert.equal(p.react("check-result", { correct: true }).motion, MOTIONS.celebrate);
  // Lines rotate instead of repeating back to back.
  const a = p.react("check-result", { correct: false }).line;
  const b = p.react("check-result", { correct: false }).line;
  assert.notEqual(a, b);
});

test("greeting plays once per session; 'returning' needs real progress", () => {
  const data = {};
  const ss = { getItem: (k) => data[k] ?? null, setItem: (k, v) => (data[k] = v) };
  assert.equal(shouldGreet(ss), true);
  assert.equal(shouldGreet(ss), false);
  assert.equal(isReturning({ courses: {}, recent: [] }), false);
  assert.equal(isReturning({ courses: { c1: {} }, recent: [] }), true);
});

test("player runs one-shots into a follow-up loop, settles, and stops the frame loop on destroy", () => {
  rafQueue.length = 0;
  const p = new MascotPlayer(fakeSvg(), { motion: "DF-01" });
  assert.equal(activePlayers(), 1);
  assert.equal(rafQueue.length, 1, "frame loop started");
  p.play("DF-03", { then: "DF-01", thenExpression: "happy" });
  // Advance ~2 s of frames: the wave (1.3 s) hands over to the idle loop.
  let now = performance.now();
  for (let i = 0; i < 120 && rafQueue.length; i++) {
    const fn = rafQueue.shift();
    now += 1000 / 60;
    fn(now);
  }
  assert.equal(p.act.id, "DF-01");
  assert.equal(p.expr, "happy");
  // Idle settles after IDLE_SETTLE_S: the loop then requests no more frames.
  for (let i = 0; i < 2000 && rafQueue.length; i++) {
    const fn = rafQueue.shift();
    now += 1000 / 60;
    fn(now);
  }
  assert.equal(rafQueue.length, 0, "no frames requested once settled");
  p.play("DF-07");
  assert.equal(rafQueue.length, 1, "a new reaction wakes the loop");
  p.destroy();
  assert.equal(activePlayers(), 0);
  rafQueue.shift()(now + 16);
  assert.equal(rafQueue.length, 0, "destroyed players don't keep the loop alive");
});

test("still mode shows the poster pose and never requests frames", () => {
  rafQueue.length = 0;
  const p = new MascotPlayer(fakeSvg(), { motion: "DF-05", still: true });
  assert.equal(p.t, MOTION_BY_ID["DF-05"].poster);
  assert.equal(rafQueue.length, 0);
  p.destroy();
});
