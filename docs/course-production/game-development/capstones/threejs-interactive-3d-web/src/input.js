// Browser input: keyboard, pointer drag and gamepad, merged into one tilt vector and pause presses.
import { createActionMap, radialDeadzone, combineTilt, clampLength } from "./logic/actions.js";

const DRAG_PIXELS = 90; // drag distance for full tilt

export function createInput({ canvas, game, ui }) {
  const actions = createActionMap();
  let pointer = { x: 0, y: 0 };
  let dragOrigin = null;
  let padPrev = {};

  const isFormControl = (el) => el && el.closest && el.closest("input, select, textarea");

  window.addEventListener("keydown", (e) => {
    if (isFormControl(e.target) && e.code !== "Escape") return; // let range inputs use arrows
    const action = actions.keyDown(e.code, e.repeat);
    if (!action || action === "confirm") return; // Enter activates focused buttons natively
    if (action === "pause") {
      e.preventDefault();
      return;
    }
    if (game.state.screen === "playing") e.preventDefault(); // stop arrow keys scrolling while playing
  });
  window.addEventListener("keyup", (e) => actions.keyUp(e.code));
  window.addEventListener("blur", () => {
    actions.clear();
    pointer = { x: 0, y: 0 };
    dragOrigin = null;
    game.send("hidden");
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) game.send("hidden");
  });

  canvas.addEventListener("pointerdown", (e) => {
    if (game.state.screen !== "playing") return;
    canvas.setPointerCapture(e.pointerId);
    dragOrigin = { x: e.clientX, y: e.clientY };
  });
  canvas.addEventListener("pointermove", (e) => {
    if (!dragOrigin || !canvas.hasPointerCapture(e.pointerId)) return;
    pointer = clampLength((e.clientX - dragOrigin.x) / DRAG_PIXELS, -(e.clientY - dragOrigin.y) / DRAG_PIXELS);
  });
  const endDrag = () => { dragOrigin = null; pointer = { x: 0, y: 0 }; };
  canvas.addEventListener("pointerup", endDrag);
  canvas.addEventListener("pointercancel", endDrag);

  function edge(pad, index) {
    const down = Boolean(pad.buttons[index] && pad.buttons[index].pressed);
    const was = Boolean(padPrev[index]);
    padPrev[index] = down;
    return down && !was;
  }

  function pollGamepad() {
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    const pad = [...pads].find((p) => p && p.connected && p.mapping === "standard");
    if (!pad) return { x: 0, y: 0 };
    if (edge(pad, 9)) actions.press("pause");
    const inMenu = game.state.screen !== "playing" || ui.isSettingsOpen();
    if (inMenu) {
      if (edge(pad, 12)) ui.moveFocus(-1);
      if (edge(pad, 13)) ui.moveFocus(1);
      if (edge(pad, 0)) ui.activateFocused();
    }
    const stick = radialDeadzone(pad.axes[0] || 0, pad.axes[1] || 0, 0.15, 0.95);
    return { x: stick.x, y: -stick.y }; // standard mapping: axes[1] is positive downwards
  }

  /** Call once per frame. */
  function poll() {
    const padVector = pollGamepad();
    if (actions.consumePressed("pause")) {
      if (ui.isSettingsOpen()) ui.closeSettings();
      else if (game.state.screen === "playing") game.send("pause");
      else if (game.state.screen === "paused") game.send("resume");
    }
    const tilt = game.state.screen === "playing" ? combineTilt(actions.keyboardVector(), pointer, padVector) : { x: 0, y: 0 };
    game.setInput(tilt.x, tilt.y);
  }

  return { poll, actions };
}
