/* Debugging Lab: realistic bugs with failing tests, plus a method to follow. */
import { $, $$, esc, icon } from "../core/dom.js";
import { exerciseHtml, mountExercise } from "../components/exercises.js";
import { LANG_LABEL } from "../components/editor.js";
import { BUGS } from "./guided-exercises.js";

const METHOD = [
  ["Reproduce", "Run the failing test. Write down the exact input, the expected result and the actual result."],
  ["Read the evidence", "Read error messages from the top. Note the line number and the values involved."],
  ["Hypothesise", "State one specific cause that would explain all of the evidence."],
  ["Test the hypothesis", "Add a console.log/print or a small test that would prove the hypothesis wrong if it were wrong."],
  ["Fix the cause", "Make the smallest change that fixes the cause, not just the symptom."],
  ["Prevent regressions", "Keep the test that failed. Run all the tests again."],
];

export function mount(root, { store }) {
  const stops = [];
  const fixed = () => store.get().labs.debug?.fixed || {};
  root.innerHTML = `
  <div class="debug-lab">
    <aside class="debug-method"><h2 class="aside-h">A debugging method</h2><ol>${METHOD.map(([t, d]) => `<li><strong>${esc(t)}.</strong> <span class="small">${esc(d)}</span></li>`).join("")}</ol><p class="small muted">Resist rewriting everything. A precise, minimal fix teaches you what was actually wrong.</p></aside>
    <div class="guided-list">${BUGS.map((b, i) => `<details class="guided"${i === 0 ? " open" : ""}><summary><span class="tick${fixed()[b.id] ? " is-done" : ""}" aria-hidden="true">${fixed()[b.id] ? icon.check : ""}</span><span><strong>${esc(b.title)}</strong><span class="muted small"> · ${esc(LANG_LABEL[b.language] || b.language)} · ${esc(b.level)}</span>${fixed()[b.id] ? '<span class="sr-only"> (fixed)</span>' : ""}</span></summary><div data-bug="${b.id}"></div></details>`).join("")}</div>
  </div>`;
  $$("details.guided", root).forEach((d) => {
    const go = () => {
      const host = $("[data-bug]", d);
      if (host.dataset.mounted) return;
      host.dataset.mounted = "1";
      const b = BUGS.find((x) => x.id === host.dataset.bug);
      host.innerHTML = exerciseHtml(b, `bug-${b.id}`);
      const stop = mountExercise(b, host.firstElementChild, {
        onResult: (passed) => {
          if (!passed) return;
          store.saveLab("debug", { fixed: { ...fixed(), [b.id]: true } });
          store.recordPractice({ kind: "lab", ref: b.id, label: `Debugging Lab: ${b.title}`, passed: true });
          const t = $(".tick", d);
          t.classList.add("is-done");
          t.innerHTML = icon.check;
        },
      });
      stops.push(stop);
    };
    if (d.open) go();
    d.addEventListener("toggle", () => d.open && go());
  });
  return () => stops.forEach((fn) => fn());
}
