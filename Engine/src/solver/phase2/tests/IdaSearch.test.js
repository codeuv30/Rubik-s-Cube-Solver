import { describe, it, expect, beforeEach, vi } from "vitest";

import { idaSearch } from "../idaSearch.js";
import { dfs } from "../dfs.js";

import { encodeCornerPermutation } from "../../phase1/coordinates/cornerPermutation.js";
import { encodeEdgePermutation } from "../../phase1/coordinates/edgePermutation.js";
import { encodeSlicePermutation } from "../../phase1/coordinates/slicePermutation.js";
import { heuristic } from "../heuristic.js";

vi.mock("../dfs", () => ({
  dfs: vi.fn(),
}));

vi.mock("../../phase1/coordinates/cornerPermutation", () => ({
  encodeCornerPermutation: vi.fn(),
}));

vi.mock("../../phase1/coordinates/edgePermutation", () => ({
  encodeEdgePermutation: vi.fn(),
}));

vi.mock("../../phase1/coordinates/slicePermutation", () => ({
  encodeSlicePermutation: vi.fn(),
}));

vi.mock("../heuristic", () => ({
  heuristic: vi.fn(),
}));

describe("Phase 2 IDA* Search", () => {
  const cube = {
    cp: [0, 1, 2, 3, 4, 5, 6, 7],
    ep: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
  };

  beforeEach(() => {
    vi.resetAllMocks();

    encodeCornerPermutation.mockReturnValue(12);
    encodeEdgePermutation.mockReturnValue(24);
    encodeSlicePermutation.mockReturnValue(6);

    heuristic.mockReturnValue(8);
  });

  it("should calculate initial coordinates and heuristic", () => {
    dfs.mockReturnValue(["R2", "U"]);

    idaSearch(cube);

    expect(encodeCornerPermutation).toHaveBeenCalledWith(cube.cp);
    expect(encodeEdgePermutation).toHaveBeenCalledWith(cube.ep.slice(0, 8));
    expect(encodeSlicePermutation).toHaveBeenCalledWith(cube.ep.slice(8, 12));

    expect(heuristic).toHaveBeenCalledWith(12, 24, 6);
  });

  it("should call DFS with initial threshold and g = 0", () => {
    dfs.mockReturnValue(["R2", "U"]);

    idaSearch(cube);

    expect(dfs).toHaveBeenCalledWith(12, 24, 6, 0, 8, []);
  });

  it("should increase threshold when DFS returns null", () => {
    const solution = ["R2", "U", "F2"];

    dfs
      .mockReturnValueOnce(null)
      .mockReturnValueOnce(null)
      .mockReturnValueOnce(solution);

    const result = idaSearch(cube);

    expect(result).toBe(solution);
    expect(dfs).toHaveBeenCalledTimes(3);

    expect(dfs.mock.calls.map((call) => call[4])).toEqual([8, 9, 10]);
  });

  it("should return solution immediately when DFS finds one", () => {
    const solution = ["U", "R2"];

    dfs.mockReturnValue(solution);

    const result = idaSearch(cube);

    expect(result).toBe(solution);
    expect(dfs).toHaveBeenCalledTimes(1);
  });
});
