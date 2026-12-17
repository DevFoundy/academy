// Collision helpers: circle overlap, spatial-hash broad phase, circle vs tile grid.
export function circlesOverlap(a, b) {
  const dx = a.x - b.x;
  const dy = a.y - b.y;
  const r = a.r + b.r;
  return dx * dx + dy * dy < r * r;
}

/** Spatial hash broad phase: pairs of ids whose bounding boxes share a cell, sorted, unique. */
export function broadPhasePairs(entities, cellSize) {
  const cells = new Map();
  for (const e of entities) {
    const x0 = Math.floor((e.x - e.r) / cellSize);
    const x1 = Math.floor((e.x + e.r) / cellSize);
    const y0 = Math.floor((e.y - e.r) / cellSize);
    const y1 = Math.floor((e.y + e.r) / cellSize);
    for (let cx = x0; cx <= x1; cx++) {
      for (let cy = y0; cy <= y1; cy++) {
        const key = cx + "," + cy;
        if (!cells.has(key)) cells.set(key, []);
        cells.get(key).push(e.id);
      }
    }
  }
  const seen = new Set();
  const pairs = [];
  for (const ids of cells.values()) {
    for (let i = 0; i < ids.length; i++) {
      for (let j = i + 1; j < ids.length; j++) {
        const a = Math.min(ids[i], ids[j]);
        const b = Math.max(ids[i], ids[j]);
        const key = a + ":" + b;
        if (!seen.has(key)) {
          seen.add(key);
          pairs.push([a, b]);
        }
      }
    }
  }
  return pairs.sort((p, q) => p[0] - q[0] || p[1] - q[1]);
}

/**
 * Push a circle body ({x, y, r, vx, vy}) out of solid grid cells.
 * isSolid(cx, cy) returns true for walls (and outside the map). Returns true if it hit something.
 */
export function resolveCircleVsGrid(body, isSolid, cellSize) {
  let hit = false;
  for (let pass = 0; pass < 3; pass++) {
    let moved = false;
    const x0 = Math.floor((body.x - body.r) / cellSize);
    const x1 = Math.floor((body.x + body.r) / cellSize);
    const y0 = Math.floor((body.y - body.r) / cellSize);
    const y1 = Math.floor((body.y + body.r) / cellSize);
    for (let cy = y0; cy <= y1; cy++) {
      for (let cx = x0; cx <= x1; cx++) {
        if (!isSolid(cx, cy)) continue;
        const left = cx * cellSize;
        const top = cy * cellSize;
        const nx = Math.max(left, Math.min(body.x, left + cellSize));
        const ny = Math.max(top, Math.min(body.y, top + cellSize));
        let dx = body.x - nx;
        let dy = body.y - ny;
        let d2 = dx * dx + dy * dy;
        if (d2 >= body.r * body.r) continue;
        let d = Math.sqrt(d2);
        if (d === 0) {
          // Centre inside the cell: push out along the shallowest axis.
          const pushL = body.x - left, pushR = left + cellSize - body.x;
          const pushT = body.y - top, pushB = top + cellSize - body.y;
          const m = Math.min(pushL, pushR, pushT, pushB);
          if (m === pushL) { dx = -1; dy = 0; d = -pushL; }
          else if (m === pushR) { dx = 1; dy = 0; d = -pushR; }
          else if (m === pushT) { dx = 0; dy = -1; d = -pushT; }
          else { dx = 0; dy = 1; d = -pushB; }
          body.x += dx * (body.r - d);
          body.y += dy * (body.r - d);
        } else {
          const push = body.r - d;
          body.x += (dx / d) * push;
          body.y += (dy / d) * push;
          dx /= d; dy /= d;
        }
        const vn = body.vx * dx + body.vy * dy;
        if (vn < 0) {
          body.vx -= vn * dx;
          body.vy -= vn * dy;
        }
        hit = moved = true;
      }
    }
    if (!moved) break;
  }
  return hit;
}
