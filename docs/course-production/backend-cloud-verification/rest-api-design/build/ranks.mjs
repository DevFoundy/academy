const files = process.argv.slice(2);
const counts = {};
for (const f of files) {
  const m = (await import(new URL(f, import.meta.url))).default;
  const qs = m.modules ? [] : [...m.lessons.flatMap((l) => (l.check || []).map((q) => [l.id, q])), ...m.assessment.questions.map((q) => ["A:" + m.id, q])];
  const list = m.questions ? m.questions.map((q) => ["final", q]) : qs;
  for (const [where, q] of list) {
    if (!["single", "scenario"].includes(q.type)) continue;
    const lens = q.options.map((o) => o.length);
    const sorted = lens.map((l, i) => ({ l, i })).sort((x, y) => y.l - x.l || x.i - y.i);
    const r = sorted.findIndex((s) => s.i === q.answer);
    counts[r] = (counts[r] || 0) + 1;
    console.log(where.padEnd(32), "rank", r + 1, JSON.stringify(lens), q.prompt.slice(0, 50));
  }
}
console.log(counts);
