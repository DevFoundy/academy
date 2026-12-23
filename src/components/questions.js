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
        `<label class="opt" data-opt="${orig}"><input type="${multi ? "checkbox" : "radio"}" name="${key}" value="${orig}"><span class="opt-mark${multi ? " is-square" : ""}" aria-hidden="true">${letter(pos)}</span><span class="opt-text">${inline(q.options[orig])}</span></label>`,
    )
    .join("");
}

const GRIP = '<span class="order-grip" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><circle cx="9" cy="6" r="1.7"/><circle cx="15" cy="6" r="1.7"/><circle cx="9" cy="12" r="1.7"/><circle cx="15" cy="12" r="1.7"/><circle cx="9" cy="18" r="1.7"/><circle cx="15" cy="18" r="1.7"/></svg></span>';

const TYPE_LABEL = { single: "Multiple choice", multi: "Select all that apply", scenario: "Scenario", fill: "Fill in the blank", code: "Code completion", debug: "Find the bug", order: "Put in order", short: "Short written answer" };

function codeWithBlank(q, key) {
  const [before, after] = q.code.split("____");
  const width = Math.max(6, Math.min(40, Math.max(...q.accept.map((a) => a.length)) + 2));
  return `<div class="code-block code-fill"><pre><code>${highlight(before, q.language)}<label class="sr-only" for="${key}-in">Code to fill the blank</label><input id="${key}-in" class="blank-input" name="${key}" autocomplete="off" spellcheck="false" style="width:${width}ch" />${highlight(after ?? "", q.language)}</code></pre></div>`;
}

/**
 * mode: "check" adds its own Check button; "check" and "exercise" announce
 * their feedback; "assessment" doesn't, because every question is graded at once.
 */
export function questionHtml(q, key, { number, total, mode = "assessment" } = {}) {
  const head = `<p class="q-meta label" id="${key}-label">${number ? `Question ${number}${total ? ` of ${total}` : ""} · ` : ""}${esc(TYPE_LABEL[q.type] || q.type)}</p>`;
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
      body = `<div class="debug-code" role="radiogroup" aria-label="Lines of code. Choose the line with the bug.">${lines
        .map((l, i) => `<button type="button" class="debug-line" role="radio" aria-checked="false" tabindex="${i ? -1 : 0}" data-line="${i + 1}" data-key="${key}"><span class="ln"><span class="sr-only">Line </span>${i + 1}</span><code>${highlight(l, q.language) || " "}</code></button>`)
        .join("")}</div><input type="hidden" name="${key}" value="" />`;
      break;
    }
    case "order": {
      const items = shuffleSeeded(q.items, hashString(key + q.prompt));
      body = `${q.code ? renderCode(q.code, q.language) : ""}<ol class="order-list" data-key="${key}" aria-label="Items to order. Drag an item, or use its up and down buttons.">${items
        .map(
          (it) => `<li class="order-item" data-value="${esc(it)}">${GRIP}<span class="order-text">${inline(it)}</span><span class="order-btns"><button type="button" class="icon-btn order-up" aria-label="Move “${esc(plainText(it))}” up">${icon.up}</button><button type="button" class="icon-btn order-down" aria-label="Move “${esc(plainText(it))}” down">${icon.down}</button></span></li>`,
        )
        .join("")}</ol><p class="sr-only" role="status" data-order-say></p>`;
      break;
    }
    case "short":
      body = `${q.code ? renderCode(q.code, q.language) : ""}<label class="field"><span class="sr-only">Your answer</span><textarea name="${key}" rows="4" placeholder="Write a few sentences in your own words"></textarea></label><p class="small muted">Written answers aren't auto-graded. After you submit, compare your answer with the model answer and key points.</p>`;
      break;
  }
  return `<div class="question" id="${key}-q" role="group" aria-labelledby="${key}-label" tabindex="-1" data-qkey="${key}" data-type="${q.type}">${head}${prompt}${body}<div class="q-feedback"${mode === "assessment" ? "" : ' aria-live="polite"'} hidden></div>${mode === "check" ? `<div class="actions q-actions"><button type="button" class="btn btn-sm" data-check="${key}">Check answer</button></div>` : ""}</div>`;
}

