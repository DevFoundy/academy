// Regression checks for defects fixed in the December 2026 AI and data course review.
// See docs/content-review-2026-12/ai-data.md.
import test from "node:test";
import assert from "node:assert/strict";
import mcp from "../content/courses/model-context-protocol.js";
import dataEngineering from "../content/courses/data-engineering-fundamentals.js";

const lessons = (course) => course.modules.flatMap((module) => module.lessons);
const exercise = (course, find) => {
  const found = lessons(course).map((lesson) => lesson.exercise).find((ex) => ex?.type === "code" && find(ex));
  assert.ok(found, "exercise not found");
  return found;
};

test("MCP requiredCapabilities is taught and checked as an object, not an array", () => {
  const ex = exercise(mcp, (e) => e.solution.includes("requiredCapabilities"));
  const check = ex.tests.find((t) => t.check.includes("requiredCapabilities"));
  const passes = (code) => {
    try {
      return new Function(`${code}\nreturn (${check.check});`)() === true;
    } catch {
      return false;
    }
  };
  const mapped = /Object\.fromEntries\(missing\.map\(\(name\) => \[name, \{\}\]\)\)/;
  assert.match(ex.solution, mapped);
  assert.equal(passes(ex.solution), true);
  assert.equal(passes(ex.solution.replace(mapped, "missing")), false, "an array must be rejected");
});

test("the redact exercise tests a key that really ends with a secret word", () => {
  const ex = exercise(dataEngineering, (e) => e.solution.includes("def redact"));
  assert.match(ex.solution, /\(\?<!\\S\)\(password\|token\|api_key\|secret\)=/, "a key must follow whitespace or start the line");
  const check = ex.tests.find((t) => t.name.includes("end with a secret word")).check;
  const input = check.match(/redact\("([^"]+)"\)/)[1];
  assert.match(input, /(password|token|api_key|secret)=/, "a pattern without a word boundary must match this line");
  assert.doesNotMatch(input, /\b(password|token|api_key|secret)=/);
});
