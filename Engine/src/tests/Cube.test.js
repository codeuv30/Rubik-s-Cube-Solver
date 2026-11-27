import { describe, it, expect } from "vitest";
import { Cube } from "../cube/Cube.js";

describe("Cube", () => {
  // 1. Default cube
  it("should create a solved cube by default", () => {
    const cube = new Cube();

    expect(cube.cp).toEqual([0, 1, 2, 3, 4, 5, 6, 7]);
    expect(cube.co).toEqual(Array(8).fill(0));

    expect(cube.ep).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]);

    expect(cube.eo).toEqual(Array(12).fill(0));

    expect(cube.isSolved()).toBe(true);
  });

  // 2. Unsolved cube
  it("should identify an unsolved cube", () => {
    const cube = new Cube({
      cornerPermutation: [1, 0, 2, 3, 4, 5, 6, 7],
      edgePermutation: [1, 0, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
    });

    expect(cube.isSolved()).toBe(false);
  });

  // 3. Permutation validation
  it("should reject duplicate corner pieces", () => {
    expect(() => {
      new Cube({
        cornerPermutation: [0, 1, 2, 3, 4, 5, 6, 6],
      });
    }).toThrow("Corners: Invalid permutation values");
  });

  it("should reject duplicate edge pieces", () => {
    expect(() => {
      new Cube({
        edgePermutation: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 10],
      });
    }).toThrow("Edges: Invalid permutation values");
  });

  it("should reject invalid corner permutation length", () => {
    expect(() => {
      new Cube({
        cornerPermutation: [0, 1, 2],
      });
    }).toThrow("Corners: Invalid permutation length");
  });

  it("should reject invalid edge permutation length", () => {
    expect(() => {
      new Cube({
        edgePermutation: [0, 1, 2],
      });
    }).toThrow("Edges: Invalid permutation length");
  });

  // 4. Orientation value validation
  it("should reject invalid corner orientation values", () => {
    expect(() => {
      new Cube({
        cornerOrientation: [0, 0, 0, 0, 0, 0, 0, 3],
      });
    }).toThrow("Corners: Invalid orientation values");
  });

  it("should reject invalid edge orientation values", () => {
    expect(() => {
      new Cube({
        edgeOrientation: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2],
      });
    }).toThrow("Edges: Invalid orientation values");
  });

  // 5. Corner orientation sum
  it("should reject an invalid corner orientation sum", () => {
    expect(() => {
      new Cube({
        cornerOrientation: [1, 0, 0, 0, 0, 0, 0, 0],
      });
    }).toThrow("Cube: Invalid corner orientation sum.");
  });

  // 6. Edge orientation sum
  it("should reject an invalid edge orientation sum", () => {
    expect(() => {
      new Cube({
        edgeOrientation: [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      });
    }).toThrow("Cube: Invalid edge orientation sum.");
  });

  // 7. Permutation parity
  it("should reject mismatched corner and edge permutation parity", () => {
    expect(() => {
      new Cube({
        cornerPermutation: [1, 0, 2, 3, 4, 5, 6, 7],
      });
    }).toThrow("Cube: Parity mismatch between corners and edges.");
  });

  it("should accept matching even permutation parity", () => {
    expect(() => new Cube()).not.toThrow();
  });

  it("should accept matching odd permutation parity", () => {
    expect(() => {
      new Cube({
        cornerPermutation: [1, 0, 2, 3, 4, 5, 6, 7],
        edgePermutation: [1, 0, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
      });
    }).not.toThrow();
  });
});
