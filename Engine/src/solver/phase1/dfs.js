import { applyMoves } from "../../cube/moves/applyMove.js";
import { getPhase1Heuristic } from "./heuristic.js";
import { moveOrder } from "./moveTables/moveOrder.js";
import { encodeCornerOrientation } from "./coordinates/cornerOrientation.js";
import { encodeEdgeOrientation } from "./coordinates/edgeOrientaition.js";
import { encodeUDSlice } from "./coordinates/udSlice.js";

export function dfs(initialCube, g, threshold, newPath) {
  let co = encodeCornerOrientation(initialCube.co);
  let eo = encodeEdgeOrientation(initialCube.eo);
  let udSlice = encodeUDSlice(initialCube.ep);
  let result = null;

  if (co === 0 && eo === 0 && udSlice === 494) {
    return newPath;
  }

  for (let i = 0; i < 18; i++) {
    let move = moveOrder[i];

    let previousMove = newPath[newPath.length - 1];

    if (previousMove && previousMove[0] === move[0]) {
      continue;
    }

    let newCubeState = applyMoves(initialCube, move);
    let childG = g + 1;
    let h = getPhase1Heuristic(
      encodeCornerOrientation(newCubeState.co),
      encodeEdgeOrientation(newCubeState.eo),
       encodeUDSlice(newCubeState.ep),
    );
    if (!Number.isFinite(h) || h < 0) {
      throw new Error(`Invalid heuristic: ${h}`);
    }
    let f = childG + h;
    let childPath = [...newPath, move];

    if (f > threshold) continue;
    else {
      result = dfs(newCubeState, childG, threshold, childPath);
      if (result !== null) return result;
    }
  }

  return null;
}
