// Original level grids for Tilt Labyrinth.
// Legend: # wall, . floor, o hole, * gem (on floor), S start, G goal.
export const LEVELS = [
  {
    id: "first-tilt",
    name: "First Tilt",
    grid: `
#########
#S..*...#
#.#####.#
#.#...#*#
#.#.G.#.#
#.#...#.#
#*......#
#########`,
  },
  {
    id: "stepping-stones",
    name: "Stepping Stones",
    grid: `
###########
#S..o...*.#
#...o.o...#
#.o.....o.#
#*..o.o...#
#...o...oG#
###########`,
  },
  {
    id: "the-spiral",
    name: "The Spiral",
    grid: `
#############
#S..........#
#.#########.#
#.#*......#.#
#.#.#####.#.#
#.#.#G..#*#.#
#.#.#o#.#.#.#
#.#...*.#...#
#.#######o#.#
#*..........#
#############`,
  },
];
