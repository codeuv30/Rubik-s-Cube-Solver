import { describe, it, expect } from "vitest";

import {
  cpMoveTable,
  epMoveTable,
  spMoveTable,
} from "../phase1/moveTables/moveTables.js";

import { phase2MoveOrder } from "../phase1/moveTables/moveOrder.js";
import {
  decodeSlicePermutation,
  encodeSlicePermutation,
} from "../phase1/coordinates/slicePermutation.js";

import { applyMoves } from "../../cube/moves/applyMove.js";

describe("Corner Permutation Move Table", () => {
  it("should generate 40320 coordinates", () => {
    expect(cpMoveTable.length).toBe(40320);
  });

  it("should have 10 moves for every coordinate", () => {
    for (const row of cpMoveTable) {
      expect(row.length).toBe(10);
    }
  });

  it("should contain valid coordinates", () => {
    for (const row of cpMoveTable) {
      for (const coordinate of row) {
        expect(coordinate).toBeGreaterThanOrEqual(0);
        expect(coordinate).toBeLessThan(40320);
        expect(Number.isInteger(coordinate)).toBe(true);
      }
    }
  }, 100000000);
});

describe("Slice Permutation Move Table", () => {
  it("should contain 24 rows and 10 columns", () => {
    expect(spMoveTable).toHaveLength(24);

    for (const row of spMoveTable) {
      expect(row).toHaveLength(10);
    }
  });

  it("should contain valid coordinates", () => {
    for (const row of spMoveTable) {
      for (const coordinate of row) {
        expect(Number.isInteger(coordinate)).toBe(true);
        expect(coordinate).toBeGreaterThanOrEqual(0);
        expect(coordinate).toBeLessThan(24);
      }
    }
  });

  it("should keep slice edges in slice positions after every Phase 2 move", () => {
    for (let j = 0; j < phase2MoveOrder.length; j++) {
        const result = decodeSlicePermutation(spMoveTable[0][j]);

        expect(result.sort((a, b) => a - b)).toEqual([8, 9, 10, 11]);
    }
});

  it("should generate correct coordinates for every transition", () => {
    for (let i = 0; i < 24; i++) {
      const sp = decodeSlicePermutation(i);

      for (let j = 0; j < 10; j++) {
        const tempCube = {
          cp: [0, 1, 2, 3, 4, 5, 6, 7],
          co: Array(8).fill(0),
          ep: [0, 1, 2, 3, 4, 5, 6, 7, ...sp],
          eo: Array(12).fill(0),
        };

        const cubeState = applyMoves(tempCube, phase2MoveOrder[j]);

        const expected = encodeSlicePermutation(cubeState.ep.slice(8, 12));

        expect(spMoveTable[i][j]).toBe(expected);
      }
    }
  });
});
