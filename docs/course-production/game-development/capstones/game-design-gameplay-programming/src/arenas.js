// Three hand-designed arenas as data. Legend: # wall, . floor, L lantern start, W wisp spawn, s spark spawn.
// Arena 1 introduces one slow wisp far from the start; arena 2 puts sparks on wisp patrol lines;
// arena 3 combines crossing wisps with a narrow middle.
export const CELL = 40;

export const ARENAS = [
  {
    id: "quiet-hollow",
    name: "Quiet Hollow",
    goal: 8,
    tuning: { wisp: { chaseSpeed: 130 } },
    grid: [
      "####################",
      "#..................#",
      "#..L...........s...#",
      "#..................#",
      "#.....s......###...#",
      "#............#.....#",
      "#....###.....#..W..#",
      "#......#...........#",
      "#..s...#.......s...#",
      "#..................#",
      "#.........s........#",
      "####################",
    ],
  },
  {
    id: "spark-lane",
    name: "Spark Lane",
    goal: 10,
    tuning: { wisp: { chaseSpeed: 150 } },
    grid: [
      "####################",
      "#L.......#.........#",
      "#........#....s....#",
      "#...s....#.........#",
      "#..............W...#",
      "#####......s.......#",
      "#..........#####...#",
      "#...W..s...........#",
      "#..........#.......#",
      "#....s.....#...s...#",
      "#..........#.......#",
      "####################",
    ],
  },
  {
    id: "crossing-winds",
    name: "Crossing Winds",
    goal: 12,
    tuning: { wisp: { chaseSpeed: 165 }, spark: { spawnEvery: 1.5 } },
    grid: [
      "####################",
      "#.s......#.......s.#",
      "#........#.........#",
      "#...W....#....W....#",
      "#..................#",
      "####...######...####",
      "#..................#",
      "#........L.........#",
      "#...s....#.....s...#",
      "#........#....W....#",
      "#.s......#.......s.#",
      "####################",
    ],
  },
];

export function parseArena(arena) {
  const grid = arena.grid;
  const rows = grid.length;
  const cols = grid[0].length;
  const out = { rows, cols, lantern: null, wisps: [], sparks: [], walls: [] };
  for (let y = 0; y < rows; y++) {
    if (grid[y].length !== cols) throw new Error(`${arena.id}: row ${y} has ${grid[y].length} columns, expected ${cols}`);
    for (let x = 0; x < cols; x++) {
      const ch = grid[y][x];
      const centre = { x: (x + 0.5) * CELL, y: (y + 0.5) * CELL, cx: x, cy: y };
      if (ch === "#") out.walls.push(centre);
      else if (ch === "L") out.lantern = centre;
      else if (ch === "W") out.wisps.push(centre);
      else if (ch === "s") out.sparks.push(centre);
      else if (ch !== ".") throw new Error(`${arena.id}: unknown cell "${ch}" at ${x},${y}`);
    }
  }
  if (!out.lantern) throw new Error(`${arena.id}: no lantern start`);
  return out;
}

export function solidChecker(arena) {
  const grid = arena.grid;
  return (cx, cy) => cy < 0 || cy >= grid.length || cx < 0 || cx >= grid[0].length || grid[cy][cx] === "#";
}

/** Gating check: every spark spawn and wisp spawn must be reachable from the lantern start. */
export function unreachableCells(arena) {
  const p = parseArena(arena);
  const solid = solidChecker(arena);
  const seen = new Set([p.lantern.cx + "," + p.lantern.cy]);
  const queue = [[p.lantern.cx, p.lantern.cy]];
  while (queue.length) {
    const [x, y] = queue.shift();
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nx = x + dx, ny = y + dy, key = nx + "," + ny;
      if (!solid(nx, ny) && !seen.has(key)) { seen.add(key); queue.push([nx, ny]); }
    }
  }
  return [...p.sparks, ...p.wisps].filter((c) => !seen.has(c.cx + "," + c.cy)).map((c) => c.cx + "," + c.cy);
}
