// Audit items A-09 (pathways that promise unpublished steps).
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PATHWAYS } from "../src/data/pathways.js";
import { CATALOG_BY_ID } from "../src/data/loader.js";
import { pathwayProgress, pathwayAvailability } from "../src/core/progress.js";
import { pathList, pathDetail } from "../src/views/paths.js";
import { emptyState } from "../src/core/state.js";

const store = { get: () => emptyState() };

test("every pathway with an unpublished step shows a Partial badge, list and detail", () => {
  const list = { innerHTML: "" };
  pathList({ main: list, store });
  let partials = 0;
  for (const p of PATHWAYS) {
    const prog = pathwayProgress(p, CATALOG_BY_ID, emptyState());
    const avail = pathwayAvailability(prog);
    assert.equal(avail.partial, p.courses.some((id) => CATALOG_BY_ID.get(id)?.status !== "published"), p.id);
    const detail = { innerHTML: "" };
    pathDetail({ main: detail, params: { id: p.id }, store, setTitle: () => {} });
    if (avail.partial) {
      partials++;
      assert.match(avail.label, new RegExp(`^Partial: ${prog.available} of ${prog.total} courses published$`));
      assert.ok(detail.innerHTML.includes(avail.label), `${p.id} detail badge`);
      assert.ok(detail.innerHTML.includes("When complete"), `${p.id} outcome wording`);
      assert.ok(list.innerHTML.includes(avail.label), `${p.id} card badge`);
    } else {
      assert.ok(!detail.innerHTML.includes("data-partial"), `${p.id} has no badge`);
    }
  }
  assert.equal((list.innerHTML.match(/data-partial/g) || []).length, partials);
});

test("every pathway written in the file is one the app can load", () => {
  // A merge once dropped the "}, {" between two entries. The file still parsed, and the second entry replaced the first.
  const source = readFileSync(new URL("../src/data/pathways.js", import.meta.url), "utf8");
  const written = [...source.matchAll(/^\s+id: "([^"]+)"/gm)].map((m) => m[1]);
  assert.deepEqual(PATHWAYS.map((p) => p.id), written);
});

test("pathways meet each course's prerequisite courses before it (published or not)", () => {
  // Audit javascript-fundamentals-05 / html-css-foundations-11: steps must not skip a prerequisite.
  for (const p of PATHWAYS) {
    p.courses.forEach((id, i) => {
      for (const pre of CATALOG_BY_ID.get(id)?.prerequisites || []) {
        assert.ok(p.courses.includes(pre), `${p.id}: ${id} needs ${pre}, which the pathway skips`);
        assert.ok(p.courses.indexOf(pre) < i, `${p.id}: ${pre} should come before ${id}`);
      }
    });
    const c = p.courses;
    if (c.includes("html-css-foundations") && c.includes("javascript-fundamentals")) assert.ok(c.indexOf("html-css-foundations") < c.indexOf("javascript-fundamentals"), p.id);
  }
});
