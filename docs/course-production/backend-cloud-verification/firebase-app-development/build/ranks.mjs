const c = (await import(process.argv[2])).default;
const qs = [];
c.modules.forEach((m) => { m.lessons.forEach((l) => (l.check||[]).forEach((q) => qs.push([l.id, q]))); m.assessment.questions.forEach((q) => qs.push(["A:" + m.id, q])); });
c.final.questions.forEach((q) => qs.push(["final", q]));
const cnt = [0,0,0,0];
for (const [where, q] of qs) {
  if (!["single","scenario"].includes(q.type)) continue;
  const lens = q.options.map((o) => o.length);
  const sorted = lens.map((l,i)=>({l,i})).sort((x,y)=>y.l-x.l||x.i-y.i);
  const r = sorted.findIndex((s)=>s.i===q.answer); cnt[r]++;
  console.log(r+1, where.padEnd(36), lens.join(","), "|", q.prompt.slice(0,50));
}
console.log(cnt);
