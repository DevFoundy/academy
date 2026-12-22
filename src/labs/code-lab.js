/*
 * Code Lab: a free playground (JavaScript, Python, Web) plus guided exercises
 * with tests. Uses the same sandboxed runners as lesson exercises.
 */
import { draftTimes } from "../core/state.js";
import { trackEdits } from "../core/open-edits.js";
import { $, $$, esc, icon } from "../core/dom.js";
import { editorHtml, mountEditor } from "../components/editor.js";
import { exerciseHtml, mountExercise } from "../components/exercises.js";
import { GUIDED } from "./guided-exercises.js";

const EXAMPLES = {
  javascript: [
    { title: "Hello, variables", code: 'const name = "Ada";\nlet visits = 3;\nvisits = visits + 1;\nconsole.log(`Hello, ${name}! Visit number ${visits}.`);' },
    { title: "Loop and accumulate", code: "const prices = [4.5, 12, 3.25];\nlet total = 0;\nfor (const p of prices) {\n  total += p;\n}\nconsole.log(\"Total:\", total.toFixed(2));" },
    { title: "Array methods", code: 'const tasks = [\n  { title: "Write report", done: true },\n  { title: "Email Sam", done: false },\n  { title: "Book room", done: false },\n];\nconst open = tasks.filter(t => !t.done).map(t => t.title);\nconsole.log(open);' },
    { title: "Errors are information", code: 'function parsePrice(text) {\n  const n = Number(text);\n  if (Number.isNaN(n)) throw new Error(`Not a number: "${text}"`);\n  return n;\n}\ntry {\n  console.log(parsePrice("12.50"));\n  console.log(parsePrice("twelve"));\n} catch (e) {\n  console.log("Caught:", e.message);\n}' },
  ],
  python: [
    { title: "Hello, variables", code: 'name = "Ada"\nvisits = 3\nvisits += 1\nprint(f"Hello, {name}! Visit number {visits}.")' },
    { title: "Lists and loops", code: "scores = [72, 88, 95, 61]\naverage = sum(scores) / len(scores)\nprint(f\"Average: {average:.1f}\")\nfor s in scores:\n    print(s, \"pass\" if s >= 65 else \"retry\")" },
    { title: "Dictionaries", code: "from collections import Counter\ntext = \"the cat and the hat and the bat\"\ncounts = Counter(text.split())\nprint(counts.most_common(2))" },
    { title: "Functions", code: "def describe(temp_c):\n    \"\"\"Return a short description of a temperature in Celsius.\"\"\"\n    if temp_c < 5:\n        return \"cold\"\n    elif temp_c < 20:\n        return \"mild\"\n    return \"warm\"\n\nfor t in [-2, 12, 27]:\n    print(t, describe(t))" },
  ],
  web: [
    {
      title: "Counter button",
      html: '<main>\n  <h1>Clicks: <span id="count">0</span></h1>\n  <button id="add" type="button">Add one</button>\n</main>',
      css: "body { font-family: system-ui, sans-serif; padding: 2rem; }\nbutton { font: inherit; padding: .6rem 1rem; border-radius: 6px; border: 1px solid #333; background: #3339a9; color: white; }",
      js: 'const count = document.querySelector("#count");\nlet n = 0;\ndocument.querySelector("#add").addEventListener("click", () => {\n  n += 1;\n  count.textContent = n;\n});',
    },
    {
      title: "Accessible form",
      html: '<form id="signup" novalidate>\n  <label for="email">Email</label>\n  <input id="email" type="email" required aria-describedby="email-error">\n  <p id="email-error" role="alert" hidden>Enter an email address like name@example.com</p>\n  <button>Sign up</button>\n</form>',
      css: "form { display: grid; gap: .5rem; max-width: 20rem; font-family: system-ui; }\n[role=alert] { color: #a8261b; margin: 0; }",
      js: 'const form = document.querySelector("#signup");\nconst err = document.querySelector("#email-error");\nform.addEventListener("submit", (e) => {\n  e.preventDefault();\n  const ok = form.email.checkValidity();\n  err.hidden = ok;\n  if (ok) console.log("Valid:", form.email.value);\n});',
    },
  ],
};

