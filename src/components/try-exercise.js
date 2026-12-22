/*
 * The homepage exercise: fix one line, press Run, get a useful answer.
 * Learner code only ever runs in the disposable Worker in runners/js-runner.js.
 * If that Worker cannot start, the exercise turns into a short worked example.
 */
import { $, esc, icon } from "../core/dom.js";
import { normalizeOutput } from "../core/harness.js";
import { renderCode } from "../core/markdown.js";
import { editorHtml, mountEditor } from "./editor.js";

export const TRY_TARGET = "Hello, Bangkok";
export const TRY_STARTER = `const city = "Bangkok";

function greet(place) {
  return "Hello, " + "place";
}

console.log(greet(city));`;
export const TRY_SOLUTION = TRY_STARTER.replace('+ "place"', "+ place");
/** Checks that the function works for any city, not just the one printed. */
export const TRY_TESTS = [{ name: "greet works for another city", check: 'greet("Osaka") === "Hello, Osaka"' }];

/** Turn a runner result into feedback. Pure. state: "solved" | "retry" */
export function judgeTry(result) {
  const retry = (title, message) => ({ state: "retry", title, message });
  if (result.timedOut) return retry("That ran for too long", "The program was stopped because it never finished. Look for a loop that cannot end, or press Reset.");
  if (result.error) {
    if (/is not defined/.test(result.error)) return retry("JavaScript does not know that name", "A word without quotes is treated as a name. Check that it matches the name inside the brackets of greet.");
    return retry("The program could not run", "Something in the code is not valid yet. Check for a missing quote or bracket, or press Reset to start again.");
  }
  const out = normalizeOutput(result.output).trim();
  if (out === TRY_TARGET) {
    const general = !!result.results?.[0]?.ok;
    return {
      state: "solved",
      title: "That works",
      message: general
        ? "Without the quotes, place is a variable, so the function uses the city you pass in. You have just fixed a real bug."
        : "It prints the right words. One more idea: use place without quotes on line 4, and the same function works for any city.",
    };
  }
  if (out === "Hello, place") return retry("Not yet: it still says “place”", "Quotes mean “use these exact letters”. On line 4, how could you use the value of place instead?");
  if (!out) return retry("Nothing was printed", "Keep the console.log line at the end, because it is what shows the result.");
  if (out.toLowerCase().replace(/[^a-z]/g, "") === "hellobangkok") return retry("Very close", `Compare it carefully with “${TRY_TARGET}”. The spacing, comma and capital letters all count.`);
  return retry("Not yet", `The program ran, but it should print “${TRY_TARGET}”. Look again at line 4.`);
}

/**
 * Run the learner's code. When it fails, run the known-good solution once: if
 * that fails too, the problem is the browser, not the learner. Returns null then.
 */
export async function runTry(code, run) {
  try {
    const result = await run(code, TRY_TESTS);
    if (!result.error) return result;
    const control = await run(TRY_SOLUTION, TRY_TESTS, { timeout: 1500 });
    return control.error ? null : result;
  } catch {
    return null; // the runner module itself could not load
  }
}

// Survives re-renders (for example when sign-in status settles), not reloads.
const memory = { code: TRY_STARTER, outcome: null, run: 0, repaint: null };

export const tryExerciseHtml = () => `
  <section class="try-ex" aria-labelledby="try-h" data-try>
    <header><p class="label"><span class="star" aria-hidden="true"></span>Try it now · JavaScript</p>
    <h2 id="try-h">Fix one line</h2>
    <p>This program should print <strong>${esc(TRY_TARGET)}</strong>. Change line 4, then press Run.</p></header>
    ${editorHtml({ id: "try-editor", language: "javascript", value: memory.code, label: "JavaScript code to fix", rows: 7 })}
    <div class="try-tools">
      <button class="btn btn-primary" type="button" data-try-run>${icon.play} Run</button>
      <button class="btn btn-ghost" type="button" data-try-reset>${icon.reset} Reset</button>
      <p class="try-hint small muted">Esc, then Tab, leaves the editor.</p>
    </div>
    <div class="try-out" data-try-out role="status"></div>
  </section>`;

/** next = { href, title, course }: the lesson offered once the exercise is solved. */
export function mountTryExercise(root, { next }) {
  const el = $("[data-try]", root);
  if (!el) return;
  const editor = mountEditor($(".editor", el));
  const out = $("[data-try-out]", el);
  const runBtn = $("[data-try-run]", el);
  const runLabel = runBtn.innerHTML;
  const nextLink = `<p class="small">Next, a real lesson from ${esc(next.course)}:</p><a class="btn" href="${esc(next.href)}">${esc(next.title)} <span class="arrow" aria-hidden="true">→</span></a>`;

  const paint = () => {
    runBtn.removeAttribute("aria-disabled");
    runBtn.innerHTML = runLabel;
    const o = memory.outcome;
    if (!o) {
      out.className = "try-out";
      out.innerHTML = "";
    } else if (o.unavailable) {
      out.className = "try-out is-note";
      out.innerHTML = `<p class="fb-title">Code cannot run in this browser</p>
        <p>You can still see the idea. Line 4 puts quotes around place, so the program prints that word. Without them, it uses the city:</p>
        ${renderCode('return "Hello, " + place;', "javascript")}${nextLink}`;
    } else {
      out.className = `try-out ${o.state === "solved" ? "is-ok" : "is-retry"}`;
      out.innerHTML = `<p class="fb-title">${o.state === "solved" ? icon.check : ""} ${esc(o.title)}</p>
        ${o.output ? `<p class="small">It printed:</p><pre class="console">${esc(o.output)}</pre>` : ""}
        <p>${esc(o.message)}</p>${o.state === "solved" ? nextLink : ""}`;
    }
  };

  editor.onChange((code) => (memory.code = code));
  runBtn.addEventListener("click", async () => {
    if (runBtn.getAttribute("aria-disabled") === "true") return;
    runBtn.setAttribute("aria-disabled", "true"); // not `disabled`, which would drop keyboard focus
    runBtn.textContent = "Running…";
    const id = ++memory.run;
    const result = await runTry(editor.get(), async (...args) => (await import("../runners/js-runner.js")).runJavaScript(...args));
    if (id !== memory.run) return; // Reset was pressed, or a newer run started
    memory.outcome = result ? { ...judgeTry(result), output: String(result.output || "").slice(0, 400) } : { unavailable: true };
    memory.repaint?.(); // the page may have been rendered again since Run was pressed
  });
  $("[data-try-reset]", el).addEventListener("click", () => {
    memory.run++;
    editor.set(TRY_STARTER);
    memory.outcome = null;
    paint();
    editor.focus();
  });
  memory.repaint = paint;
  paint();
  return { focus: () => editor.focus() };
}