const changed = (el) => el.dispatchEvent(new Event("change", { bubbles: true }));

function pickLine(line) {
  const group = line.parentElement;
  group.querySelectorAll(".debug-line").forEach((b) => {
    b.setAttribute("aria-checked", String(b === line));
    b.tabIndex = b === line ? 0 : -1;
  });
  group.nextElementSibling.value = line.dataset.line;
}

/** An item has been moved: say where it is now, and count the question as answered. */
function moved(li) {
  const list = li.parentElement;
  list.dataset.touched = "1";
  const at = [...list.children].indexOf(li) + 1;
  const say = list.nextElementSibling;
  if (say?.matches("[data-order-say]")) say.textContent = `Moved to position ${at} of ${list.children.length}.`;
  changed(list);
}

/** Drag an order item by its handle, or anywhere on it with a mouse. */
function startDrag(e) {
  const li = e.target.closest(".order-item");
  if (!li || e.button !== 0 || e.target.closest("button") || li.querySelector("button")?.disabled) return;
  if (e.pointerType !== "mouse" && !e.target.closest(".order-grip")) return;
  e.preventDefault();
  const list = li.parentElement;
  const before = [...list.children];
  let from = e.clientY;
  const move = (ev) => {
    if (ev.pointerId !== e.pointerId) return;
    if (ev.clientY < 90) scrollBy(0, -12);
    else if (ev.clientY > innerHeight - 90) scrollBy(0, 12);
    const at = li.offsetTop;
    const { previousElementSibling: prev, nextElementSibling: next } = li;
    const dy = ev.clientY - from;
    if (next && dy > next.offsetHeight / 2) next.after(li);
    else if (prev && -dy > prev.offsetHeight / 2) prev.before(li);
    from += li.offsetTop - at; // keep the item under the pointer after it changes places
    li.style.transform = `translateY(${ev.clientY - from}px)`;
  };
  const end = (ev) => {
    if (ev.type === "keydown" ? ev.key !== "Escape" : ev.pointerId !== e.pointerId) return;
    if (ev.type !== "pointerup") list.append(...before); // cancelled: put everything back
    li.classList.remove("is-dragging");
    li.style.transform = "";
    removeEventListener("pointermove", move);
    ["pointerup", "pointercancel", "keydown"].forEach((t) => removeEventListener(t, end));
    if (before.some((x, i) => x !== list.children[i])) moved(li);
  };
  li.classList.add("is-dragging");
  addEventListener("pointermove", move);
  ["pointerup", "pointercancel", "keydown"].forEach((t) => addEventListener(t, end));
}

/** Event wiring for interactive question types inside `root` (call once per root). */
export function wireQuestions(root) {
  root.addEventListener("click", (e) => {
    const line = e.target.closest(".debug-line");
    if (line) {
      pickLine(line);
      changed(line);
      return;
    }
    const btn = e.target.closest(".order-up, .order-down");
    if (btn) {
      const li = btn.closest(".order-item");
      const up = btn.classList.contains("order-up");
      const sib = up ? li.previousElementSibling : li.nextElementSibling;
      if (sib) {
        if (up) sib.before(li);
        else sib.after(li);
        li.classList.remove("moved");
        void li.offsetWidth;
        li.classList.add("moved");
        btn.focus();
        moved(li);
      }
    }
  });
  root.addEventListener("pointerdown", startDrag);
  root.addEventListener("keydown", (e) => {
    const line = e.target.closest(".debug-line");
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (line && step) {
      // As in any radio group, the arrows move and choose at once, and wrap round.
      e.preventDefault();
      const lines = [...line.parentElement.children];
      const next = lines[(lines.indexOf(line) + step + lines.length) % lines.length];
      pickLine(next);
      next.focus();
      changed(next);
      return;
    }
    // Enter in a one-line answer checks that question; it must never submit a whole assessment.
    if (e.key === "Enter" && !e.isComposing && e.target.matches(".q-fill input, .blank-input")) {
      e.preventDefault();
      e.target.closest(".question").querySelector("[data-check]")?.click();
    }
  });
  // A changed answer makes the last verdict out of date.
  const stale = (e) => {
    const el = e.target.closest(".question");
    if (!el || e.target.closest(".q-feedback") || el.classList.contains("is-locked")) return;
    if (!el.querySelector(".q-feedback").hidden) clearFeedback(el);
  };
  root.addEventListener("input", stale);
  root.addEventListener("change", stale);
}

