// Canvas 2D drawing. Reads game state, never changes it.
import { CELL } from "./arenas.js";

const PALETTES = {
  normal: { bg: "#0d1020", floor: "#141933", wall: "#2b3258", wallEdge: "#4a5490", lantern: "#ffd27a", glow: "255,200,110", spark: "#fff3b0", sparkEdge: "#ffb347", wisp: "#8fa8ff", wispChase: "#ff9a5a", wispFlee: "#5a6aa0", text: "#eef0ff", ring: "255,230,160" },
  contrast: { bg: "#000000", floor: "#000000", wall: "#ffffff", wallEdge: "#ffffff", lantern: "#ffff00", glow: "255,255,0", spark: "#ffffff", sparkEdge: "#ffffff", wisp: "#ff00ff", wispChase: "#ff00ff", wispFlee: "#ff00ff", text: "#ffffff", ring: "0,255,255" },
};

function star(ctx, x, y, r, points = 5) {
  ctx.beginPath();
  for (let i = 0; i < points * 2; i++) {
    const rr = i % 2 === 0 ? r : r * 0.45;
    const a = (i / (points * 2)) * Math.PI * 2 - Math.PI / 2;
    ctx.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr);
  }
  ctx.closePath();
}

function spiky(ctx, x, y, r, spikes) {
  ctx.beginPath();
  for (let i = 0; i < spikes * 2; i++) {
    const rr = i % 2 === 0 ? r * 1.5 : r * 0.85;
    const a = (i / (spikes * 2)) * Math.PI * 2;
    ctx.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr);
  }
  ctx.closePath();
}

/**
 * view: { shake: {x, y}, flash: 0..1, outline: 0..1, debug: bool, highContrast: bool, reducedMotion: bool, time }
 */
export function drawGame(ctx, game, view) {
  const P = view.highContrast ? PALETTES.contrast : PALETTES.normal;
  const { width, height } = ctx.canvas;
  ctx.save();
  ctx.fillStyle = P.bg;
  ctx.fillRect(0, 0, width, height);
  ctx.translate(view.shake.x, view.shake.y);

  // Arena
  const grid = game.arena.grid;
  for (let y = 0; y < grid.length; y++) {
    for (let x = 0; x < grid[y].length; x++) {
      if (grid[y][x] === "#") {
        ctx.fillStyle = P.wall;
        ctx.fillRect(x * CELL, y * CELL, CELL, CELL);
        if (view.highContrast) {
          ctx.strokeStyle = "#000";
          ctx.strokeRect(x * CELL + 0.5, y * CELL + 0.5, CELL - 1, CELL - 1);
        }
      } else {
        ctx.fillStyle = P.floor;
        ctx.fillRect(x * CELL, y * CELL, CELL, CELL);
      }
    }
  }

  const L = game.lantern;
  // Light radius is the diegetic light meter.
  const glowR = 40 + L.light * 1.6;
  const g = ctx.createRadialGradient(L.x, L.y, 4, L.x, L.y, glowR);
  g.addColorStop(0, `rgba(${P.glow},0.45)`);
  g.addColorStop(1, `rgba(${P.glow},0)`);
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(L.x, L.y, glowR, 0, Math.PI * 2);
  ctx.fill();
  if (view.highContrast) {
    ctx.strokeStyle = `rgba(${P.glow},0.9)`;
    ctx.setLineDash([6, 6]);
    ctx.beginPath();
    ctx.arc(L.x, L.y, glowR, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  // Sparks: star shape so they read without colour.
  for (const s of game.sparks) {
    ctx.fillStyle = P.spark;
    ctx.strokeStyle = P.sparkEdge;
    ctx.lineWidth = 2;
    star(ctx, s.x, s.y, s.r + 2);
    ctx.fill();
    ctx.stroke();
  }

  // Wisps: shape encodes state (round = wander, spikes = charging/chasing, small dashed = fleeing).
  for (const w of game.wisps) {
    const state = w.brain.state;
    ctx.lineWidth = view.highContrast ? 3 : 2;
    if (state === "chase") {
      ctx.fillStyle = P.wispChase;
      const spikes = w.telegraphT > 0 ? 8 : 6;
      spiky(ctx, w.x, w.y, w.r, spikes);
      ctx.fill();
      if (w.telegraphT > 0) {
        ctx.strokeStyle = P.text;
        ctx.stroke();
      }
    } else if (state === "flee") {
      ctx.strokeStyle = P.wispFlee;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.arc(w.x, w.y, w.r * 0.8, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
    } else {
      ctx.fillStyle = P.wisp;
      ctx.beginPath();
      ctx.arc(w.x, w.y, w.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Lantern
  ctx.fillStyle = P.lantern;
  ctx.beginPath();
  ctx.arc(L.x, L.y, L.r, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = view.outline > 0 ? "#ff4040" : "#000";
  ctx.lineWidth = view.outline > 0 ? 3 + 4 * view.outline : 2;
  ctx.stroke();

  // Pulse ring (static when reduced motion is on)
  if (L.pulseFx > 0) {
    const t = view.reducedMotion ? 1 : 1 - L.pulseFx / 0.35;
    ctx.strokeStyle = `rgba(${P.ring},${view.reducedMotion ? 0.8 : 1 - t})`;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(L.x, L.y, game.tuning.lantern.pulseRadius * t, 0, Math.PI * 2);
    ctx.stroke();
  }

  if (view.debug) drawDebug(ctx, game, P);
  ctx.restore();

  if (view.flash > 0) {
    ctx.fillStyle = `rgba(255,255,255,${view.flash})`;
    ctx.fillRect(0, 0, width, height);
  }
}

function drawDebug(ctx, game, P) {
  ctx.font = "12px monospace";
  ctx.lineWidth = 1;
  for (const w of game.wisps) {
    ctx.strokeStyle = "rgba(255,120,120,0.6)";
    ctx.beginPath();
    ctx.arc(w.x, w.y, game.tuning.wisp.senseRadius, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = P.text;
    ctx.fillText(w.brain.state + (w.telegraphT > 0 ? " (telegraph)" : ""), w.x + 14, w.y - 12);
  }
  ctx.strokeStyle = "rgba(120,255,160,0.8)";
  for (const b of [game.lantern, ...game.wisps, ...game.sparks]) {
    ctx.beginPath();
    ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.fillStyle = "rgba(0,0,0,0.7)";
  ctx.fillRect(8, 440, 330, 32);
  ctx.fillStyle = "#9f9";
  ctx.fillText(`seed ${game.seed}  step ${game.step}  light ${game.lantern.light.toFixed(1)}  sparks ${game.sparks.length}`, 14, 460);
}
