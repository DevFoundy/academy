/*
 * Question rendering, response reading and feedback for all question types.
 * Used by lesson knowledge checks (immediate feedback) and assessments.
 */
import { esc, icon } from "../core/dom.js";
import { markdown, inline, plainText, renderCode } from "../core/markdown.js";
import { highlight } from "../core/highlight.js";
import { gradeQuestion, isAnswered, shuffleSeeded, hashString, optionOrder } from "../core/scoring.js";

const letter = (pos) => String.fromCharCode(65 + pos);

/**
 * Choice options in their seeded display order. Each input's value (and the
 * label's data-opt) is the ORIGINAL option index, so readResponse, grading and
 * per-option feedback never depend on where an option happens to be shown.
 */
function optionsHtml(q, key, { multi }) {
  return optionOrder(q, key)
    .map(
      (orig, pos) =>
        `<label class="opt" data-opt="${orig}"><input type="${multi ? "checkbox" : "radio"}" name="${key}" value="${orig}">${multi ? `<span class="opt-mark is-square" aria-hidden="true"></span>` : `<span class="opt-mark" aria-hidden="true">${letter(pos)}</span>`}<span class="opt-text">${inline(q.options[orig])}</span></label>`,
    )
    .join("");
}

const TYPE_LABEL = { single: "Multiple choice", multi: "Select all that apply", scenario: "Scenario", fill: "Fill in the blank", code: "Code completion", debug: "Find the bug", order: "Put in order", short: "Short written answer" };

function codeWithBlank(q, key) {
  const [before, after] = q.code.split("____");
  const width = Math.max(6, Math.min(40, Math.max(...q.accept.map((a) => a.length)) + 2));
  return `<div class="code-block code-fill"><pre><code>${highlight(before, q.language)}<label class="sr-only" for="${key}-in">Code to fill the blank</label><input id="${key}-in" class="blank-input" name="${key}" autocomplete="off" spellcheck="false" style="width:${width}ch" />${highlight(after ?? "", q.language)}</code></pre></div>`;
}

export function questionHtml(q, key, { number, total, mode = "assessment" } = {}) {
  const head = `<p class="q-meta label">${number ? `Question ${number}${total ? ` of ${total}` : ""} · ` : ""}${esc(TYPE_LABEL[q.type] || q.type)}</p>`;
  const prompt = `<div class="q-prompt">${inline(q.prompt)}</div>`;
  let body = "";
  switch (q.type) {
    case "scenario":
    case "single":
      body = `${q.type === "scenario" ? `<div class="q-scenario">${markdown(q.scenario)}</div>` : ""}${q.code ? renderCode(q.code, q.language) : ""}
      <fieldset class="q-options"><legend class="sr-only">${esc(plainText(q.prompt))}</legend>${optionsHtml(q, key, { multi: false })}</fieldset>`;
      break;
    case "multi":
      body = `${q.code ? renderCode(q.code, q.language) : ""}<fieldset class="q-options"><legend class="sr-only">${esc(plainText(q.prompt))} (select all that apply)</legend>${optionsHtml(q, key, { multi: true })}</fieldset>`;
      break;
    case "fill":
      body = `<label class="field q-fill"><span class="sr-only">Your answer</span><input name="${key}" autocomplete="off" spellcheck="false" placeholder="Type your answer" /></label>`;
      break;
    case "code":
      body = codeWithBlank(q, key);
      break;
    case "debug": {
      const lines = q.code.split("\n");
      body = `<div class="debug-code" role="radiogroup" aria-label="Lines of code — choose the line with the bug">${lines
        .map((l, i) => `<button type="button" class="debug-line" role="radio" aria-checked="false" data-line="${i + 1}" data-key="${key}"><span class="ln">${i + 1}</span><code>${highlight(l, q.language) || " "}</code></button>`)
        .join("")}</div><input type="hidden" name="${key}" value="" />`;
      break;
    }
    case "order": {
      const items = shuffleSeeded(q.items, hashString(key + q.prompt));
      body = `${q.code ? renderCode(q.code, q.language) : ""}<ol class="order-list" data-key="${key}" aria-label="Items to order. Use the up and down buttons to move each item.">${items
        .map(
          (it) => `<li class="order-item" data-value="${esc(it)}"><span class="order-text">${inline(it)}</span><span class="order-btns"><button type="button" class="icon-btn order-up" aria-label="Move “${esc(it)}” up">${icon.up}</button><button type="button" class="icon-btn order-down" aria-label="Move “${esc(it)}” down">${icon.down}</button></span></li>`,
        )
        .join("")}</ol>`;
      break;
    }
    case "short":
      body = `${q.code ? renderCode(q.code, q.language) : ""}<label class="field"><span class="sr-only">Your answer</span><textarea name="${key}" rows="4" placeholder="Write a few sentences in your own words"></textarea></label><p class="small muted">Written answers aren't auto-graded. After you submit, compare your answer with the model answer and key points.</p>`;
      break;
  }
  return `<div class="question" data-qkey="${key}" data-type="${q.type}">${head}${prompt}${body}<div class="q-feedback" aria-live="polite" hidden></div>${mode === "check" ? `<div class="actions q-actions"><button type="button" class="btn btn-sm" data-check="${key}">Check answer</button></div>` : ""}</div>`;
}

