
import { describe, it, expect } from "vitest";
import { applyMoves } from "../cube/moves/applyMove";
import { solver } from "../solver/solver";

const solvedCube = {
  cp: [0, 1, 2, 3, 4, 5, 6, 7],
  co: Array(8).fill(0),
  ep: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
  eo: Array(12).fill(0),
};

const scrambles = [
  "R U F2 L' D B U2 B2 R2"
];

describe("Complete Rubik's Cube Solver", () => {
  it.each(scrambles)(
    "should solve scramble: %s",
    (scramble) => {
      // 1. Scramble the solved cube
      const scrambledCube = applyMoves(
        solvedCube,
        scramble
      );

      expect(scrambledCube).not.toEqual(solvedCube);

      // 2. Get solution moves
      const solutionMoves = solver(scrambledCube);
      console.log(solutionMoves.join(" "), solutionMoves.length)

      // 3. Apply solution to scrambled cube
      const finalCubeState = applyMoves(
        scrambledCube,
        solutionMoves.join(" ")
      );

      // 4. Verify every coordinate
      expect(finalCubeState.cp).toEqual(solvedCube.cp);
      expect(finalCubeState.co).toEqual(solvedCube.co);
      expect(finalCubeState.ep).toEqual(solvedCube.ep);
      expect(finalCubeState.eo).toEqual(solvedCube.eo);

      expect(finalCubeState).toEqual(solvedCube);
    },
    60000
  );
});
