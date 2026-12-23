/*
 * Interactive lesson exercises: runnable code (JS / Python / SQL / HTML),
 * ordering, matching, classifying, predicting output, reflection and lab links.
 */
import { openNote } from "../core/open-edits.js";
import { $, $$, esc, icon, plural, toast } from "../core/dom.js";
import { markdown, inline, plainText, renderCode } from "../core/markdown.js";
import { explainError } from "../core/explain-error.js";
import { draft } from "../core/practice-drafts.js";
import * as account from "../services/account.js";
import { editorHtml, mountEditor, runKeys, isMac, LANG_LABEL } from "./editor.js";
import { questionHtml, wireQuestions, readResponse, showFeedback } from "./questions.js";
import { shuffleSeeded, hashString, normalizeText } from "../core/scoring.js";
import { gradeRun, compareSqlResults, runHtmlChecks } from "../core/harness.js";
import { EXERCISE_LAB_ROUTE, LAB_BY_ID } from "../labs/registry.js";

const KIND = { code: "Code exercise", order: "Ordering", match: "Matching", classify: "Classifying", predict: "Predict the output", reflect: "Reflection", lab: "Lab activity" };

/** Languages whose runtime is downloaded the first time it is needed. */
const DOWNLOAD = { python: "Python", sql: "the SQL engine" };

