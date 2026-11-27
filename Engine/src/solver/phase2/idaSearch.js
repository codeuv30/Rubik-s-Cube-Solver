
import { encodeCornerPermutation } from "../phase1/coordinates/cornerPermutation";
import { encodeEdgePermutation } from "../phase1/coordinates/edgePermutation";
import { encodeSlicePermutation } from "../phase1/coordinates/slicePermutation";
import { dfs } from "./dfs";
import { heuristic } from "./heuristic";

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