export function mount(root, { store }) {
  root.innerHTML = `
    <div class="segmented lab-mode" role="group" aria-label="Lab mode">
      <button type="button" data-mode="play" aria-pressed="true">Playground</button>
      <button type="button" data-mode="guided" aria-pressed="false">Guided exercises</button>
    </div>
    <div data-play></div>
    <div data-guided hidden></div>`;
  const play = $("[data-play]", root);
  const guided = $("[data-guided]", root);
  let lang = store.get().labs.code?.lang || "javascript";
  let stopPreview = null;
  let stopWatching = null;

  function drawPlay() {
    stopPreview?.();
    stopWatching?.();
    const saved = store.get().labs.code?.drafts?.[lang];
    const ex = EXAMPLES[lang];
    play.innerHTML = `
      <div class="lab-toolbar">
        <label class="field inline"><span>Language</span><select data-lang>
          <option value="javascript"${lang === "javascript" ? " selected" : ""}>JavaScript</option>
          <option value="python"${lang === "python" ? " selected" : ""}>Python 3 (Pyodide)</option>
          <option value="web"${lang === "web" ? " selected" : ""}>Web (HTML + CSS + JS)</option>
        </select></label>
        <label class="field inline"><span>Example</span><select data-example><option value="">Choose an example…</option>${ex.map((e, i) => `<option value="${i}">${esc(e.title)}</option>`).join("")}</select></label>
        <span class="spacer"></span>
        <button class="btn btn-primary btn-sm" type="button" data-run>${icon.play} Run <kbd class="kbd-hint">Ctrl ↵</kbd></button>
        <button class="btn btn-ghost btn-sm" type="button" data-clear>${icon.reset} Reset</button>
      </div>
      ${
        lang === "web"
          ? `<div class="web-editors">
              <div class="web-tabs" role="tablist" aria-label="Files">${["html", "css", "js"].map((f, i) => `<button role="tab" type="button" aria-selected="${i === 0}" data-file="${f}" id="wt-${f}" aria-controls="wp-${f}">${f.toUpperCase()}</button>`).join("")}</div>
              ${["html", "css", "js"].map((f, i) => `<div role="tabpanel" id="wp-${f}" aria-labelledby="wt-${f}" ${i ? "hidden" : ""}>${editorHtml({ id: `lab-${f}`, language: f === "js" ? "javascript" : f, value: (saved && saved[f]) ?? ex[0][f], rows: 14 })}</div>`).join("")}
            </div>
            <div class="preview-wrap"><p class="label">Live preview (sandboxed)</p><iframe class="preview tall" title="Preview" data-preview></iframe></div>`
          : editorHtml({ id: "lab-code", language: lang, value: saved ?? ex[0].code, rows: 16 })
      }
      <div class="console-wrap"><p class="label">Console</p><pre class="console" data-console aria-live="polite"><span class="muted">Press Run to execute your code.</span></pre></div>
      <p class="small muted">${lang === "python" ? "Python runs in your browser via Pyodide. The first run downloads the runtime (about 10 MB). <code>input()</code> isn't available." : lang === "web" ? "The preview is an isolated sandbox: it can't access this page, your cookies or the network." : "JavaScript runs in an isolated Web Worker without the DOM or network access. Runs stop after 3 seconds."}</p>`;

    const editors = lang === "web" ? Object.fromEntries(["html", "css", "js"].map((f) => [f, mountEditor($(`#wp-${f} .editor`, play))])) : { code: mountEditor($(".editor", play)) };
    const consoleEl = $("[data-console]", play);
    const edits = trackEdits(draftTimes(store.get().labs.code)[lang]);
    let applying = false; // showing a draft from elsewhere is not an edit
    const save = () => {
      if (applying) return;
      const code = store.get().labs.code;
      const drafts = { ...(code?.drafts || {}) };
      drafts[lang] = lang === "web" ? { html: editors.html.get(), css: editors.css.get(), js: editors.js.get() } : editors.code.get();
      const times = draftTimes(code);
      const at = Math.max(Date.now(), (times[lang] || 0) + 1);
      store.saveLab("code", { lang, drafts, draftAt: { ...times, [lang]: at } });
      edits.saved(at);
    };
    // Show a newer draft from another device, unless this one has been edited here.
    stopWatching = store.onIncoming(({ labs }, how) => {
      const draft = labs.code?.drafts?.[lang];
      if (draft == null || edits.judge(draftTimes(labs.code)[lang], how) !== "take") return;
      applying = true;
      if (lang === "web") Object.entries(editors).forEach(([f, ed]) => ed.set(draft[f] ?? ""));
      else editors.code.set(String(draft));
      applying = false;
    });
    Object.values(editors).forEach((ed) => ed.onChange(save));

    const run = async () => {
      consoleEl.textContent = "Running…";
      if (lang === "javascript") {
        const { runJavaScript } = await import("../runners/js-runner.js");
        const r = await runJavaScript(editors.code.get());
        consoleEl.innerHTML = `${r.output ? esc(r.output) : ""}${r.error ? `${r.output ? "\n" : ""}<span class="err-text">${esc(r.error)}</span>` : ""}` || '<span class="muted">(nothing printed)</span>';
      } else if (lang === "python") {
        const { runPython } = await import("../runners/python-runner.js");
        consoleEl.textContent = "Starting Python… (first run downloads the runtime)";
        const r = await runPython(editors.code.get());
        consoleEl.innerHTML = `${r.output ? esc(r.output) : ""}${r.error ? `<span class="err-text">${esc(r.error)}</span>` : ""}` || '<span class="muted">(nothing printed)</span>';
      } else {
        const { previewDocument, mountPreview } = await import("../runners/web-runner.js");
        stopPreview?.();
        consoleEl.textContent = "";
        stopPreview = mountPreview($("[data-preview]", play), previewDocument(editors.html.get(), { css: editors.css.get(), js: editors.js.get() }), (kind, text) => {
          consoleEl.insertAdjacentHTML("beforeend", `<span class="${kind === "error" ? "err-text" : ""}">${esc(text)}</span>\n`);
        });
      }
    };
    $("[data-run]", play).addEventListener("click", run);
    play.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        run();
      }
    });
    $("[data-lang]", play).addEventListener("change", (e) => {
      lang = e.target.value;
      const code = store.get().labs.code || {};
      store.saveLab("code", { ...code, lang, draftAt: draftTimes(code) });
      drawPlay();
    });
    $("[data-example]", play).addEventListener("change", (e) => {
      const item = ex[Number(e.target.value)];
      if (!item) return;
      if (lang === "web") ["html", "css", "js"].forEach((f) => editors[f].set(item[f]));
      else editors.code.set(item.code);
      e.target.value = "";
    });
    $("[data-clear]", play).addEventListener("click", () => {
      if (lang === "web") ["html", "css", "js"].forEach((f) => editors[f].set(ex[0][f]));
      else editors.code.set(ex[0].code);
    });
    $$('[role="tab"]', play).forEach((t) =>
      t.addEventListener("click", () => {
        $$('[role="tab"]', play).forEach((x) => {
          x.setAttribute("aria-selected", String(x === t));
          $(`#${x.getAttribute("aria-controls")}`, play).hidden = x !== t;
        });
      }),
    );
    if (lang === "web") run();
  }

  function drawGuided() {
    const done = store.get().labs.codeGuided?.passed || {};
    guided.innerHTML = `<p class="muted">Short exercises with automatic tests. Each one practises a single idea.</p>
      <div class="guided-list">${GUIDED.map((g, i) => `<details class="guided"${i === 0 ? " open" : ""}><summary><span class="tick${done[g.id] ? " is-done" : ""}" aria-hidden="true">${done[g.id] ? icon.check : ""}</span><span><strong>${esc(g.title)}</strong><span class="muted small"> · ${esc(g.language)} · ${esc(g.level)}</span></span></summary><div data-g="${g.id}"></div></details>`).join("")}</div>`;
    $$("details.guided", guided).forEach((d) => {
      const mountIt = () => {
        const host = $("[data-g]", d);
        if (host.dataset.mounted) return;
        host.dataset.mounted = "1";
        const g = GUIDED.find((x) => x.id === host.dataset.g);
        host.innerHTML = exerciseHtml(g, `g-${g.id}`);
        mountExercise(g, host.firstElementChild, {
          onResult: (passed) => {
            if (!passed) return;
            const lab = store.get().labs.codeGuided || {};
            store.saveLab("codeGuided", { passed: { ...(lab.passed || {}), [g.id]: true } });
            store.recordPractice({ kind: "lab", ref: g.id, label: `Code Lab: ${g.title}`, passed: true });
            const tick = $(".tick", d);
            tick.classList.add("is-done");
            tick.innerHTML = icon.check;
          },
        });
      };
      if (d.open) mountIt();
      d.addEventListener("toggle", () => d.open && mountIt());
    });
  }

  root.addEventListener("click", (e) => {
    const m = e.target.closest("[data-mode]");
    if (!m) return;
    $$("[data-mode]", root).forEach((b) => b.setAttribute("aria-pressed", String(b === m)));
    play.hidden = m.dataset.mode !== "play";
    guided.hidden = m.dataset.mode !== "guided";
    if (!guided.hidden && !guided.innerHTML) drawGuided();
  });
  drawPlay();
  return () => {
    stopPreview?.();
    stopWatching?.();
  };
}
