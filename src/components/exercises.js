/*
 * Interactive lesson exercises: runnable code (JS / Python / SQL / HTML),
 * ordering, matching, classifying, predicting output, reflection and lab links.
 */
import { openNote } from "../core/open-edits.js";
import { $, esc, icon } from "../core/dom.js";
import { markdown, inline, renderCode } from "../core/markdown.js";
import { editorHtml, mountEditor } from "./editor.js";
import { questionHtml, wireQuestions, readResponse, showFeedback } from "./questions.js";
import { shuffleSeeded, hashString, normalizeText } from "../core/scoring.js";
import { gradeRun, compareSqlResults, runHtmlChecks } from "../core/harness.js";
import { EXERCISE_LAB_ROUTE, LAB_BY_ID } from "../labs/registry.js";

const KIND = { code: "Code exercise", order: "Ordering", match: "Matching", classify: "Classifying", predict: "Predict the output", reflect: "Reflection", lab: "Lab activity" };

export function exerciseHtml(ex, key) {
  const head = `<header class="ex-head"><p class="label"><span class="star" aria-hidden="true"></span>${esc(KIND[ex.type] || "Exercise")}${ex.language ? ` · ${esc(ex.language)}` : ""}</p><h2 class="ex-title">${esc(ex.title)}</h2><div class="prose ex-prompt">${markdown(ex.prompt)}</div></header>`;
  let body = "";
  switch (ex.type) {
    case "code":
      body = `
        ${editorHtml({ id: `${key}-editor`, language: ex.language, value: ex.starter, rows: Math.min(22, Math.max(8, ex.starter.split("\n").length + 3)) })}
        <div class="ex-toolbar">
          <button class="btn btn-primary btn-sm" type="button" data-run>${icon.play} ${ex.language === "html" ? "Preview & check" : "Run & check"}</button>
          <button class="btn btn-ghost btn-sm" type="button" data-reset>${icon.reset} Reset</button>
          ${ex.hints?.length ? `<button class="btn btn-ghost btn-sm" type="button" data-hint>Hint <span class="muted" data-hint-count>(${ex.hints.length})</span></button>` : ""}
          <span class="spacer"></span>
          <button class="btn btn-ghost btn-sm" type="button" data-solution>Show a solution</button>
        </div>
        <div class="ex-hints" data-hints></div>
        ${ex.language === "html" ? `<div class="preview-wrap"><p class="label">Preview (sandboxed)</p><iframe class="preview" title="Preview of your HTML" data-preview></iframe></div>` : ""}
        <div class="ex-output" data-output hidden></div>`;
      break;
    case "order":
      body = `<form data-exform>${questionHtml({ type: "order", prompt: "Arrange the items:", items: ex.items, explain: ex.explain }, `${key}-o`)}<div class="actions"><button class="btn btn-sm" type="submit">Check order</button></div></form>`;
      break;
    case "match": {
      const rights = shuffleSeeded(ex.pairs.map((p) => p[1]), hashString(key));
      body = `<form data-exform class="match-grid">${ex.pairs
        .map(
          ([left], i) => `<div class="match-row" data-i="${i}"><span class="match-left">${inline(left)}</span><label class="sr-only" for="${key}-m${i}">Match for ${esc(left)}</label><select id="${key}-m${i}"><option value="">Choose…</option>${rights.map((r) => `<option value="${esc(r)}">${esc(r)}</option>`).join("")}</select><span class="match-mark" aria-hidden="true"></span></div>`,
        )
        .join("")}<div class="actions"><button class="btn btn-sm" type="submit">Check matches</button></div></form><div class="q-feedback" data-fb hidden aria-live="polite"></div>`;
      break;
    }
    case "classify": {
      const items = shuffleSeeded(ex.items, hashString(key));
      body = `<form data-exform class="classify-list">${items
        .map(
          (it, i) => `<div class="match-row" data-cat="${esc(it.category)}"><span class="match-left">${inline(it.text)}</span><label class="sr-only" for="${key}-c${i}">Category for ${esc(it.text)}</label><select id="${key}-c${i}"><option value="">Choose…</option>${ex.categories.map((c) => `<option value="${esc(c)}">${esc(c)}</option>`).join("")}</select><span class="match-mark" aria-hidden="true"></span></div>`,
        )
        .join("")}<div class="actions"><button class="btn btn-sm" type="submit">Check</button></div></form><div class="q-feedback" data-fb hidden aria-live="polite"></div>`;
      break;
    }
    case "predict":
      body = `${renderCode(ex.code, ex.language)}<form data-exform class="row predict-row"><label class="field" style="flex:1"><span>Your prediction</span><textarea rows="2" name="prediction" spellcheck="false" class="mono" placeholder="Exactly what is printed"></textarea></label><button class="btn btn-sm" type="submit">Check</button></form><div class="q-feedback" data-fb hidden aria-live="polite"></div>`;
      break;
    case "reflect":
      body = `<form data-exform><label class="field"><span>Your response</span><textarea name="reflection" rows="6" data-reflection></textarea><span class="hint">Saved to your notes for this lesson.</span></label><div class="actions"><button class="btn btn-sm" type="submit">Save and compare</button></div></form><div class="q-feedback is-model" data-fb hidden></div>`;
      break;
    case "lab": {
      const route = EXERCISE_LAB_ROUTE[ex.lab];
      const labId = route ? route.split("/")[2].split("?")[0] : null;
      body = `<div class="lab-link card-flat"><div><p class="label">${esc(LAB_BY_ID.get(labId)?.title || "Lab")}</p>${ex.task ? `<div class="prose small">${markdown(ex.task)}</div>` : ""}</div><div class="actions"><a class="btn btn-sm" href="${esc(route || "#/labs")}" data-lab-open>${icon.flask} Open the lab</a><button class="btn btn-ghost btn-sm" type="button" data-lab-done>I've tried it</button></div></div>`;
      break;
    }
  }
  return `<section class="exercise" data-exercise="${esc(key)}" aria-label="Exercise: ${esc(ex.title)}">${head}${body}</section>`;
}

