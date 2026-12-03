import run from "aocrunner";
import { parseGrid } from "../utils/index.js";

const parseInput = (rawInput: string) => rawInput;

const part1 = (rawInput: string) => {
  const input = parseInput(rawInput);
  const grid = parseGrid(input);
  let squareCount = 0;

  grid.forEach((row, y) => {
    row.forEach((spot, x) => {
      let squareSize = 1;

      if (spot === ".") return;

      while (true) {
        const a = spot;
        const b = grid[y + squareSize]?.[x];
        const c = grid[y]?.[x + squareSize];
        const d = grid[y + squareSize]?.[x + squareSize];

        if ([a, b, c, d].some((corner) => corner === undefined)) {
          break;
        }

        if ([a, b, c, d].every((corner) => corner === "#")) {
          squareCount += 1;
        }

        squareSize += 1;
      }
    });
  });

  return squareCount;
};

const part2 = (rawInput: string) => {
  const input = parseInput(rawInput);

  return;
};

run({
  part1: {
    tests: [
      {
        input: `#.###
.##.#
##.##
.#.#.
.##.#`,
        expected: 1,
      },
      {
        input: `#..#
.##.
.##.
#..#`,
        expected: 2,
      },
      {
        input: `#...#..
.......
..#...#
.......
#...#..
.......
..#...#`,
        expected: 2,
      },
      {
        input: `#.#.#
.....
#.#.#
.....
#.#.#`,
        expected: 5,
      },
      {
        input: `#####
#####
#####
#####
#####`,
        expected: 30,
      },
    ],
    solution: part1,
  },
  part2: {
    tests: [
      // {
      //   input: ``,
      //   expected: "",
      // },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  onlyTests: false,
});
