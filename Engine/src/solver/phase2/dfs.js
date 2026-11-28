
import { phase2MoveOrder } from "../phase1/moveTables/moveOrder.js";
import {
  cpMoveTable,
  epMoveTable,
  spMoveTable,
} from "../phase1/moveTables/moveTables.js";
import { heuristic } from "./heuristic.js";

export function dfs(cp, ep, sp, g, threshold, newPath) {
  for (let i = 0; i < 10; i++) {
    const move = phase2MoveOrder[i];

    // Direct coordinate transitions using move tables
    const newCP = cpMoveTable[cp][i];
    const newEP = epMoveTable[ep][i];
    const newSP = spMoveTable[sp][i];

    const childG = g + 1;

    // Check whether the cube is solved
    if (newCP === 0 && newEP === 0 && newSP === 0) {
      newPath.push(move);
      return newPath;
    }

    const h = heuristic(newCP, newEP, newSP);
    const f = childG + h;

    if (f > threshold) {
      continue;
    }

    newPath.push(move);

    const result = dfs(
      newCP,
      newEP,
      newSP,
      childG,
      threshold,
      newPath
    );

    if (result) {
      return result;
    }

    newPath.pop();
  }

  return null;
}
