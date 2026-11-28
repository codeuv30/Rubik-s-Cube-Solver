
import { describe, it, expect, beforeAll } from "vitest";

import {
  generateCoPruningTable,
  generateEoPruningTable,
} from "../phase1/pruningTables/generatePruningTable.js";

import {
  coMoveTable,
  eoMoveTable,
  udSliceMoveTable,
} from "../phase1/moveTables/moveTables.js";

// Separate pruning tables
let coPruningTable;
let eoPruningTable;

// Generate both tables only once
beforeAll(() => {
  coPruningTable = generateCoPruningTable(2187 * 495, 494);
  eoPruningTable = generateEoPruningTable(2048 * 495, 494);
}, 600000);

// CO + UD-Slice Pruning Table
describe("CO + UD-Slice Pruning Table", () => {
  it("should assign distance 0 to the solved coordinate", () => {
    expect(coPruningTable[494]).toBe(0);
  });

  it("should assign a valid distance to every coordinate", () => {
    for (const distance of coPruningTable) {
      expect(distance).toBeGreaterThanOrEqual(0);
    }
  });

  it("should assign correct distances to direct neighbours of solved coordinate", () => {
    const solvedCO = 0;
    const solvedUDSlice = 494;

    for (let moveIndex = 0; moveIndex < 18; moveIndex++) {
      const nextCO = coMoveTable[solvedCO][moveIndex];
      const nextUDSlice = udSliceMoveTable[solvedUDSlice][moveIndex];

      const nextCoordinate = nextCO * 495 + nextUDSlice;

      const expectedDistance = nextCoordinate === 494 ? 0 : 1;

      expect(coPruningTable[nextCoordinate]).toBe(expectedDistance);
    }
  });

  it("should return the expected number of coordinates", () => {
    expect(coPruningTable).toHaveLength(2187 * 495);
  });
});

// EO + UD-Slice Pruning Table
describe("EO + UD-Slice Pruning Table", () => {
  it("should assign distance 0 to the solved coordinate", () => {
    expect(eoPruningTable[494]).toBe(0);
  });

  it("should assign a valid distance to every coordinate", () => {
    for (const distance of eoPruningTable) {
      expect(distance).toBeGreaterThanOrEqual(0);
    }
  });

  it("should assign correct distances to direct neighbours of solved coordinate", () => {
    const solvedEO = 0;
    const solvedUDSlice = 494;

    for (let moveIndex = 0; moveIndex < 18; moveIndex++) {
      const nextEO = eoMoveTable[solvedEO][moveIndex];
      const nextUDSlice = udSliceMoveTable[solvedUDSlice][moveIndex];

      const nextCoordinate = nextEO * 495 + nextUDSlice;

      const expectedDistance = nextCoordinate === 494 ? 0 : 1;

      expect(eoPruningTable[nextCoordinate]).toBe(expectedDistance);
    }
  });

  it("should return the expected number of coordinates", () => {
    expect(eoPruningTable).toHaveLength(2048 * 495);
  });
});
