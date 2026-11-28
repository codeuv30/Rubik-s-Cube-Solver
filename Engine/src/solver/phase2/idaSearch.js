
import { encodeCornerPermutation } from "../phase1/coordinates/cornerPermutation.js";
import { encodeEdgePermutation } from "../phase1/coordinates/edgePermutation.js";
import { encodeSlicePermutation } from "../phase1/coordinates/slicePermutation.js";
import { dfs } from "./dfs.js";
import { heuristic } from "./heuristic.js";

export function idaSearch(cube) {
  const cp = encodeCornerPermutation(cube.cp);

  const ep = encodeEdgePermutation(
    cube.ep.slice(0, 8)
  );

  const sp = encodeSlicePermutation(
    cube.ep.slice(8, 12)
  );

  // Already solved
  if (cp === 0 && ep === 0 && sp === 0) {
    return [];
  }

  let threshold = heuristic(cp, ep, sp);

  while (true) {
    const result = dfs(
      cp,
      ep,
      sp,
      0,
      threshold,
      []
    );

    if (result) {
      return result;
    }

    threshold += 1;
  }
}
