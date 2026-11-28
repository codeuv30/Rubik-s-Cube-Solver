import { moveOrder } from "../phase1/moveTables/moveOrder.js";
import { applyMoves } from "../../cube/moves/applyMove.js";
import { getPhase1Heuristic } from "./heuristic.js";
import { encodeCornerOrientation } from "./coordinates/cornerOrientation.js";
import { encodeEdgeOrientation } from "./coordinates/edgeOrientaition.js";
import { encodeEdgePermutation } from "./coordinates/edgePermutation.js";
import { dfs } from "./dfs.js";
import { encodeUDSlice } from "./coordinates/udSlice.js";

export function idaSearch(cube) {

  let threshold = getPhase1Heuristic(
    encodeCornerOrientation(cube.co),
    encodeEdgeOrientation(cube.eo),
    encodeUDSlice(cube.ep),
  );

  while (true) {
    let result = dfs(cube, 0, threshold, []);

    if (result !== null) {
      return result;
    }

    threshold += 1;
  }
}