/** Event wiring for interactive question types inside `root` (call once per root). */
export function wireQuestions(root) {
  root.addEventListener("click", (e) => {
    const line = e.target.closest(".debug-line");
    if (line) {
      const group = line.parentElement;
      group.querySelectorAll(".debug-line").forEach((b) => b.setAttribute("aria-checked", String(b === line)));
      group.nextElementSibling.value = line.dataset.line;
      return;
    }
    const up = e.target.closest(".order-up, .order-down");
    if (up) {
      const li = up.closest(".order-item");
      const sib = up.classList.contains("order-up") ? li.previousElementSibling : li.nextElementSibling;
      if (sib) {
        if (up.classList.contains("order-up")) sib.before(li);
        else sib.after(li);
        li.classList.remove("moved");
        void li.offsetWidth;
        li.classList.add("moved");
        up.focus();
      }
    }
  });
  root.addEventListener("keydown", (e) => {
    const line = e.target.closest(".debug-line");
    if (line && (e.key === "ArrowDown" || e.key === "ArrowUp")) {
      e.preventDefault();
      const next = e.key === "ArrowDown" ? line.nextElementSibling : line.previousElementSibling;
      next?.focus();
    }
  });
}

export function readResponse(q, el) {
  const key = el.dataset.qkey;
  switch (q.type) {
    case "single":
    case "scenario": {
      const c = el.querySelector(`input[name="${key}"]:checked`);
      return c ? Number(c.value) : null;
    }
    case "multi":
      return [...el.querySelectorAll(`input[name="${key}"]:checked`)].map((c) => Number(c.value));
    case "fill":
    case "code":
      return el.querySelector(`[name="${key}"]`).value;
    case "debug": {
      const v = el.querySelector(`input[name="${key}"]`).value;
      return v ? Number(v) : null;
    }
    case "order":
      return [...el.querySelectorAll(".order-item")].map((li) => li.dataset.value);
    case "short":
      return { text: el.querySelector(`[name="${key}"]`).value, points: [] };
  }
  return null;
}

export function lockQuestion(el, locked = true) {
  el.querySelectorAll("input, textarea, button.debug-line, .order-btns button").forEach((x) => (x.disabled = locked));
}

/** Show feedback. Returns the grade result. */
export function showFeedback(q, el, response) {
  const fb = el.querySelector(".q-feedback");
  const answered = isAnswered(q, response);
  if (!answered) {
    fb.hidden = false;
    fb.className = "q-feedback is-empty";
    fb.innerHTML = `<p>${q.type === "short" ? "Write at least a sentence before submitting." : "Choose or enter an answer first."}</p>`;
    return { correct: false, scored: q.type !== "short", answered: false };
  }
  const result = gradeQuestion(q, response);
  fb.hidden = false;
  el.classList.remove("is-correct", "is-wrong");

  if (q.type === "short") {
    fb.className = "q-feedback is-model";
    fb.innerHTML = `<p class="fb-title">Compare with the model answer</p><div class="prose small">${markdown(q.modelAnswer)}</div><p class="small"><strong>Did your answer cover these key points?</strong></p>${q.keyPoints.map((k, i) => `<label class="checkrow small"><input type="checkbox" data-kp="${i}"><span>${inline(k)}</span></label>`).join("")}<p class="small muted">Self-assessed: not counted in your score.</p>`;
    return { ...result, answered: true };
  }

  el.classList.add(result.correct ? "is-correct" : "is-wrong");
  let detail = "";
  if (q.type === "single" || q.type === "scenario" || q.type === "multi") {
    const chosen = Array.isArray(response) ? response : [response];
    const correctSet = new Set(q.type === "multi" ? q.answers : [q.answer]);
    // Options may be shown shuffled: work in original indexes (data-opt) and map
    // each one to the position, and so the letter, the learner actually sees.
    const shownAt = new Map();
    el.querySelectorAll(".opt").forEach((opt, pos) => {
      const i = Number(opt.dataset.opt);
      shownAt.set(i, pos);
      opt.classList.toggle("is-answer", correctSet.has(i));
      opt.classList.toggle("is-chosen-wrong", chosen.includes(i) && !correctSet.has(i));
    });
    if (q.feedback) {
      const relevant = (q.type === "multi" ? [...new Set([...chosen, ...q.answers])] : chosen).sort((a, b) => shownAt.get(a) - shownAt.get(b));
      detail = `<ul class="fb-list">${relevant.map((i) => `<li class="${correctSet.has(i) ? "ok" : "no"}"><strong>${letter(shownAt.get(i))}.</strong> ${inline(q.feedback[i])}</li>`).join("")}</ul>`;
    }
  } else if (q.type === "debug") {
    el.querySelectorAll(".debug-line").forEach((b) => {
      const n = Number(b.dataset.line);
      b.classList.toggle("is-answer", n === q.answerLine);
      b.classList.toggle("is-chosen-wrong", n === response && n !== q.answerLine);
    });
    detail = q.fix ? `<p class="small">A corrected line ${q.answerLine}:</p>${renderCode(q.fix, q.language)}` : "";
  } else if (q.type === "order") {
    const items = [...el.querySelectorAll(".order-item")];
    items.forEach((li, i) => li.classList.toggle("is-misplaced", li.dataset.value !== q.items[i]));
    if (!result.correct) detail = `<p class="small">Correct order:</p><ol class="small">${q.items.map((x) => `<li>${inline(x)}</li>`).join("")}</ol>`;
  } else if (!result.correct) {
    detail = `<p class="small">Accepted answer${q.accept.length > 1 ? "s" : ""}: ${q.accept.map((a) => `<code>${esc(a)}</code>`).join(", ")}</p>`;
  }
  fb.className = `q-feedback ${result.correct ? "is-ok" : "is-no"}`;
  fb.innerHTML = `<p class="fb-title">${result.correct ? `${icon.check} Correct` : "Not quite"}</p><div class="prose small">${markdown(q.explain)}</div>${detail}`;
  return { ...result, answered: true };
}
