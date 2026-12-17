// Test helper: steers the marble along a BFS path through every gem, then to the goal.
// Used only by tests to prove each level is completable with the real physics.
import { tileAt } from "../src/logic/level-parser.js";

function bfs(level, from, to) {
  const key = (c, r) => c + "," + r;
  const prev = new Map([[key(from.col, from.row), null]]);
  const queue = [[from.col, from.row]];
  while (queue.length) {
    const [c, r] = queue.shift();
    if (c === to.col && r === to.row) break;
    for (const [dc, dr] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nc = c + dc, nr = r + dr;
      const t = tileAt(level, nc, nr);
      if (t === "#" || t === "o" || prev.has(key(nc, nr))) continue;
      prev.set(key(nc, nr), [c, r]);
      queue.push([nc, nr]);
    }
  }
  const path = [];
  let cur = [to.col, to.row];
  while (cur) { path.unshift(cur); cur = prev.get(key(cur[0], cur[1])); }
  return path;
}

export function planRoute(level) {
  const order = [...level.gems];
  const route = [];
  let at = level.start;
  // Greedy nearest-gem ordering by path length.
  while (order.length) {
    order.sort((a, b) => bfs(level, at, a).length - bfs(level, at, b).length);
    const next = order.shift();
    route.push(...bfs(level, at, next).slice(1));
    at = next;
  }
  route.push(...bfs(level, at, level.goal).slice(1));
  return route.map(([c, r]) => ({ x: c - (level.cols - 1) / 2, z: r - (level.rows - 1) / 2 }));
}

/** Drive the game until the level completes or time runs out. Returns seconds used or null. */
export function autopilot(game, maxSeconds = 120) {
  const level = game.level();
  const route = planRoute(level);
  let i = 0;
  const dt = game.tuning.step;
  const startLevel = game.state.levelIndex;
  for (let t = 0; t < maxSeconds; t += dt) {
    if (game.state.screen !== "playing" || game.state.levelIndex !== startLevel) return t;
    const m = game.state.marble;
    if (m.falling > 0) i = 0;
    while (i < route.length - 1 && Math.hypot(route[i].x - m.x, route[i].z - m.z) < 0.25) i++;
    const target = route[i];
    // PD controller: steer towards the waypoint, braking on velocity.
    const ex = target.x - m.x, ez = target.z - m.z;
    const ux = 2.2 * ex - 0.9 * m.vx;
    const uz = 2.2 * ez - 0.9 * m.vz;
    game.setInput(Math.max(-1, Math.min(1, ux)), Math.max(-1, Math.min(1, -uz)));
    game.simulate(dt);
  }
  return null;
}
