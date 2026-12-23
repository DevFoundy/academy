// DOM layer: HUD, menus, settings, announcements and focus management.
import { formatTime } from "./logic/storage.js";

const PANELS = ["title", "paused", "levelComplete", "gameComplete"];

export function createUI({ game, levels, canvas }) {
  const $ = (sel) => document.querySelector(sel);
  const panels = Object.fromEntries(PANELS.map((name) => [name, $(`#screen-${name}`)]));
  const settingsPanel = $("#screen-settings");
  const form = $("#settings-form");
  const hud = { level: $("#hud-level"), gems: $("#hud-gems"), time: $("#hud-time"), falls: $("#hud-falls") };
  const shown = { level: "", gems: "", time: "", falls: "" };
  const announcer = $("#announcer");
  let settingsOpen = false;
  let focusBeforeSettings = null;
  let onSettingsChange = () => {};

  // ---- announcements: coalesce bursts into one short message
  let pending = [];
  let flushTimer = 0;
  function announce(text, kind = text) {
    pending = pending.filter((p) => p.kind !== kind);
    pending.push({ kind, text });
    clearTimeout(flushTimer);
    flushTimer = setTimeout(() => {
      announcer.textContent = pending.map((p) => p.text).join(" ");
      pending = [];
    }, 250);
  }

  // ---- HUD: write only when the visible text changes
  function setText(key, text) {
    if (shown[key] !== text) { hud[key].textContent = text; shown[key] = text; }
  }
  function update(state) {
    setText("level", `${state.levelIndex + 1} / ${state.levelCount}`);
    setText("gems", `${state.gemsCollected} / ${state.gemsTotal}`);
    setText("time", formatTime(state.elapsed));
    setText("falls", String(state.falls));
  }

  function renderBestLists(state) {
    document.querySelectorAll("[data-best-list]").forEach((ul) => {
      ul.replaceChildren(
        ...levels.map((l) => {
          const li = document.createElement("li");
          const t = state.best[l.id];
          li.textContent = `${l.name}: ${t ? formatTime(t) : "not completed yet"}`;
          return li;
        })
      );
    });
  }

  function firstButton(panel) {
    return panel.querySelector("button");
  }

  function showScreen(state) {
    for (const [name, panel] of Object.entries(panels)) panel.hidden = name !== state.screen;
    if (settingsOpen) closeSettings(false);
    if (state.screen === "levelComplete") {
      const last = game.isLastLevel();
      const next = $("#next-button");
      next.textContent = last ? "See results" : "Next level";
      next.dataset.action = last ? "finish" : "next";
      const best = state.best[state.levelId];
      $("#complete-summary").textContent =
        `${state.levelName} in ${formatTime(state.lastTime)} with ${state.falls} ${state.falls === 1 ? "fall" : "falls"}. ` +
        (state.lastImproved ? "New best time!" : `Best: ${formatTime(best)}.`);
    }
    if (state.screen === "title" || state.screen === "gameComplete") renderBestLists(state);
    const panel = panels[state.screen];
    if (panel) firstButton(panel).focus();
    else canvas.focus({ preventScroll: true });
  }

  // ---- settings
  function fillSettings(settings) {
    form.reducedMotion.checked = settings.reducedMotion;
    form.sensitivity.value = String(settings.sensitivity);
    form.sensitivityOut.value = `${Math.round(settings.sensitivity * 100)}%`;
    form.invertY.checked = settings.invertY;
    form.shadows.checked = settings.shadows;
  }
  form.addEventListener("input", () => {
    const change = {
      reducedMotion: form.reducedMotion.checked,
      sensitivity: Number(form.sensitivity.value),
      invertY: form.invertY.checked,
      shadows: form.shadows.checked,
    };
    form.sensitivityOut.value = `${Math.round(change.sensitivity * 100)}%`;
    game.updateSettings(change);
    onSettingsChange(change);
  });
  function openSettings() {
    focusBeforeSettings = document.activeElement;
    fillSettings(game.state.settings);
    settingsPanel.hidden = false;
    settingsOpen = true;
    form.reducedMotion.focus();
  }
  function closeSettings(restoreFocus = true) {
    settingsPanel.hidden = true;
    settingsOpen = false;
    if (restoreFocus && focusBeforeSettings) focusBeforeSettings.focus();
  }

  // ---- one delegated click handler for every menu button
  document.querySelector("#stage").addEventListener("click", (event) => {
    const button = event.target.closest("button[data-action]");
    if (!button) return;
    const action = button.dataset.action;
    if (action === "open-settings") openSettings();
    else if (action === "close-settings") closeSettings();
    else game.send(action);
  });

  // ---- gamepad menu navigation: move focus among visible buttons
  function visibleButtons() {
    const panel = settingsOpen ? settingsPanel : panels[game.state.screen];
    return panel ? [...panel.querySelectorAll("button, input")] : [];
  }
  function moveFocus(delta) {
    const list = visibleButtons();
    if (!list.length) return;
    const i = list.indexOf(document.activeElement);
    list[(i + delta + list.length) % list.length].focus();
  }
  function activateFocused() {
    const list = visibleButtons();
    const el = list.includes(document.activeElement) ? document.activeElement : list[0];
    if (el) el.click();
  }

  game.events.on("screen", () => showScreen(game.state));
  game.events.on("level", (e) => announce(`Level ${e.index + 1}: ${e.name}. Collect ${game.state.gemsTotal} gems.`, "level"));
  game.events.on("gem", (e) => announce(`Gem collected, ${e.collected} of ${e.total}.`, "gem"));
  game.events.on("goalOpen", () => announce("All gems collected. The exit is open.", "goal"));
  game.events.on("fall", () => announce("Fell into a hole. Back to the start.", "fall"));
  game.events.on("complete", (e) => announce(`Level complete in ${formatTime(e.time)}.${e.improved ? " New best time." : ""}`, "complete"));
  game.events.on("screen", (e) => { if (e.to === "paused") announce("Paused.", "screen"); });

  showScreen(game.state);
  update(game.state);

  return {
    update,
    announce,
    isSettingsOpen: () => settingsOpen,
    closeSettings,
    moveFocus,
    activateFocused,
    onSettings(fn) { onSettingsChange = fn; },
    showNotice(text) { const n = $("#gfx-notice"); n.textContent = text; n.hidden = !text; },
    showNoWebGL() { $("#no-webgl").hidden = false; },
  };
}
