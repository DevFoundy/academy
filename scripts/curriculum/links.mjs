#!/usr/bin/env node
/*
 * Check the external references courses link to. Not part of the blocking CI
 * job: other people's servers go down, and many refuse automated requests.
 *
 *   node scripts/curriculum/links.mjs [--report file]
 *
 * ok          the page answered, or the DOI is registered
 * broken      404 or 410, or the host doesn't exist (tried twice)
 * unverified  refused (401, 403, 429), server error or timeout: a person must look
 */
import { writeFileSync } from "node:fs";
import { loadCourses } from "../validate-content.mjs";
import { splitBody } from "./static-checks.mjs";

const urls = new Map();
const add = (url, where) => urls.set(url, [...(urls.get(url) || []), where]);
for (const { course: c } of await loadCourses()) {
  const walk = (value, at) => {
    if (typeof value === "string") {
      const text = splitBody(value).prose.replace(/`[^`\n]*`/g, "");
      for (const m of text.matchAll(/\]\((https:\/\/(?:[^()\s]|\([^()\s]*\))+)\)/g)) add(m[1], at);
    } else if (Array.isArray(value)) value.forEach((v) => walk(v, at));
    else if (value && typeof value === "object") {
      const here = value.id && value.id !== c.id ? `${c.id}/${value.id}` : at;
      if (typeof value.url === "string") add(value.url, here);
      Object.values(value).forEach((v) => walk(v, here));
    }
  };
  walk(c, c.id);
}

/** Publishers refuse robots, so for a DOI ask the DOI registry whether it exists. */
async function probeDoi(doi) {
  try {
    const res = await fetch(`https://doi.org/api/handles/${encodeURIComponent(doi)}`, { signal: AbortSignal.timeout(12_000) });
    const code = (await res.json()).responseCode;
    if (code === 1) return { state: "ok", status: "DOI registered" };
    if (code === 100) return { state: "broken", status: "DOI not registered" };
  } catch { /* fall through */ }
  return { state: "unverified", status: "DOI registry did not answer" };
}

async function probe(url) {
  const doi = /^https:\/\/doi\.org\/(.+)$/.exec(url);
  if (doi) return probeDoi(decodeURIComponent(doi[1]));
  let last;
  for (let i = 0; i < 2; i++) {
    try {
      const res = await fetch(url, { redirect: "follow", signal: AbortSignal.timeout(12_000), headers: { "user-agent": "Mozilla/5.0 (compatible; link-check)", accept: "text/html,*/*" } });
      await res.body?.cancel();
      if (res.ok) return { state: "ok", status: res.status, final: res.url };
      last = { state: [404, 410].includes(res.status) ? "broken" : "unverified", status: res.status };
      if (last.state === "unverified") return last;
    } catch (e) {
      const code = e.cause?.code || e.name;
      last = { state: code === "ENOTFOUND" ? "broken" : "unverified", status: code };
    }
  }
  return last;
}

const queue = [...urls.keys()];
const results = [];
await Promise.all(Array.from({ length: 24 }, async () => {
  for (let url = queue.shift(); url; url = queue.shift()) results.push({ url, ...(await probe(url)), where: [...new Set(urls.get(url))] });
}));
const n = {};
results.forEach((r) => (n[r.state] = (n[r.state] || 0) + 1));
results.filter((r) => r.state !== "ok").sort((a, b) => (a.state < b.state ? -1 : 1)).forEach((r) => console.log(`${r.state} ${r.status} ${r.url} (${r.where.slice(0, 3).join(", ")})`));
console.log(`${results.length} links: ${JSON.stringify(n)}`);
const i = process.argv.indexOf("--report");
if (i > 0) writeFileSync(process.argv[i + 1], JSON.stringify(results.sort((a, b) => (a.url < b.url ? -1 : 1)), null, 1) + "\n");