function clearFeedback(el) {
  el.classList.remove("is-correct", "is-wrong");
  el.querySelector(".q-feedback").hidden = true;
  el.querySelectorAll(".opt, .debug-line, .order-item").forEach((x) => {
    x.classList.remove("is-answer", "is-chosen-wrong", "is-misplaced");
    delete x.dataset.verdict;
  });
  const check = el.querySelector("[data-check]");
  if (check) check.textContent = "Check answer";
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

/** Whether the learner has answered. An untouched order question still shows its shuffled items, so it hasn't been. */
export function hasAnswer(q, el) {
  return q.type === "order" ? !!el.querySelector(".order-list").dataset.touched : isAnswered(q, readResponse(q, el));
}

/** Put a response from readResponse back on the page. Anything that no longer fits the question is ignored. */
export function writeResponse(q, el, r) {
  const key = el.dataset.qkey;
  if (q.type === "single" || q.type === "scenario" || q.type === "multi") {
    const chosen = [r].flat();
    el.querySelectorAll(`input[name="${key}"]`).forEach((c) => (c.checked = chosen.includes(Number(c.value))));
  } else if (q.type === "debug") {
    const line = el.querySelector(`.debug-line[data-line="${Number(r)}"]`);
    if (line) pickLine(line);
  } else if (q.type === "order") {
    const list = el.querySelector(".order-list");
    const items = new Map([...list.children].map((li) => [li.dataset.value, li]));
    if (!Array.isArray(r) || r.length !== items.size || !r.every((v) => items.has(v))) return;
    list.append(...r.map((v) => items.get(v)));
    list.dataset.touched = "1";
  } else {
    const text = q.type === "short" ? r?.text : r;
    if (typeof text === "string") el.querySelector(`[name="${key}"]`).value = text;
  }
}

/** Stop answers changing after grading. The self-check boxes inside the feedback stay usable. */
export function lockQuestion(el, locked = true) {
  el.classList.toggle("is-locked", locked);
  el.querySelectorAll("input, textarea, button.debug-line, .order-btns button").forEach((x) => {
    if (!x.closest(".q-feedback")) x.disabled = locked;
  });
}

const verdict = (el, text) => (text ? (el.dataset.verdict = text) : delete el.dataset.verdict);

/**
 * Show feedback. Returns the grade result. In a graded assessment (`graded`),
 * a question without an answer still gets its explanation.
 */
export function showFeedback(q, el, response, { graded = false } = {}) {
  const fb = el.querySelector(".q-feedback");
  const answered = isAnswered(q, response) && (graded || q.type !== "order" || hasAnswer(q, el));
  if (!answered && !graded) {
    fb.hidden = false;
    fb.className = "q-feedback is-empty";
    fb.innerHTML = `<p>${q.type === "short" ? "Write at least a sentence before checking." : q.type === "order" ? "Put the items in order first. They start out mixed up." : "Choose or enter an answer first."}</p>`;
    return { correct: false, scored: q.type !== "short", answered: false };
  }
  const result = gradeQuestion(q, response);
  fb.hidden = false;
  el.classList.remove("is-correct", "is-wrong");

  if (q.type === "short") {
    fb.className = "q-feedback is-model";
    fb.innerHTML = `<p class="fb-title">${answered ? "Compare with the model answer" : "Not answered. Here is a model answer"}</p><div class="prose small">${markdown(q.modelAnswer)}</div>${answered ? `<p class="small"><strong>Did your answer cover these key points?</strong></p>${q.keyPoints.map((k, i) => `<label class="checkrow small"><input type="checkbox" data-kp="${i}"><span>${inline(k)}</span></label>`).join("")}` : `<p class="small"><strong>Key points</strong></p><ul class="small">${q.keyPoints.map((k) => `<li>${inline(k)}</li>`).join("")}</ul>`}<p class="small muted">Written answers aren't counted in your score.</p>`;
    return { ...result, answered };
  }

  el.classList.add(result.correct ? "is-correct" : "is-wrong");
  let detail = "";
  if (q.type === "single" || q.type === "scenario" || q.type === "multi") {
    const chosen = Array.isArray(response) ? response : answered ? [response] : [];
    const correctSet = new Set(q.type === "multi" ? q.answers : [q.answer]);
    // Options may be shown shuffled: work in original indexes (data-opt) and map
    // each one to the position, and so the letter, the learner actually sees.
    const shownAt = new Map();
    el.querySelectorAll(".opt").forEach((opt, pos) => {
      const i = Number(opt.dataset.opt);
      const right = correctSet.has(i);
      const picked = chosen.includes(i);
      shownAt.set(i, pos);
      opt.classList.toggle("is-answer", right);
      opt.classList.toggle("is-chosen-wrong", picked && !right);
      verdict(opt, right ? (picked ? "✓ Your answer, correct" : q.type === "multi" && answered ? "✓ Also correct" : "✓ Correct answer") : picked ? "✗ Your answer, not correct" : "");
    });
    if (q.feedback) {
      const relevant = (q.type === "multi" || !answered ? [...new Set([...chosen, ...correctSet])] : chosen).sort((a, b) => shownAt.get(a) - shownAt.get(b));
      detail = `<ul class="fb-list">${relevant.map((i) => `<li class="${correctSet.has(i) ? "ok" : "no"}"><strong>${letter(shownAt.get(i))}.</strong> ${inline(q.feedback[i])}</li>`).join("")}</ul>`;
    }
  } else if (q.type === "debug") {
    el.querySelectorAll(".debug-line").forEach((b) => {
      const n = Number(b.dataset.line);
      const right = n === q.answerLine;
      b.classList.toggle("is-answer", right);
      b.classList.toggle("is-chosen-wrong", n === response && !right);
      verdict(b, right ? "✓ The bug is here" : n === response ? "✗ Your answer" : "");
    });
    detail = q.fix ? `<p class="small">A corrected line ${q.answerLine}:</p>${renderCode(q.fix, q.language)}` : "";
  } else if (q.type === "order") {
    el.querySelectorAll(".order-item").forEach((li, i) => {
      const off = answered && li.dataset.value !== q.items[i];
      li.classList.toggle("is-misplaced", off);
      verdict(li, off ? `Belongs in place ${q.items.indexOf(li.dataset.value) + 1}` : "");
    });
    if (!result.correct) detail = `<p class="small">Correct order:</p><ol class="small">${q.items.map((x) => `<li>${inline(x)}</li>`).join("")}</ol>`;
  } else if (!result.correct) {
    detail = `<p class="small">Accepted answer${q.accept.length > 1 ? "s" : ""}: ${q.accept.map((a) => `<code>${esc(a)}</code>`).join(", ")}</p>`;
  }
  fb.className = `q-feedback ${result.correct ? "is-ok" : "is-no"}`;
  fb.innerHTML = `<p class="fb-title">${result.correct ? `${icon.check} Correct` : `${icon.close} ${answered ? "Not quite" : "Not answered"}`}</p><div class="prose small">${markdown(q.explain)}</div>${detail}`;
  return { ...result, answered };
}
