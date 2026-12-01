import run from "aocrunner";

const parseInput = (rawInput: string) => rawInput;

const part1 = (rawInput: string) => {
  const input = parseInput(rawInput);

  const ids = input.split("\n").map(Number);
  const idMap = new Map<number, number>();

  ids.forEach((id) => {
    if (idMap.has(id)) {
      idMap.set(id, idMap.get(id) + 1);
    } else {
      idMap.set(id, 1);
    }
  });

  const sortedMap = [...idMap].sort((a, b) => b[1] - a[1]);

  return sortedMap[0][0] * sortedMap[1][0] * sortedMap[2][0];
};

const part2 = (rawInput: string) => {
  const input = parseInput(rawInput);

  const ids = input.split("\n").map(Number);
  const idMap = new Map<number, number>();

  ids.forEach((id) => {
    if (idMap.has(id)) {
      idMap.set(id, idMap.get(id) + 1);
    } else {
      idMap.set(id, 1);
    }
  });

  const sortedMap = [...idMap].sort((a, b) => a[1] - b[1]);

  return sortedMap[0][0] * sortedMap[1][0] * sortedMap[2][0];
};

run({
  part1: {
    tests: [
      {
        input: `57
57
55
57
76
78
57
45
43
78
43
76
43
78
57
45
57
76
43
43
76`,
        expected: 186276,
      },
    ],
    solution: part1,
  },
  part2: {
    tests: [
      {
        input: `57
57
55
57
76
78
57
45
43
78
43
76
43
78
57
45
57
76
43
43
76`,
        expected: 193050,
      },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  onlyTests: false,
});