function renderRunResult(out, { passed, error, output, results = [], outputOk, expectedOutput, note }) {
  out.hidden = false;
  out.className = `ex-output ${passed ? "is-ok" : "is-no"}`;
  out.innerHTML = `
    <p class="fb-title">${passed ? `${icon.check} All checks passed` : error ? "Your code raised an error" : "Not passing yet"}</p>
    ${error ? `<pre class="console is-error">${esc(error)}</pre>` : ""}
    ${results.length ? `<ul class="test-list">${results.map((r) => `<li class="${r.ok ? "ok" : "no"}"><span aria-hidden="true">${r.ok ? "✓" : "✗"}</span> ${esc(r.name)}${r.ok ? "" : '<span class="sr-only"> (failing)</span>'}${r.error && !r.ok ? `<span class="muted small"> — ${esc(r.error)}</span>` : ""}</li>`).join("")}</ul>` : ""}
    ${outputOk === false ? `<p class="small">Expected output:</p><pre class="console">${esc(expectedOutput)}</pre>` : ""}
    ${note ? `<p class="small">${note}</p>` : ""}
    <p class="label" style="margin-top:.8rem">Output</p><pre class="console">${output ? esc(output) : '<span class="muted">(nothing printed)</span>'}</pre>`;
}

function sqlTable(res) {
  if (!res) return `<p class="muted small">No rows returned.</p>`;
  const rows = res.values.slice(0, 100);
  return `<div class="table-wrap" tabindex="0"><table class="sql-table"><thead><tr>${res.columns.map((c) => `<th scope="col">${esc(c)}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((v) => `<td>${v === null ? '<span class="muted">NULL</span>' : esc(v)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>${res.values.length > 100 ? `<p class="small muted">Showing 100 of ${res.values.length} rows.</p>` : `<p class="small muted">${res.values.length} row${res.values.length === 1 ? "" : "s"}</p>`}`;
}

/**
 * Wire an exercise. `onResult(passed)` is called after each graded attempt.
 * `notes` = { get(): string, set(text) } for reflections.
 */
export function mountExercise(ex, el, { onResult, notes } = {}) {
  const cleanups = [];
  if (ex.type === "code") {
    const editor = mountEditor($(".editor", el));
    const out = $("[data-output]", el);
    const runBtn = $("[data-run]", el);
    let hintIndex = 0;
    let previewStop = null;

    if (ex.language === "python") import("../runners/python-runner.js").then((m) => m.warmPython()).catch(() => {});
    const run = async () => {
      runBtn.disabled = true;
      const label = runBtn.innerHTML;
      runBtn.innerHTML = `<span class="spinner small-spin" aria-hidden="true"></span> Running…`;
      out.hidden = false;
      out.className = "ex-output is-running";
      const py = ex.language === "python" ? await import("../runners/python-runner.js").catch(() => null) : null;
      out.innerHTML = `<p class="muted small" role="status">${ex.language === "python" ? (py?.pythonIsWarm() ? "Running Python…" : "Loading Python (first time only, about 10–30 MB; this can take a minute on a slow connection)…") : ex.language === "sql" ? "Running your query against the sample database…" : "Running…"}</p>`;
      try {
        const code = editor.get();
        if (ex.language === "javascript") {
          const { runJavaScript } = await import("../runners/js-runner.js");
          const r = gradeRun(ex, await runJavaScript(code, ex.tests || []));
          renderRunResult(out, { ...r, expectedOutput: ex.expectedOutput });
          onResult?.(r.passed);
        } else if (ex.language === "python") {
          const { runPython } = await import("../runners/python-runner.js");
          const r = gradeRun(ex, await runPython(code, ex.tests || []));
          renderRunResult(out, { ...r, expectedOutput: ex.expectedOutput });
          onResult?.(r.passed);
        } else if (ex.language === "sql") {
          const { runSql } = await import("../runners/sql-runner.js");
          const { mine, ref } = await runSql({ dataset: ex.dataset, script: code, reference: ex.solution, verify: ex.verify });
          if (mine.error) {
            out.className = "ex-output is-no";
            out.innerHTML = `<p class="fb-title">SQLite reported an error</p><pre class="console is-error">${esc(mine.error)}</pre><p class="small muted">Read the message from the start: it usually names the problem token or the missing table/column.</p>`;
            onResult?.(false);
          } else {
            const cmp = compareSqlResults(mine.result, ref?.result || { columns: [], values: [] }, !!ex.orderMatters);
            out.className = `ex-output ${cmp.ok ? "is-ok" : "is-no"}`;
            out.innerHTML = `<p class="fb-title">${cmp.ok ? `${icon.check} Your result matches the expected result` : "Not matching yet"}</p>${cmp.ok ? "" : `<p class="small">${esc(cmp.reason)}</p>`}<p class="label">${ex.verify ? "Table after your statements" : "Your result"}</p>${sqlTable(mine.result)}`;
            onResult?.(cmp.ok);
          }
        } else if (ex.language === "html") {
          const { previewDocument, mountPreview } = await import("../runners/web-runner.js");
          previewStop?.();
          const logs = [];
          previewStop = mountPreview($("[data-preview]", el), previewDocument(code), (kind, text) => {
            logs.push(`${kind === "log" ? "" : kind + ": "}${text}`);
            const c = $(".console", out);
            if (c) c.textContent = logs.join("\n");
          });
          const doc = new DOMParser().parseFromString(code, "text/html");
          const results = runHtmlChecks(doc, ex.checks);
          const passed = results.every((r) => r.ok);
          renderRunResult(out, { passed, error: null, output: "", results, note: "Checks inspect your HTML structure. Use the preview to judge how it looks." });
          onResult?.(passed);
        }
      } catch (e) {
        out.className = "ex-output is-no";
        out.innerHTML = `<p class="fb-title">The runner couldn't start</p><p class="small">${esc(e.message || String(e))}</p>`;
      } finally {
        runBtn.disabled = false;
        runBtn.innerHTML = label;
      }
    };
    runBtn.addEventListener("click", run);
    editor.textarea.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        run();
      }
    });
    $("[data-reset]", el).addEventListener("click", () => {
      editor.set(ex.starter);
      out.hidden = true;
    });
    $("[data-hint]", el)?.addEventListener("click", (e) => {
      if (hintIndex >= ex.hints.length) return;
      $("[data-hints]", el).insertAdjacentHTML("beforeend", `<div class="notice"><p><strong>Hint ${hintIndex + 1}:</strong> ${inline(ex.hints[hintIndex])}</p></div>`);
      hintIndex++;
      $("[data-hint-count]", el).textContent = `(${ex.hints.length - hintIndex} left)`;
      if (hintIndex >= ex.hints.length) e.currentTarget.disabled = true;
    });
    $("[data-solution]", el).addEventListener("click", (e) => {
      const btn = e.currentTarget;
      if (btn.dataset.armed !== "1") {
        btn.dataset.armed = "1";
        btn.textContent = "Replace my code with a solution?";
        setTimeout(() => {
          btn.dataset.armed = "";
          btn.textContent = "Show a solution";
        }, 4000);
        return;
      }
      editor.set(ex.solution);
      btn.textContent = "Solution loaded — run it and read it line by line";
      btn.disabled = true;
    });
    cleanups.push(() => previewStop?.());
  }

  if (["order"].includes(ex.type)) {
    wireQuestions(el);
    const q = { type: "order", prompt: "", items: ex.items, explain: ex.explain };
    $("[data-exform]", el).addEventListener("submit", (e) => {
      e.preventDefault();
      const qel = $(".question", el);
      const r = showFeedback(q, qel, readResponse(q, qel));
      onResult?.(!!r.correct);
    });
  }

  if (ex.type === "match" || ex.type === "classify") {
    $("[data-exform]", el).addEventListener("submit", (e) => {
      e.preventDefault();
      const rows = [...el.querySelectorAll(".match-row")];
      let right = 0;
      rows.forEach((row) => {
        const want = ex.type === "match" ? ex.pairs[Number(row.dataset.i)][1] : row.dataset.cat;
        const got = row.querySelector("select").value;
        const ok = got === want;
        if (ok) right++;
        row.classList.toggle("is-ok", ok);
        row.classList.toggle("is-no", !ok && !!got);
        row.querySelector(".match-mark").textContent = got ? (ok ? "✓" : "✗") : "";
      });
      const fb = $("[data-fb]", el);
      const all = right === rows.length;
      fb.hidden = false;
      fb.className = `q-feedback ${all ? "is-ok" : "is-no"}`;
      fb.innerHTML = `<p class="fb-title">${all ? `${icon.check} All correct` : `${right} of ${rows.length} correct`}</p>${all ? `<div class="prose small">${markdown(ex.explain)}</div>` : `<p class="small">Rows marked ✗ need another look. ${right ? "" : "Re-read the lesson section on this, then try again."}</p>`}`;
      onResult?.(all);
    });
  }

  if (ex.type === "predict") {
    $("[data-exform]", el).addEventListener("submit", (e) => {
      e.preventDefault();
      const got = e.target.prediction.value;
      const norm = (s) => normalizeText(String(s).replace(/\s*\n\s*/g, "\n"));
      const ok = ex.accept.some((a) => norm(a) === norm(got));
      const fb = $("[data-fb]", el);
      fb.hidden = false;
      fb.className = `q-feedback ${ok ? "is-ok" : "is-no"}`;
      fb.innerHTML = `<p class="fb-title">${ok ? `${icon.check} Correct` : "Not quite"}</p>${ok ? "" : `<p class="small">Expected:</p><pre class="console">${esc(ex.accept[0])}</pre>`}<div class="prose small">${markdown(ex.explain)}</div>`;
      onResult?.(ok);
    });
  }

  if (ex.type === "reflect") {
    const ta = $("[data-reflection]", el);
    if (notes) ta.value = notes.read()?.text || "";
    const open = notes && openNote(notes, ta, { autosave: false });
    if (open) cleanups.push(notes.onIncoming(open.incoming));
    $("[data-exform]", el).addEventListener("submit", (e) => {
      e.preventDefault();
      if (ta.value.trim().length < 20) {
        const fb = $("[data-fb]", el);
        fb.hidden = false;
        fb.innerHTML = `<p>Write a few sentences first — the point is to put your thinking into words.</p>`;
        return;
      }
      open?.save();
      const fb = $("[data-fb]", el);
      fb.hidden = false;
      fb.innerHTML = `<p class="fb-title">What a strong response covers</p><div class="prose small">${markdown(ex.guidance)}</div>${ex.modelAnswer ? `<details><summary>Example response</summary><div class="prose small">${markdown(ex.modelAnswer)}</div></details>` : ""}`;
      onResult?.(true);
    });
  }

  if (ex.type === "lab") {
    $("[data-lab-done]", el).addEventListener("click", (e) => {
      e.currentTarget.textContent = "Marked as tried";
      e.currentTarget.disabled = true;
      onResult?.(true);
    });
  }

  return () => cleanups.forEach((fn) => fn());
}
