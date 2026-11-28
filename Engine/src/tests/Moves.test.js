
import { describe, it, expect } from "vitest";

import { moveU, moveUReverse, moveUDouble } from "../../src/cube/moves/UMoves.js";
import { moveD, moveDReverse, moveDDouble } from "../../src/cube/moves/DMoves.js";
import { moveR, moveRReverse, moveRDouble } from "../../src/cube/moves/RMoves.js";
import { moveL, moveLReverse, moveLDouble } from "../../src/cube/moves/LMoves.js";
import { moveF, moveFReverse, moveFDouble } from "../../src/cube/moves/FMoves.js";
import { moveB, moveBReverse, moveBDouble } from "../../src/cube/moves/BMoves.js";

const solvedCube = {
  cp: [0, 1, 2, 3, 4, 5, 6, 7],
  co: [0, 0, 0, 0, 0, 0, 0, 0],
  ep: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
  eo: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
};

const moves = [
  { name: "U", clockwise: moveU, reverse: moveUReverse, double: moveUDouble },
  { name: "D", clockwise: moveD, reverse: moveDReverse, double: moveDDouble },
  { name: "R", clockwise: moveR, reverse: moveRReverse, double: moveRDouble },
  { name: "L", clockwise: moveL, reverse: moveLReverse, double: moveLDouble },
  { name: "F", clockwise: moveF, reverse: moveFReverse, double: moveFDouble },
  { name: "B", clockwise: moveB, reverse: moveBReverse, double: moveBDouble },
];

function permutationParity(permutation) {
  let inversions = 0;

  for (let i = 0; i < permutation.length; i++) {
    for (let j = i + 1; j < permutation.length; j++) {
      if (permutation[i] > permutation[j]) {
        inversions++;
      }
    }
  }

  return inversions % 2;
}

function validateCube(cube) {
  expect([...cube.cp].sort((a, b) => a - b)).toEqual([
    0, 1, 2, 3, 4, 5, 6, 7,
  ]);

  expect([...cube.ep].sort((a, b) => a - b)).toEqual([
    0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11,
  ]);

  expect(
    cube.co.reduce((sum, value) => sum + value, 0) % 3
  ).toBe(0);

  expect(
    cube.eo.reduce((sum, value) => sum + value, 0) % 2
  ).toBe(0);

  expect(permutationParity(cube.cp)).toBe(
    permutationParity(cube.ep)
  );
}

describe("Rubik's Cube Moves", () => {
  moves.forEach(({ name, clockwise, reverse, double }) => {
    describe(`${name} move`, () => {
      it("should produce a valid cube", () => {
        validateCube(clockwise(solvedCube));
      });

      it("should restore the cube after clockwise + reverse", () => {
        expect(reverse(clockwise(solvedCube))).toEqual(solvedCube);
      });

      it("should restore the cube after reverse + clockwise", () => {
        expect(clockwise(reverse(solvedCube))).toEqual(solvedCube);
      });

      it("should restore the cube after four clockwise turns", () => {
        let result = solvedCube;

        result = clockwise(result);
        result = clockwise(result);
        result = clockwise(result);
        result = clockwise(result);

        expect(result).toEqual(solvedCube);
      });

      it("should make double turn equal to two clockwise turns", () => {
        const twoTurns = clockwise(clockwise(solvedCube));

        expect(double(solvedCube)).toEqual(twoTurns);
      });

      it("should preserve cube validity after reverse and double turns", () => {
        validateCube(reverse(solvedCube));
        validateCube(double(solvedCube));
      });
    });
  });
});
