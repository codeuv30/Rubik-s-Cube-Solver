import { describe, it, expect } from "vitest";

import { moveR } from "../cube/moves/RMoves.js";
import { moveU } from "../cube/moves/UMoves.js";
import { moveF } from "../cube/moves/FMoves.js";

import { moveRReverse } from "../cube/moves/RMoves.js";
import { moveUReverse } from "../cube/moves/UMoves.js";
import { moveFReverse } from "../cube/moves/FMoves.js";

const solvedCube = {
  cp: [0, 1, 2, 3, 4, 5, 6, 7],
  co: [0, 0, 0, 0, 0, 0, 0, 0],
  ep: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
  eo: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
};

describe("Move Sequence Tests", () => {
    it("should restore the cube after a sequence and its inverse", () => {
        let cube = structuredClone(solvedCube);

        cube = moveR(cube);
        cube = moveU(cube);
        cube = moveF(cube);

        cube = moveFReverse(cube);
        cube = moveUReverse(cube);
        cube = moveRReverse(cube);

        expect(cube).toEqual(solvedCube);
    });
});