import { describe, it, expect } from "vitest";
import { getPhase1Heuristic } from "../phase1/heuristic.js";
import {
  coPruningTable,
  eoPruningTable,
} from "../phase1/pruningTables/generatePruningTable.js";

describe("Phase 1 Heuristic", () => {
  it("should return 0 for solved coordinate", () => {
    expect(getPhase1Heuristic(0, 0, 494)).toBe(0);
  });

  it("should return the maximum of both pruning distances", () => {
    const co = 10;
    const eo = 20;
    const udSlice = 100;

    const coUdCord = co * 495 + udSlice;
    const eoUdCord = eo * 495 + udSlice;

    const expected = Math.max(
      coPruningTable[coUdCord],
      eoPruningTable[eoUdCord]
    );

    expect(getPhase1Heuristic(co, eo, udSlice)).toBe(expected);
  });

  it("should never return a negative heuristic", () => {
    for (let i = 0; i < 100; i++) {
      const co = Math.floor(Math.random() * 2187);
      const eo = Math.floor(Math.random() * 2048);
      const udSlice = Math.floor(Math.random() * 495);

      expect(getPhase1Heuristic(co, eo, udSlice)).toBeGreaterThanOrEqual(0);
    }
  });

  it("should return the same value when both distances are equal", () => {
    const co = 0;
    const eo = 0;
    const udSlice = 494;

    expect(getPhase1Heuristic(co, eo, udSlice)).toBe(0);
  });
});