export function exerciseHtml(ex, key) {
  const kind = `${KIND[ex.type] || "Exercise"}${ex.language ? ` in ${LANG_LABEL[ex.language] || ex.language}` : ""}`;
  const head = `<header class="ex-head"><h2 class="ex-title">${esc(ex.title)}</h2><p class="ex-kind">${esc(kind)}</p><div class="prose ex-prompt">${markdown(ex.prompt)}</div></header>`;
  let body = "";
  switch (ex.type) {
    case "code":
      body = `
        ${editorHtml({ id: `${key}-editor`, language: ex.language, value: ex.starter, label: `Your code for ${ex.title}`, rows: Math.min(22, Math.max(8, ex.starter.split("\n").length + 3)), tools: true })}
        <div class="ex-toolbar">
          <button class="btn" type="button" data-run>${icon.play} <span>${ex.language === "html" ? "Preview and check" : "Run and check"}</span> ${runKeys()}</button>
          <button class="btn btn-outline" type="button" data-stop hidden>Stop</button>
          ${ex.hints?.length ? `<button class="btn btn-ghost" type="button" data-hint>Hint <span class="muted" data-hint-count>(${ex.hints.length})</span></button>` : ""}
          <span class="spacer"></span>
          <button class="btn btn-ghost" type="button" data-reset>${icon.reset} Reset</button>
          <button class="btn btn-ghost" type="button" data-solution aria-expanded="false">Solution</button>
        </div>
        ${DOWNLOAD[ex.language] ? `<p class="small muted ex-runtime" data-runtime></p>` : ""}
        <div class="ex-hints" data-hints role="status"></div>
        <div class="ex-solution" data-solution-panel tabindex="-1" role="group" aria-label="Solution" hidden></div>
        ${ex.language === "html" ? `<div class="preview-wrap"><p class="ex-sub">Preview</p><iframe class="preview" title="Preview of your HTML" data-preview></iframe></div>` : ""}
        <p class="sr-only" role="status" data-say></p>
        <div class="ex-output" data-output hidden></div>`;
      break;
    case "order":
      body = `<form data-exform>${questionHtml({ type: "order", prompt: "Arrange the items:", items: ex.items, explain: ex.explain }, `${key}-o`, { mode: "exercise" })}<div class="actions"><button class="btn" type="submit">Check order</button></div></form>`;
      break;
    case "match": {
      const rights = shuffleSeeded(ex.pairs.map((p) => p[1]), hashString(key));
      body = `<form data-exform class="match-grid">${ex.pairs
        .map(
          ([left], i) => `<div class="match-row" data-i="${i}"><span class="match-left">${inline(left)}</span><label class="sr-only" for="${key}-m${i}">Match for ${esc(plainText(left))}</label><select id="${key}-m${i}"><option value="">Choose…</option>${rights.map((r) => `<option value="${esc(r)}">${esc(plainText(r))}</option>`).join("")}</select><span class="match-mark"></span></div>`,
        )
        .join("")}<div class="actions"><button class="btn" type="submit">Check matches</button><button class="btn btn-ghost" type="button" data-answers hidden>Show the answers</button></div></form><div class="q-feedback" data-fb hidden aria-live="polite"></div>`;
      break;
    }
    case "classify": {
      const items = shuffleSeeded(ex.items, hashString(key));
      body = `<form data-exform class="classify-list">${items
        .map(
          (it, i) => `<div class="match-row" data-cat="${esc(it.category)}"><span class="match-left">${inline(it.text)}</span><label class="sr-only" for="${key}-c${i}">Category for ${esc(plainText(it.text))}</label><select id="${key}-c${i}"><option value="">Choose…</option>${ex.categories.map((c) => `<option value="${esc(c)}">${esc(c)}</option>`).join("")}</select><span class="match-mark"></span></div>`,
        )
        .join("")}<div class="actions"><button class="btn" type="submit">Check</button><button class="btn btn-ghost" type="button" data-answers hidden>Show the answers</button></div></form><div class="q-feedback" data-fb hidden aria-live="polite"></div>`;
      break;
    }
    case "predict":
      body = `${renderCode(ex.code, ex.language)}<form data-exform class="predict-row"><label class="field"><span>What does it print?</span><textarea rows="2" name="prediction" spellcheck="false" class="mono" ></textarea></label><button class="btn" type="submit">Check</button></form><div class="q-feedback" data-fb hidden aria-live="polite"></div>`;
      break;
    case "reflect":
      body = `<form data-exform><label class="field"><span>Your response</span><textarea name="reflection" rows="6" data-reflection></textarea><span class="hint">Saved to your notes for this lesson.</span></label><div class="actions"><button class="btn" type="submit">Save and compare</button></div></form><div class="q-feedback is-model" data-fb hidden aria-live="polite"></div>`;
      break;
    case "lab": {
      const route = EXERCISE_LAB_ROUTE[ex.lab];
      const labId = route ? route.split("/")[2].split("?")[0] : null;
      body = `${ex.task ? `<div class="prose">${markdown(ex.task)}</div>` : ""}<div class="actions"><a class="btn" href="${esc(route || "#/labs")}" data-lab-open>${icon.flask} Open the ${esc(LAB_BY_ID.get(labId)?.title || "labs")}</a><button class="btn btn-ghost" type="button" data-lab-done>I've tried it</button></div>`;
      break;
    }
  }
  return `<section class="exercise" data-exercise="${esc(key)}" aria-label="Exercise: ${esc(ex.title)}">${head}${body}</section>`;
}

const consoleHtml = (text) => `<pre class="console" tabindex="0" role="region" aria-label="Output">${text ? esc(text) : '<span class="muted">(nothing printed)</span>'}</pre>`;

