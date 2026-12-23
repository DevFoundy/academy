// Parse and validate a text-grid level. Pure: no three.js, no DOM.
export const TILE = 1;

const KNOWN = new Set(["#", ".", "o", "*", "S", "G"]);

/**
 * @param {string} text  grid text
 * @param {string} [name] level name used in error messages
 * @returns {{cols:number, rows:number, cells:Array, walls:Array, holes:Array, gems:Array, floors:Array, start:object, goal:object, grid:string[]}}
 */
export function parseLevel(text, name = "level") {
  const lines = text.trim().split("\n").map((l) => l.trimEnd());
  const rows = lines.length;
  const cols = lines[0].length;
  if (rows < 3 || cols < 3) throw new Error(`${name}: grid must be at least 3 x 3`);
  lines.forEach((l, r) => {
    if (l.length !== cols) throw new Error(`${name}: row ${r} has ${l.length} columns, expected ${cols}`);
  });
  const out = { cols, rows, grid: lines, cells: [], walls: [], holes: [], gems: [], floors: [], start: null, goal: null };
  let starts = 0;
  let goals = 0;
  lines.forEach((line, row) => {
    [...line].forEach((ch, col) => {
      if (!KNOWN.has(ch)) throw new Error(`${name}: unknown tile "${ch}" at row ${row}, column ${col}`);
      const cell = { col, row, ...cellToWorld(col, row, cols, rows), type: typeOf(ch) };
      out.cells.push(cell);
      if (ch === "#") out.walls.push(cell);
      else if (ch === "o") out.holes.push(cell);
      else {
        out.floors.push(cell);
        if (ch === "*") out.gems.push(cell);
        if (ch === "S") { out.start = cell; starts++; }
        if (ch === "G") { out.goal = cell; goals++; }
      }
    });
  });
  if (starts !== 1) throw new Error(`${name}: needs exactly one start (S), found ${starts}`);
  if (goals !== 1) throw new Error(`${name}: needs exactly one goal (G), found ${goals}`);
  return out;
}

function typeOf(ch) {
  return { "#": "wall", ".": "floor", o: "hole", "*": "gem", S: "start", G: "goal" }[ch];
}

export function cellToWorld(col, row, cols, rows, tile = TILE) {
  return { x: (col - (cols - 1) / 2) * tile, z: (row - (rows - 1) / 2) * tile };
}

export function worldToCell(x, z, cols, rows, tile = TILE) {
  return { col: Math.round(x / tile + (cols - 1) / 2), row: Math.round(z / tile + (rows - 1) / 2) };
}

export function tileAt(level, col, row) {
  if (row < 0 || row >= level.rows || col < 0 || col >= level.cols) return "#";
  return level.grid[row][col];
}

/** Flood fill from the start over non-wall, non-hole cells; true if the goal and every gem are reachable. */
export function isSolvable(level) {
  const seen = new Set();
  const stack = [[level.start.col, level.start.row]];
  while (stack.length) {
    const [c, r] = stack.pop();
    const key = c + "," + r;
    if (seen.has(key)) continue;
    const t = tileAt(level, c, r);
    if (t === "#" || t === "o") continue;
    seen.add(key);
    stack.push([c + 1, r], [c - 1, r], [c, r + 1], [c, r - 1]);
  }
  const reach = (cell) => seen.has(cell.col + "," + cell.row);
  return reach(level.goal) && level.gems.every(reach);
}
