import { pathToFileURL } from "node:url";
const c = (await import(pathToFileURL(process.argv[2]).href + "?" + Date.now())).default;
const qs = [];
c.modules.forEach((m) => { m.lessons.forEach((l) => (l.check || []).forEach((q) => qs.push([l.id, q]))); m.assessment.questions.forEach((q) => qs.push(["A:" + m.id, q])); });
c.final.questions.forEach((q) => qs.push(["final", q]));
const cnt = {};
for (const [where, q] of qs) {
  if (!["single", "scenario"].includes(q.type)) continue;
  const lens = q.options.map((o) => o.length);
  const sorted = lens.map((l, i) => ({ l, i })).sort((x, y) => y.l - x.l || x.i - y.i);
  const r = sorted.findIndex((s) => s.i === q.answer);
  cnt[r] = (cnt[r] || 0) + 1;
  console.log(r + 1, where.padEnd(28), lens.join(","), "key=" + q.answer, q.prompt.slice(0, 50));
}
console.log(cnt);
