/*
 * Academy mascot player: drives one inline <svg> with the vendored rig.
 *
 * Differences from the mascot lab's site/js/mascot.js (written for a static page):
 *  - one shared rAF loop that STOPS when no player needs frames;
 *  - destroy() disconnects observers/listeners so SPA view changes don't leak;
 *  - follows prefers-reduced-motion live, plus an explicit `still` mode (user pref);
 *  - idle loops settle to a still pose after a while (battery on low-power devices);
 *  - one-shot reactions can hand over to a follow-up loop (`then`).
 * Still mode renders each motion's poster frame, so reactions still read (face + pose).
 */
import { MOTION_BY_ID } from "./motions.js";
import { stageMarkup, collect, makeApplier, evaluate, stillSVG } from "./engine.js";

const reduceMQ = typeof matchMedia === "function" ? matchMedia("(prefers-reduced-motion: reduce)") : { matches: true, addEventListener() {}, removeEventListener() {} };
const active = new Set();
let raf = 0;
let last = 0;

function frame(now) {
  const dt = Math.min(0.1, (now - last) / 1000);
  last = now;
  for (const p of active) p._tick(dt);
  raf = [...active].some((p) => p._wantsFrames()) ? requestAnimationFrame(frame) : 0;
}
function wake() {
  if (raf || ![...active].some((p) => p._wantsFrames())) return;
  last = performance.now();
  raf = requestAnimationFrame(frame);
}

export const IDLE_SETTLE_S = 14;
/** Cross-fade between motions when a reaction interrupts another pose (seconds). */
export const BLEND_S = 0.16;
const PROPS = ["x", "y", "sx", "sy", "rot", "op"];
const IDENT = { x: 0, y: 0, sx: 1, sy: 1, rot: 0, op: 1 };
function mixPose(from, to, k) {
  const n = {};
  for (const id in to.n) {
    const a = from.n[id] || IDENT;
    const b = to.n[id];
    n[id] = {};
    for (const p of PROPS) n[id][p] = a[p] + (b[p] - a[p]) * k;
  }
  return { ...to, n };
}

export class MascotPlayer {
  /**
   * @param {SVGSVGElement} svg  empty <svg viewBox="0 0 512 512"> in a fixed-size box
   * @param {{costume?:string, motion?:string, still?:boolean, label?:string, expression?:string|null}} opts
   */
  constructor(svg, { costume = "core", motion = "DF-01", still = false, label = "DevFoundy mascot", expression = null } = {}) {
    this.svg = svg;
    this.costume = costume;
    this.label = label;
    this.userStill = still;
    this.visible = true;
    this.destroyed = false;
    svg.setAttribute("viewBox", "0 0 512 512");
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", label);
    svg.setAttribute("focusable", "false");
    this._onReduce = () => this._restill();
    reduceMQ.addEventListener?.("change", this._onReduce);
    this._io = typeof IntersectionObserver === "function" ? new IntersectionObserver(([e]) => ((this.visible = e.isIntersecting), wake()), { rootMargin: "60px" }) : null;
    this._io?.observe(svg);
    this._onVis = () => wake();
    document.addEventListener("visibilitychange", this._onVis);
    active.add(this);
    this.play(motion, { loop: MOTION_BY_ID[motion]?.loop, expression });
  }

  get still() {
    return this.userStill || reduceMQ.matches;
  }

  /** Play a motion. One-shots hold their last frame unless `then` names a loop to continue with. */
  play(id, { loop, expression = null, then = null, thenExpression = null } = {}) {
    if (this.destroyed) return this;
    const act = MOTION_BY_ID[id] || MOTION_BY_ID["DF-01"];
    this.act = act;
    this.loop = loop ?? act.loop;
    this.expr = expression;
    this.then = then;
    this.thenExpr = thenExpression;
    this.t = this.still ? act.poster : 0;
    this.idleFor = 0;
    this.settled = false;
    // Blend from wherever the previous motion left the rig (no snapping between states).
    this.blendFrom = !this.still && this.lastPose ? this.lastPose : null;
    this.blendT = 0;
    this.svg.innerHTML = stageMarkup(this.costume, act, evaluate(act, this.t, { expression }));
    this.map = collect(this.svg);
    this.apply = makeApplier(this.costume, act);
    this.dirty = true;
    this._draw();
    wake();
    return this;
  }

  setCostume(costume) {
    if (costume === this.costume) return;
    this.costume = costume;
    this.play(this.act.id, { loop: this.loop, expression: this.expr, then: this.then, thenExpression: this.thenExpr });
  }

  setStill(still) {
    this.userStill = !!still;
    this._restill();
  }

  _restill() {
    if (this.destroyed) return;
    if (this.still) {
      this.t = this.act.poster;
      this.dirty = true;
      this._draw();
    }
    wake();
  }

  _wantsFrames() {
    return !this.destroyed && this.visible && !document.hidden && !this.still && !this.settled;
  }

  _tick(dt) {
    if (!this._wantsFrames()) return;
    const a = this.act;
    this.t += dt;
    if (this.blendFrom) this.blendT += dt;
    if (this.t >= a.dur) {
      if (this.loop) {
        this.t %= a.dur;
        this.idleFor += a.dur;
        // Settle quietly at the loop's start pose (loop endpoints match) instead of looping forever.
        if (this.idleFor >= IDLE_SETTLE_S) {
          this.t = 0;
          this.settled = true;
        }
      } else if (this.then) {
        const next = this.then;
        const ex = this.thenExpr;
        this.play(next, { loop: true, expression: ex });
        return;
      } else {
        this.t = a.dur;
        this.settled = true;
      }
    }
    this.dirty = true;
    this._draw();
  }

  _draw() {
    if (!this.dirty) return;
    this.dirty = false;
    let pose = evaluate(this.act, Math.min(this.t, this.act.dur), { expression: this.expr });
    if (this.blendFrom) {
      const k = Math.min(1, this.blendT / BLEND_S);
      if (k >= 1) this.blendFrom = null;
      else pose = mixPose(this.blendFrom, pose, k * k * (3 - 2 * k));
    }
    this.lastPose = pose;
    this.apply(this.map, pose);
  }

  destroy() {
    if (this.destroyed) return;
    this.destroyed = true;
    active.delete(this);
    this._io?.disconnect();
    reduceMQ.removeEventListener?.("change", this._onReduce);
    document.removeEventListener("visibilitychange", this._onVis);
  }
}

/** Number of live players (tests / leak checks). */
export const activePlayers = () => active.size;

/** Static SVG markup of the mascot (avatars, previews). No animation, no timers. */
export function mascotStill(costume = "core", { expression = "happy", size = 96, label = "DevFoundy mascot" } = {}) {
  return stillSVG(costume, MOTION_BY_ID["DF-01"], 0, { expression, size, label });
}
