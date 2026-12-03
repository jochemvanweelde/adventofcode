import run from "aocrunner";

const parseInput = (rawInput: string) => rawInput;

//roygbv
const colorPath = {
  r: 1,
  o: 2,
  y: 3,
  g: 4,
  b: 5,
  v: 6,
};
type Color = keyof typeof colorPath;

function getDistance(c1: Color, c2: Color): number {
  const currPos = colorPath[c1];
  const goalPos = colorPath[c2];

  if (goalPos === currPos) {
    return 6;
  }

  if (goalPos > currPos) {
    return goalPos - currPos;
  }

  if (goalPos < currPos) {
    return goalPos - currPos + 6;
  }
}

function runProgram(program: Color[]) {
  return program.reduce(
    (prev, curr) => {
      return {
        distance: prev.distance + getDistance(prev.color, curr),
        color: curr,
      };
    },
    {
      distance: 0,
      color: "r" as Color,
    },
  );
}

const part1 = (rawInput: string) => {
  const input = parseInput(rawInput);
  const program = input.split("") as Color[];

  const programResult = runProgram(program);

  return programResult.distance;
};

const part2 = (rawInput: string) => {
  const input = parseInput(rawInput);
  const program = input.split("") as Color[];

  const sortProgram = program.sort((c1, c2) => {
    return getDistance("r", c2) - getDistance("r", c1);
  });

  const programResult = runProgram(sortProgram);

  return programResult.distance;
};

run({
  part1: {
    tests: [
      {
        input: `obbvb`,
        expected: 16,
      },
      {
        input: `roygbv`,
        expected: 11,
      },
      {
        input: `vbgyor`,
        expected: 30,
      },
      {
        input: `vvvvvv`,
        expected: 35,
      },
    ],
    solution: part1,
  },
  part2: {
    tests: [
      {
        input: `rybryb`,
        expected: 32,
      },
      {
        input: `vrvbvg`,
        expected: 33,
      },
      {
        input: `groovyyoyo`,
        expected: 55,
      },
      {
        input: `roygbvroygbvroygbv`,
        expected: 103,
      },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  onlyTests: false,
});
