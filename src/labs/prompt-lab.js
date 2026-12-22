/* Prompt Lab UI. Analysis is local and heuristic (see prompt-analysis.js). */
import { $, $$, esc, icon, toast, debounce, copyText, timeAgo } from "../core/dom.js";
import { mergeVersions, MAX_VERSIONS } from "../core/state.js";
import { trackEdits } from "../core/open-edits.js";
import { PROMPT_FIELDS, assemblePrompt, analyzePrompt, diffWords, RESPONSE_CRITERIA, checkResponse } from "./prompt-analysis.js";

const STARTER = {
  role: "",
  context: "I run a small community library. Volunteers keep a shared spreadsheet of book donations.",
  objective: "Write something about the donations",
  constraints: "",
  format: "",
  examples: "",
};

export function mount(root, { store }) {
  const saved = store.get().labs.prompt || {};
  let parts = { ...STARTER, ...(saved.current || {}) };
  let versions = saved.versions || [];

  root.innerHTML = `
  <div class="notice" role="note"><p><strong>No AI model runs in this lab.</strong> The checklist below is a transparent, local set of heuristics: it looks for the parts of a well-structured prompt. It can't tell you whether a response will be good. Copy your prompt into an AI tool you're allowed to use, then paste the response back here to evaluate it.</p></div>
  <div class="prompt-lab">
    <form class="prompt-fields" data-fields aria-label="Prompt builder">
      ${PROMPT_FIELDS.map((f) => `<label class="field"><span>${esc(f.label)}</span><textarea name="${f.id}" rows="${f.id === "context" ? 4 : 3}" placeholder="${esc(f.hint)}">${esc(parts[f.id] || "")}</textarea></label>`).join("")}
      <div class="actions">
        <button class="btn btn-sm" type="button" data-save>Save as version</button>
        <button class="btn btn-ghost btn-sm" type="button" data-copy>${icon.copy} Copy prompt</button>
        <button class="btn btn-ghost btn-sm" type="button" data-reset>Start over</button>
      </div>
    </form>
    <div class="prompt-side">
      <section class="card-flat"><div class="row"><h2 class="aside-h">Structure checklist</h2><span class="spacer"></span><span class="badge" data-score></span></div><p class="small muted">Local heuristics · not AI feedback</p><ul class="check-results" data-checks></ul><div data-warnings></div></section>
      <section class="card-flat"><h2 class="aside-h">Assembled prompt</h2><pre class="console prompt-preview" data-preview></pre><p class="small muted" data-count></p></section>
    </div>
  </div>
  <section class="lab-section"><h2>Versions</h2><p class="muted small">Change one thing at a time, save a version, and compare. Keeping versions turns trial and error into evidence.</p><div data-versions></div></section>
  <section class="lab-section"><h2>Evaluate a response</h2>
    <p class="muted small">Paste a response from an AI tool. Rate it against the criteria. Where the prompt makes it possible, the lab also checks objective things such as word limits, JSON validity and list format.</p>
    <form data-eval class="eval-grid">
      <label class="field"><span>Response</span><textarea name="response" rows="10" placeholder="Paste the model's response here"></textarea></label>
      <fieldset class="rubric-rate"><legend class="aside-h">Your ratings (1 = poor, 5 = excellent)</legend>
        ${RESPONSE_CRITERIA.map((c) => `<div class="rate-row"><span><strong>${esc(c.label)}</strong><span class="small muted">${esc(c.hint)}</span></span><span class="rate-opts" role="radiogroup" aria-label="${esc(c.label)}">${[1, 2, 3, 4, 5].map((n) => `<label><input type="radio" name="${c.id}" value="${n}"><span>${n}</span></label>`).join("")}</span></div>`).join("")}
      </fieldset>
      <div class="actions"><button class="btn btn-sm" type="submit">Evaluate</button></div>
    </form>
    <div data-eval-out aria-live="polite"></div>
  </section>`;

  const form = $("[data-fields]", root);
  const edits = trackEdits(saved.updatedAt || 0);
  let unsaved = false;
  /** Always adds to the saved versions: this page may have opened on an older copy. */
  function save() {
    unsaved = false;
    versions = mergeVersions(store.get().labs.prompt?.versions, versions);
    store.saveLab("prompt", { current: parts, versions });
    edits.saved(store.get().labs.prompt?.updatedAt || 0);
  }
  const saveSoon = debounce(() => unsaved && save(), 400);
  const persist = () => {
    unsaved = true;
    saveSoon();
  };
  const showParts = () => PROMPT_FIELDS.forEach((f) => (form.elements[f.id].value = parts[f.id] || ""));

  // Newer work from another device or tab. Versions are always combined. The
  // prompt being written is replaced only if it hasn't been edited here;
  // otherwise the other one is kept as a version.
  const stopWatching = store.onIncoming(({ labs }, { shared }) => {
    const lab = labs.prompt;
    if (!lab) return;
    const verdict = edits.judge(lab.updatedAt, { unsaved, shared });
    if (verdict === "ignore") return;
    const other = lab.current && { ...STARTER, ...lab.current };
    const before = JSON.stringify(versions);
    versions = mergeVersions(versions, lab.versions);
    if (other && verdict === "take") {
      parts = other;
      showParts();
      drawAnalysis();
    } else if (other && assemblePrompt(other).trim() && assemblePrompt(other) !== assemblePrompt(parts) && !versions.some((v) => assemblePrompt(v.parts) === assemblePrompt(other))) {
      versions = mergeVersions(versions, [{ parts: other, at: lab.updatedAt }]);
      toast("Your prompt from another device was kept as a version.");
    }
    if (JSON.stringify(versions) !== before) drawVersions();
    if (verdict === "conflict") save();
  });

  function drawAnalysis() {
    const a = analyzePrompt(parts);
    $("[data-score]", root).textContent = `${a.score}/${a.total}`;
    $("[data-checks]", root).innerHTML = a.checks.map((c) => `<li class="${c.ok ? "ok" : "no"}"><span aria-hidden="true">${c.ok ? "✓" : "○"}</span><span><strong>${esc(c.label)}</strong>${c.ok ? "" : `<span class="small muted"> — ${esc(c.detail)}</span>`}</span></li>`).join("");
    $("[data-warnings]", root).innerHTML =
      a.warnings.map((w) => `<div class="notice err small"><p>${esc(w)}</p></div>`).join("") +
      (a.vague.length ? `<div class="notice warn small"><p>Vague words to make concrete: ${a.vague.map((v) => `<mark>${esc(v)}</mark>`).join(", ")}. Replace each with something checkable.</p></div>` : "");
    const text = assemblePrompt(parts);
    $("[data-preview]", root).textContent = text || "(empty)";
    $("[data-count]", root).textContent = `${a.words} words · about ${a.tokens} tokens (rough estimate: ~4 characters per token)`;
  }

  function drawVersions() {
    const host = $("[data-versions]", root);
    if (!versions.length) {
      host.innerHTML = `<p class="small muted">No versions saved yet.</p>`;
      return;
    }
    host.innerHTML = `<ol class="version-list">${versions
      .map((v, i) => `<li><span><strong>v${i + 1}</strong> · ${analyzePrompt(v.parts).score}/8 · <span class="muted small">${timeAgo(v.at)}</span>${v.evaluation ? ` · <span class="small">rated ${v.evaluation.avg}/5</span>` : ""}</span><span class="actions"><button class="btn btn-ghost btn-sm" type="button" data-load="${i}">Load</button>${i > 0 ? `<button class="btn btn-ghost btn-sm" type="button" data-diff="${i}">Compare with v${i}</button>` : ""}</span></li>`)
      .join("")}</ol><div data-diff-out></div>`;
  }

  form.addEventListener("input", (e) => {
    if (!e.target.name) return;
    parts = { ...parts, [e.target.name]: e.target.value };
    drawAnalysis();
    persist();
  });
  $("[data-save]", root).addEventListener("click", () => {
    versions = [...versions, { parts: { ...parts }, at: Date.now() }].slice(-MAX_VERSIONS);
    save();
    store.recordPractice({ kind: "lab", ref: "prompt", label: `Prompt Lab: saved v${versions.length} (${analyzePrompt(parts).score}/8)`, passed: true });
    drawVersions();
    toast(`Saved as v${versions.length}`);
  });
  $("[data-copy]", root).addEventListener("click", () => copyText(assemblePrompt(parts)));
  $("[data-reset]", root).addEventListener("click", () => {
    parts = Object.fromEntries(PROMPT_FIELDS.map((f) => [f.id, ""]));
    PROMPT_FIELDS.forEach((f) => (form.elements[f.id].value = ""));
    drawAnalysis();
    persist();
  });
  root.addEventListener("click", (e) => {
    const load = e.target.closest("[data-load]");
    if (load) {
      parts = { ...versions[Number(load.dataset.load)].parts };
      showParts();
      drawAnalysis();
      persist();
      toast(`Loaded v${Number(load.dataset.load) + 1}`);
    }
    const diff = e.target.closest("[data-diff]");
    if (diff) {
      const i = Number(diff.dataset.diff);
      const d = diffWords(assemblePrompt(versions[i - 1].parts), assemblePrompt(versions[i].parts));
      $("[data-diff-out]", root).innerHTML = `<p class="label">v${i} → v${i + 1}</p><pre class="console diff">${d.map((p) => (p.type === "same" ? esc(p.text) : p.type === "add" ? `<ins>${esc(p.text)}</ins>` : `<del>${esc(p.text)}</del>`)).join("")}</pre>`;
    }
  });
  $("[data-eval]", root).addEventListener("submit", (e) => {
    e.preventDefault();
    const f = e.target;
    const ratings = RESPONSE_CRITERIA.map((c) => Number(f.elements[c.id].value || 0));
    const rated = ratings.filter(Boolean);
    const avg = rated.length ? Math.round((rated.reduce((a, b) => a + b, 0) / rated.length) * 10) / 10 : null;
    const auto = checkResponse(parts, f.response.value);
    const weakest = RESPONSE_CRITERIA.filter((c, i) => ratings[i] && ratings[i] <= 2);
    $("[data-eval-out]", root).innerHTML = `<div class="card-flat">
      ${auto.length ? `<h3 class="aside-h">Objective checks</h3><ul class="check-results">${auto.map((a) => `<li class="${a.ok ? "ok" : "no"}"><span aria-hidden="true">${a.ok ? "✓" : "✗"}</span><span>${esc(a.text)}</span></li>`).join("")}</ul>` : ""}
      ${avg !== null ? `<p><strong>Your average rating: ${avg}/5</strong> across ${rated.length} criteria.</p>` : `<p class="muted">Rate at least one criterion to get a summary.</p>`}
      ${weakest.length ? `<p class="small">Weakest: ${weakest.map((w) => esc(w.label)).join(", ")}. Change <em>one</em> part of the prompt that targets this — e.g. add a constraint or format detail — then save a new version and test again.</p>` : ""}
    </div>`;
    if (avg !== null && versions.length) {
      versions[versions.length - 1] = { ...versions[versions.length - 1], evaluation: { avg, at: Date.now() } };
      save();
      drawVersions();
    }
  });
  drawAnalysis();
  drawVersions();
  return () => {
    stopWatching();
    if (unsaved) save(); // leaving, or changing account, within the save delay
  };
}
