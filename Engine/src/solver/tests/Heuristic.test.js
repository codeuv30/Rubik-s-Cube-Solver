import { describe, it, expect } from "vitest";

import { heuristic as getPhase2Heuristic } from "../phase2/heuristic.js";

import {
  cpSpPruningTable,
  epSpPruningTable,
} from "../phase2/pruningTables/generatePruningTables.js";

import { encodeSlicePermutation } from "../phase1/coordinates/slicePermutation.js";

const solvedCP = 0;
const solvedEP = 0;

const solvedSP = encodeSlicePermutation([8, 9, 10, 11]);

describe("Phase 2 Heuristic", () => {
  it("should return 0 for solved coordinates", () => {
    expect(getPhase2Heuristic(solvedCP, solvedEP, solvedSP)).toBe(0);
  });

  it("should return the maximum of both pruning distances", () => {
    const cp = 120;
    const ep = 250;
    const sp = 7;

    const cpSpCoordinate = cp * 24 + sp;
    const epSpCoordinate = ep * 24 + sp;

    const expected = Math.max(
      cpSpPruningTable[cpSpCoordinate],
      epSpPruningTable[epSpCoordinate],
    );

    expect(getPhase2Heuristic(cp, ep, sp)).toBe(expected);
  });

  it("should return the same value when both distances are equal", () => {
    const cp = 0;
    const ep = 0;
    const sp = solvedSP;

    const cpDistance = cpSpPruningTable[cp * 24 + sp];
    const epDistance = epSpPruningTable[ep * 24 + sp];

    expect(cpDistance).toBe(epDistance);

    expect(getPhase2Heuristic(cp, ep, sp)).toBe(cpDistance);
  });

  it("should never return a negative heuristic", () => {
    const testCoordinates = [
      [10, 20, 5],
      [100, 200, 10],
      [500, 700, 15],
      [1000, 1500, 20],
      [2000, 3000, 12],
    ];

    for (const [cp, ep, sp] of testCoordinates) {
      expect(getPhase2Heuristic(cp, ep, sp)).toBeGreaterThanOrEqual(0);
    }
  });

  it("should return a finite heuristic for valid coordinates", () => {
    for (let i = 0; i < 100; i++) {
      const cp = Math.floor(Math.random() * 40320);
      const ep = Math.floor(Math.random() * 40320);
      const sp = Math.floor(Math.random() * 24);

      const heuristic = getPhase2Heuristic(cp, ep, sp);

      expect(Number.isFinite(heuristic)).toBe(true);
    }
  });
});
