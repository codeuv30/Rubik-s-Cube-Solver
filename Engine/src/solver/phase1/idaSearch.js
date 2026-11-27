import { moveOrder } from "../phase1/moveTables/moveOrder";
import { applyMoves } from "../../cube/moves/applyMove";
import { getPhase1Heuristic } from "./heuristic";
import { encodeCornerOrientation } from "./coordinates/cornerOrientation";
import { encodeEdgeOrientation } from "./coordinates/edgeOrientaition";
import { encodeEdgePermutation } from "./coordinates/edgePermutation";
import { dfs } from "./dfs";
import { encodeUDSlice } from "./coordinates/udSlice";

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
