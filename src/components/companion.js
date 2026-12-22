/*
 * Learning companion dock: the mascot, a short speech bubble, and an optional
 * study-helper panel. Mounted by views (home, dashboard, lesson, assessment) and
 * removed by their cleanup, so nothing outlives the page.
 *
 * The character is cosmetic: with the mascot turned off the dock collapses to a
 * plain "Study helper" button and every helper action still works.
 * Reactions come from mascot/events.js and are only triggered by real events
 * the view reports after grading (see views/learn/).
 *
 * In lessons, assessments and the capstone the dock is quiet: it sits in the
 * page's own bar (`data-companion-slot`, see views/learn/shell.js) instead of
 * floating over the text, it never opens a bubble, and what it would have said
 * waits at the top of the panel for a learner who opens it.
 */
import { esc, icon } from "../core/dom.js";
import { createReactionPolicy } from "../mascot/events.js";

let mountedCount = 0;

/**
 * @param {object} o
 * @param {object} o.store
 * @param {string} [o.title]   panel heading
 * @param {{id:string,label:string,hint?:string,run:(api)=>string|void}[]} [o.actions]
 * @returns {{ react(event, data?, opts?), say(text, opts?), openPanel(id?), destroy() }}
 */
export function mountCompanion({ store, title = "Study helper", actions = [] }) {
  const policy = createReactionPolicy();
  const root = document.createElement("aside");
  root.className = "companion";
  root.setAttribute("aria-label", "Learning companion");
  const id = `companion-${++mountedCount}`;
  root.innerHTML = `
    <div class="companion-panel card-flat" id="${id}-panel" role="dialog" aria-modal="false" aria-labelledby="${id}-title" hidden>
      <div class="companion-panel-head">
        <h2 id="${id}-title" class="aside-h">${esc(title)}</h2>
        <button type="button" class="icon-btn" data-c-close aria-label="Close study helper">${icon.close}</button>
      </div>
      ${actions.length ? `<div class="companion-actions" role="group" aria-label="Helper options">${actions.map((a) => `<button type="button" class="chip-btn" data-c-action="${esc(a.id)}" aria-pressed="false">${esc(a.label)}</button>`).join("")}</div>` : ""}
      <p class="companion-latest" data-c-latest hidden></p>
      <div class="companion-content" data-c-content tabindex="-1"><p class="small muted">${actions.length ? "Pick an option. Everything here comes from this course's own content." : "Nothing to help with on this page yet."}</p></div>
      <p class="companion-foot small muted"><a class="text-link" href="#/profile?edit=mascot">Mascot settings</a></p>
    </div>
    <div class="companion-bubble" data-c-bubble hidden>
      <p data-c-line></p>
      <button type="button" class="companion-bubble-x" data-c-dismiss aria-label="Dismiss message">${icon.close}</button>
    </div>
    <button type="button" class="companion-face" data-c-toggle aria-expanded="false" aria-controls="${id}-panel">
      <span class="companion-figure" data-c-figure aria-hidden="true"><svg></svg></span>
      <span class="companion-label">Study helper</span>
    </button>
    <p class="sr-only" data-c-live aria-live="polite"></p>`;
  const slot = document.querySelector("[data-companion-slot]");
  const quiet = !!slot;
  root.classList.toggle("is-docked", quiet);
  (slot || document.body).appendChild(root);
  if (!quiet) document.body.classList.add("has-companion");

  const $ = (sel) => root.querySelector(sel);
  const panel = $("[data-c-content]").parentElement;
  const bubble = $("[data-c-bubble]");
  const toggle = $("[data-c-toggle]");
  const live = $("[data-c-live]");
  let player = null;
  let playerLoading = null;
  let bubbleTimer = 0;
  let destroyed = false;
  let mode = store.get().prefs.mascot;
  let outfit = store.get().profile.outfit;

  function applyMode() {
    root.dataset.mode = mode;
    if (mode === "off") {
      player?.destroy();
      player = null;
      $("[data-c-figure]").innerHTML = "<svg></svg>";
      return Promise.resolve(null);
    }
    if (player) {
      player.setStill(mode === "still");
      player.setCostume(outfit);
      return Promise.resolve(player);
    }
    // The rig is loaded on demand so pages without the companion never pay for it.
    playerLoading ||= import("../mascot/player.js").then(({ MascotPlayer }) => {
      playerLoading = null;
      if (destroyed || mode === "off") return null;
      player = new MascotPlayer($("[data-c-figure] svg"), { costume: outfit, motion: "DF-01", still: mode === "still", label: "DevFoundy mascot" });
      return player;
    });
    return playerLoading;
  }

  function hideBubble() {
    clearTimeout(bubbleTimer);
    bubble.hidden = true;
  }
  /** Show a line. `announce:false` when the page already announces the same news (e.g. quiz feedback). */
  function say(text, { announce = true, hold = false } = {}) {
    if (destroyed || !text) return;
    if (quiet) {
      const latest = $("[data-c-latest]");
      latest.textContent = text;
      latest.hidden = false;
      return;
    }
    clearTimeout(bubbleTimer);
    if (announce) live.textContent = text;
    if (!panel.hidden) return; // the open panel already shows what's happening
    $("[data-c-line]").textContent = text;
    bubble.hidden = false;
    bubble.classList.remove("is-in");
    void bubble.offsetWidth;
    bubble.classList.add("is-in");
    if (!hold) bubbleTimer = setTimeout(hideBubble, Math.min(9000, 3500 + text.split(/\s+/).length * 220));
  }

  function react(event, data = {}, opts = {}) {
    const r = policy.react(event, data);
    if (!r || destroyed) return null;
    if (r.line && !opts.silent) say(r.line, opts);
    applyMode().then((p) => p?.play(r.motion, { loop: r.loop ?? false, expression: r.expression, then: r.then, thenExpression: r.thenExpression || null }));
    return r;
  }

  /* -------------------------------------------------------------- panel */
  const actionBtns = [...root.querySelectorAll("[data-c-action]")];
  function openPanel(actionId) {
    panel.hidden = false;
    toggle.setAttribute("aria-expanded", "true");
    hideBubble();
    if (actionId) runAction(actionId);
    else (actionBtns[0] || $("[data-c-close]")).focus();
  }
  function closePanel({ focus = true } = {}) {
    if (panel.hidden) return;
    panel.hidden = true;
    toggle.setAttribute("aria-expanded", "false");
    if (focus) toggle.focus();
  }
  function runAction(actionId) {
    const a = actions.find((x) => x.id === actionId);
    if (!a) return;
    actionBtns.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.cAction === actionId)));
    const content = $("[data-c-content]");
    const html = a.run({ say, react, close: closePanel, content });
    if (typeof html === "string") content.innerHTML = html;
    a.after?.(content, { say, react, close: closePanel });
    content.focus({ preventScroll: true });
  }

  const onClick = (e) => {
    if (e.target.closest("[data-c-toggle]")) return panel.hidden ? openPanel() : closePanel();
    if (e.target.closest("[data-c-close]")) return closePanel();
    if (e.target.closest("[data-c-dismiss]")) return hideBubble();
    const act = e.target.closest("[data-c-action]");
    if (act) return runAction(act.dataset.cAction);
    if (e.target.closest(".companion-foot a, [data-c-go]")) closePanel({ focus: false });
  };
  const onKey = (e) => {
    if (e.key === "Escape" && !panel.hidden) {
      e.stopPropagation();
      closePanel();
    }
  };
  const onDocClick = (e) => {
    // Ignore programmatic clicks (the hint action presses the exercise's own Hint button).
    if (e.isTrusted && !panel.hidden && !root.contains(e.target)) closePanel({ focus: false });
  };
  root.addEventListener("click", onClick);
  root.addEventListener("keydown", onKey);
  document.addEventListener("click", onDocClick);

  const unsubscribe = store.subscribe((st) => {
    if (st.prefs.mascot !== mode || st.profile.outfit !== outfit) {
      mode = st.prefs.mascot;
      outfit = st.profile.outfit;
      applyMode();
    }
  });
  applyMode();

  return {
    react,
    say,
    openPanel,
    root,
    destroy() {
      if (destroyed) return;
      destroyed = true;
      clearTimeout(bubbleTimer);
      unsubscribe();
      document.removeEventListener("click", onDocClick);
      player?.destroy();
      root.remove();
      if (!document.querySelector(".companion:not(.is-docked)")) document.body.classList.remove("has-companion");
    },
  };
}