/** A string that holds JSON is easier to compare without its escaping. */
function readable(value) {
  if (!/^"[[{]/.test(value)) return value;
  try {
    const text = JSON.parse(value);
    JSON.parse(text);
    return text;
  } catch {
    return value;
  }
}

/** One test: what was asked, and when it failed, what came back. */
function testHtml(r, ran, check) {
  const state = !ran ? "skip" : r.ok ? "ok" : "no";
  const word = { ok: "Passed", no: "Not yet", skip: "Not run" }[state];
  const detail =
    state !== "no"
      ? ""
      : r.call
        ? `<dl class="test-diff"><div><dt>Checked</dt><dd><code>${esc(r.call)}</code></dd></div><div><dt>Expected</dt><dd><code>${esc(readable(r.expected))}</code></dd></div><div><dt>Your code gave</dt><dd><code>${esc(readable(r.actual))}</code></dd></div></dl>`
        : r.error
          ? `<p class="test-err"><code>${esc(r.error)}</code></p>`
          : check
            ? `<details class="test-more"><summary>See the check</summary><p>This has to come out true:</p><code>${esc(check)}</code></details>`
            : "";
  return `<li class="${state}"><span class="test-mark" aria-hidden="true">${{ ok: "✓", no: "✗", skip: "–" }[state]}</span><div><p>${esc(r.name)} <span class="test-word">${word}</span></p>${detail}</div></li>`;
}

function outputDiff(expected, got) {
  return `<div class="out-pair"><div><p class="ex-sub">Expected output</p>${consoleHtml(expected)}</div><div><p class="ex-sub">Your output</p>${consoleHtml(got)}</div></div>`;
}

/** Heading, message and details for a graded run. Returns { ok, title, html }. */
function describeRun(ex, r) {
  const n = r.results.length;
  const right = r.results.filter((t) => t.ok).length;
  const title = r.passed ? (n ? `${n === 1 ? "The check" : `All ${n} checks`} passed` : "Correct: the output matches") : r.timedOut ? "Stopped: it ran for too long" : r.error ? "Your code stopped with an error" : n && right < n ? `${right} of ${n} checks passed` : "The output doesn't match yet";
  const help = r.error && !r.timedOut && explainError(r.error, ex.language);
  const html = `
    ${r.timedOut ? `<p>${esc(r.error)}</p>` : r.error ? `<pre class="console is-error" tabindex="0" role="region" aria-label="Error message">${esc(r.error)}</pre>${help ? `<p>${esc(help)}</p>` : ""}` : ""}
    ${r.error && r.line ? `<p><button class="btn btn-outline btn-sm" type="button" data-line="${r.line}">Go to line ${r.line}</button></p>` : ""}
    ${n ? `<ul class="test-list">${r.results.map((t, i) => testHtml(t, r.ran, ex.tests[i]?.check)).join("")}</ul>` : ""}
    ${r.outputOk === false && r.ran ? outputDiff(ex.expectedOutput, r.output) : r.output || !n ? `<p class="ex-sub">Output</p>${consoleHtml(r.output)}` : ""}`;
  return { ok: r.passed, title, html };
}

/** A query result as a table. `limit` rows at most are drawn. */
export function sqlTable(res, { empty = "No rows returned.", limit = 100 } = {}) {
  if (!res) return `<p class="muted small">${esc(empty)}</p>`;
  const n = res.values.length;
  return `<div class="table-wrap" tabindex="0" role="region" aria-label="Query result"><table class="sql-table"><thead><tr>${res.columns.map((c) => `<th scope="col">${esc(c)}</th>`).join("")}</tr></thead><tbody>${res.values
    .slice(0, limit)
    .map((r) => `<tr>${r.map((v) => `<td>${v === null ? '<span class="muted">NULL</span>' : esc(v)}</td>`).join("")}</tr>`)
    .join("")}</tbody></table></div><p class="small muted">${n > limit ? `Showing ${limit} of ${n} rows` : plural(n, "row")}</p>`;
}

/* Each takes the code and { signal, onStart } and resolves with
   { ok, title, html }, { cancelled } or { unavailable, error }. */
const RUN = {
  async javascript(ex, code, opts) {
    const { runJavaScript } = await import("../runners/js-runner.js");
    const r = await runJavaScript(code, ex.tests || [], opts);
    return r.cancelled || r.unavailable ? r : { ...describeRun(ex, gradeRun(ex, r)), line: r.line };
  },
  async python(ex, code, opts) {
    const { runPython } = await import("../runners/python-runner.js");
    const r = await runPython(code, ex.tests || [], opts);
    return r.cancelled || r.unavailable ? r : { ...describeRun(ex, gradeRun(ex, r)), line: r.line };
  },
  async sql(ex, code, opts) {
    const { runSql } = await import("../runners/sql-runner.js");
    const { mine, ref, ...r } = await runSql({ dataset: ex.dataset, script: code, reference: ex.solution, verify: ex.verify, ...opts });
    if (r.cancelled || r.unavailable) return { ...r, error: mine.error };
    if (mine.error) {
      const help = explainError(mine.error, "sql");
      return { ok: false, title: r.timedOut ? "Stopped: it ran for too long" : "SQLite couldn't run that", html: r.timedOut ? `<p>${esc(mine.error)}</p>` : `<pre class="console is-error" tabindex="0" role="region" aria-label="Error message">${esc(mine.error)}</pre>${help ? `<p>${esc(help)}</p>` : ""}` };
    }
    const want = ref?.result || { columns: [], values: [] };
    const cmp = compareSqlResults(mine.result, want, !!ex.orderMatters);
    return {
      ok: cmp.ok,
      title: cmp.ok ? "Correct: your result matches" : "Not matching yet",
      html: `${cmp.ok ? "" : `<p>${esc(cmp.reason)}</p>`}<p class="ex-sub">${ex.verify ? "The table after your statements" : "Your result"}</p>${sqlTable(mine.result)}${cmp.ok || !want.columns.length ? "" : `<details class="ex-expected"><summary>Show the expected result</summary>${sqlTable(want)}</details>`}`,
    };
  },
};

function mountCode(ex, el, onResult) {
  const out = $("[data-output]", el);
  const runBtn = $("[data-run]", el);
  const runLabel = $("span", runBtn);
  const runText = runLabel.textContent;
  const stopBtn = $("[data-stop]", el);
  const say = (text) => ($("[data-say]", el).textContent = text);
  const runtimeNote = $("[data-runtime]", el);
  const saved = draft(`code:${el.dataset.exercise}:${hashString(ex.prompt + ex.starter)}`, { owner: account.currentUser()?.uid });
  let running = null; // the AbortController of the run in progress
  let gone = false;
  let previewStop = null;

  const editor = mountEditor($(".editor", el), { onRun: () => run() });
  const kept = saved.read();
  if (typeof kept === "string" && kept !== ex.starter) editor.set(kept);
  editor.onChange((code) => (code === ex.starter ? saved.clear() : saved.write(code)));

  /* What has to be downloaded, whether it has been, and what works without it. */
  const showRuntime = async () => {
    if (!runtimeNote) return;
    const loaded = ex.language === "python" ? (await import("../runners/python-runner.js")).pythonHasLoaded() : (await import("../runners/sql-runner.js")).sqlIsReady();
    const name = DOWNLOAD[ex.language];
    runtimeNote.hidden = loaded;
    runtimeNote.textContent = navigator.onLine === false ? `You are offline. This exercise needs ${name}, which may not be on this device yet. JavaScript and HTML exercises, reading and quizzes still work.` : ex.language === "python" ? "Runs in your browser. Python is downloaded the first time (about 6 MB)." : "Runs in your browser. The SQL engine is downloaded the first time (about 300 KB).";
  };
  showRuntime().catch(() => {});
  addEventListener("online", showRuntime);
  addEventListener("offline", showRuntime);
  if (ex.language === "python") import("../runners/python-runner.js").then((m) => m.warmPython()?.then(showRuntime)).catch(() => {});

  function show({ ok, title, html, line = null, state = ok ? "is-ok" : "is-no" }) {
    out.hidden = false;
    out.className = `ex-output ${state}`;
    out.innerHTML = `<p class="fb-title">${ok ? icon.check : ""} ${esc(title)}</p>${html}`;
    editor.markError(ok ? null : line);
    say(title);
  }

  /** HTML is checked at once from its structure; the preview only shows it. */
  async function runHtml(code) {
    const { previewDocument, mountPreview } = await import("../runners/web-runner.js");
    if (gone) return null;
    previewStop?.();
    const logs = [];
    const results = runHtmlChecks(new DOMParser().parseFromString(code, "text/html"), ex.checks);
    const passed = results.every((r) => r.ok);
    const right = results.filter((r) => r.ok).length;
    previewStop = mountPreview($("[data-preview]", el), previewDocument(code), (kind, text) => {
      logs.push(`${kind === "log" ? "" : `${kind}: `}${text}`);
      const box = $("[data-page-log]", out);
      if (!box) return;
      box.hidden = false;
      $("pre", box).textContent = logs.slice(-200).join("\n");
    });
    return {
      ok: passed,
      title: passed ? `All ${plural(results.length, "check")} passed` : `${right} of ${results.length} checks passed`,
      html: `<ul class="test-list">${results.map((r) => testHtml(r, true)).join("")}</ul><p class="small muted">The checks read your HTML's structure. Use the preview to judge how it looks.</p><div data-page-log hidden><p class="ex-sub">Messages from your page</p>${consoleHtml("")}</div>`,
    };
  }

  async function run() {
    if (running) return;
    const ctl = (running = new AbortController());
    runBtn.setAttribute("aria-disabled", "true"); // not `disabled`, which would drop keyboard focus
    out.classList.add("is-stale");
    const status = (text) => {
      if (!running || gone) return;
      runLabel.textContent = text;
      say(text);
      stopBtn.hidden = false;
    };
    // Most runs finish at once; only a slower one needs a status and a Stop button.
    const slow = setTimeout(() => status(DOWNLOAD[ex.language] && !started ? `Getting ${DOWNLOAD[ex.language]} ready…` : "Running…"), 350);
    let started = !DOWNLOAD[ex.language];
    const onStart = () => {
      started = true;
      if (!stopBtn.hidden) status("Running…");
    };
    let r;
    try {
      r = ex.language === "html" ? await runHtml(editor.get()) : await RUN[ex.language](ex, editor.get(), { signal: ctl.signal, onStart });
    } catch {
      r = { unavailable: true, error: "Part of the page didn't load. Check your connection and try again." };
    }
    clearTimeout(slow);
    running = null;
    if (gone || !r) return;
    if (document.activeElement === stopBtn) runBtn.focus({ preventScroll: true });
    stopBtn.hidden = true;
    runBtn.removeAttribute("aria-disabled");
    runLabel.textContent = runText;
    showRuntime().catch(() => {});
    // A stop or a failed download says nothing about the code, so it isn't an attempt.
    if (r.cancelled) return show({ title: "Stopped", html: "<p>Your code is still here. Run it again when you are ready.</p>", state: "" });
    if (r.unavailable) return show({ title: "Couldn't run it", html: `<p>${esc(r.error)}</p><p>Your code is kept, and it doesn't count as an attempt.${DOWNLOAD[ex.language] ? " JavaScript and HTML exercises, reading and quizzes don't need this download." : ""}</p><button class="btn btn-outline btn-sm" type="button" data-again>Try again</button>`, state: "" });
    show(r);
    onResult?.(r.ok);
  }

  runBtn.addEventListener("click", run);
  stopBtn.addEventListener("click", () => running?.abort());
  out.addEventListener("click", (e) => {
    const line = e.target.closest("[data-line]");
    if (line) editor.goToLine(Number(line.dataset.line));
    if (e.target.closest("[data-again]")) {
      runBtn.focus();
      run();
    }
  });
  $("[data-reset]", el).addEventListener("click", () => {
    if (editor.get() === ex.starter) return toast("This is already the starting code.");
    editor.replace(ex.starter);
    out.hidden = true;
    toast(`Back to the starting code. ${isMac() ? "Cmd" : "Ctrl"}+Z in the editor undoes this.`);
  });

  /* Hints one at a time, then the solution, which never overwrites work unasked. */
  let hintIndex = 0;
  const hintBtn = $("[data-hint]", el);
  hintBtn?.addEventListener("click", () => {
    if (hintIndex >= ex.hints.length) return;
    $("[data-hints]", el).insertAdjacentHTML("beforeend", `<div class="notice"><p><strong>Hint ${hintIndex + 1}:</strong> ${inline(ex.hints[hintIndex])}</p></div>`);
    hintIndex++;
    $("[data-hint-count]", el).textContent = hintIndex < ex.hints.length ? `(${ex.hints.length - hintIndex} left)` : "(all shown)";
    if (hintIndex >= ex.hints.length) hintBtn.setAttribute("aria-disabled", "true");
  });
  const solutionBtn = $("[data-solution]", el);
  const panel = $("[data-solution-panel]", el);
  const revealSolution = () => {
    panel.innerHTML = `<p class="ex-sub">One solution</p>${renderCode(ex.solution, ex.language)}<p class="small">Try to say what each line does before you use it.</p><button class="btn btn-outline btn-sm" type="button" data-use>Put it in the editor</button>`;
  };
  solutionBtn.addEventListener("click", () => {
    panel.hidden = !panel.hidden;
    solutionBtn.setAttribute("aria-expanded", String(!panel.hidden));
    if (panel.hidden) return;
    const left = (ex.hints?.length || 0) - hintIndex;
    if (left > 0 && !panel.querySelector("[data-use]")) panel.innerHTML = `<p>There ${left === 1 ? "is 1 hint" : `are ${left} hints`} you haven't seen. A hint keeps the last step for you.</p><div class="actions"><button class="btn btn-outline btn-sm" type="button" data-take-hint>Show a hint</button><button class="btn btn-ghost btn-sm" type="button" data-reveal>Show the solution</button></div>`;
    else revealSolution();
    panel.focus({ preventScroll: true });
  });
  panel.addEventListener("click", (e) => {
    if (e.target.closest("[data-take-hint]")) {
      panel.hidden = true;
      solutionBtn.setAttribute("aria-expanded", "false");
      hintBtn.click();
      hintBtn.focus();
    } else if (e.target.closest("[data-reveal]")) {
      revealSolution();
      panel.focus({ preventScroll: true });
    } else if (e.target.closest("[data-use]")) {
      editor.replace(ex.solution);
      toast(`The solution is in the editor. ${isMac() ? "Cmd" : "Ctrl"}+Z there brings your code back.`);
    }
  });

  return () => {
    gone = true;
    running?.abort();
    previewStop?.();
    editor.destroy();
    removeEventListener("online", showRuntime);
    removeEventListener("offline", showRuntime);
  };
}

/**
 * Wire an exercise. `onResult(passed)` is called after each graded attempt.
 * `notes` = { read, write, onIncoming } for reflections. Returns a cleanup function.
 */
export function mountExercise(ex, el, { onResult, notes } = {}) {
  const cleanups = [];
  if (ex.type === "code") cleanups.push(mountCode(ex, el, onResult));

  if (ex.type === "order") {
    wireQuestions(el);
    const q = { type: "order", prompt: "", items: ex.items, explain: ex.explain };
    $("[data-exform]", el).addEventListener("submit", (e) => {
      e.preventDefault();
      const qel = $(".question", el);
      const r = showFeedback(q, qel, readResponse(q, qel));
      if (r.answered) onResult?.(!!r.correct);
    });
  }

  if (ex.type === "match" || ex.type === "classify") {
    const form = $("[data-exform]", el);
    const fb = $("[data-fb]", el);
    const answersBtn = $("[data-answers]", el);
    const rows = $$(".match-row", el);
    const want = (row) => (ex.type === "match" ? ex.pairs[Number(row.dataset.i)][1] : row.dataset.cat);
    const mark = (row) => {
      const got = $("select", row).value;
      const ok = got === want(row);
      row.classList.toggle("is-ok", ok);
      row.classList.toggle("is-no", !ok && !!got);
      $(".match-mark", row).textContent = got ? (ok ? "✓ Right" : "✗ Not this one") : "";
      return ok;
    };
    const show = (ok, html) => {
      fb.hidden = false;
      fb.className = `q-feedback ${ok ? "is-ok" : "is-no"}`;
      fb.innerHTML = html;
    };
    form.addEventListener("change", (e) => {
      const row = e.target.closest(".match-row");
      row.classList.remove("is-ok", "is-no");
      $(".match-mark", row).textContent = "";
      fb.hidden = true;
    });
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const empty = rows.filter((row) => !$("select", row).value);
      if (empty.length === rows.length) {
        fb.hidden = false;
        fb.className = "q-feedback is-empty";
        fb.innerHTML = "<p>Choose an answer for at least one row first.</p>";
        return;
      }
      const right = rows.map(mark).filter(Boolean).length;
      const all = right === rows.length;
      const wrong = rows.length - right - empty.length;
      const next = [wrong && `Change the ${wrong === 1 ? "row" : "rows"} marked ✗.`, empty.length && `${plural(empty.length, "row")} still ${empty.length === 1 ? "needs" : "need"} an answer.`].filter(Boolean).join(" ");
      show(all, `<p class="fb-title">${all ? `${icon.check} All correct` : `${right} of ${rows.length} correct`}</p>${all ? `<div class="prose small">${markdown(ex.explain)}</div>` : `<p>${next}</p>`}`);
      answersBtn.hidden = all;
      onResult?.(all);
    });
    answersBtn.addEventListener("click", () => {
      rows.forEach((row) => {
        $("select", row).value = want(row);
        mark(row);
      });
      answersBtn.hidden = true;
      show(true, `<p class="fb-title">The answers</p><div class="prose small">${markdown(ex.explain)}</div>`);
      $("select", rows[0]).focus();
    });
  }

  if (ex.type === "predict") {
    $("[data-exform]", el).addEventListener("input", () => ($("[data-fb]", el).hidden = true));
    $("[data-exform]", el).addEventListener("submit", (e) => {
      e.preventDefault();
      const got = e.target.prediction.value;
      const norm = (s) => normalizeText(String(s).replace(/\s*\n\s*/g, "\n"));
      const ok = ex.accept.some((a) => norm(a) === norm(got));
      const fb = $("[data-fb]", el);
      fb.hidden = false;
      if (!got.trim()) {
        fb.className = "q-feedback is-empty";
        fb.innerHTML = "<p>Write what you think it prints first.</p>";
        return;
      }
      fb.className = `q-feedback ${ok ? "is-ok" : "is-no"}`;
      fb.innerHTML = `<p class="fb-title">${ok ? `${icon.check} Correct` : "Not quite"}</p>${ok ? "" : `<p class="small">It prints:</p><pre class="console">${esc(ex.accept[0])}</pre>`}<div class="prose small">${markdown(ex.explain)}</div>`;
      onResult?.(ok);
    });
  }

  if (ex.type === "reflect") {
    const ta = $("[data-reflection]", el);
    if (notes) ta.value = notes.read()?.text || "";
    const open = notes && openNote(notes, ta, { autosave: false });
    if (open) cleanups.push(notes.onIncoming(open.incoming));
    // Kept in this tab until it's saved, so leaving the page doesn't lose it.
    const unsaved = draft(`reflection:${el.dataset.exercise}`, { owner: account.currentUser()?.uid });
    ta.value = unsaved.read()?.text || ta.value;
    ta.addEventListener("input", () => unsaved.write({ text: ta.value }));
    $("[data-exform]", el).addEventListener("submit", (e) => {
      e.preventDefault();
      if (ta.value.trim().length < 20) {
        const fb = $("[data-fb]", el);
        fb.hidden = false;
        fb.innerHTML = `<p>Write a few sentences first. Putting it into words is the exercise.</p>`;
        return;
      }
      open?.save();
      unsaved.clear();
      const fb = $("[data-fb]", el);
      fb.hidden = false;
      fb.innerHTML = `<p class="fb-title">What a strong response covers</p><div class="prose small">${markdown(ex.guidance)}</div>${ex.modelAnswer ? `<details><summary>Example response</summary><div class="prose small">${markdown(ex.modelAnswer)}</div></details>` : ""}`;
      onResult?.(true);
    });
  }

  if (ex.type === "lab") {
    $("[data-lab-done]", el).addEventListener("click", (e) => {
      if (e.currentTarget.getAttribute("aria-disabled")) return;
      e.currentTarget.textContent = "Marked as tried";
      e.currentTarget.setAttribute("aria-disabled", "true");
      onResult?.(true);
    });
  }

  return () => cleanups.forEach((fn) => fn());
}
