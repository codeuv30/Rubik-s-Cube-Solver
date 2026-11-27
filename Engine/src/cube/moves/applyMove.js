import { moveB, moveBDouble, moveBReverse } from "./BMoves";
import { moveD, moveDDouble, moveDReverse } from "./DMoves";
import { moveF, moveFDouble, moveFReverse } from "./FMoves";
import { moveL, moveLDouble, moveLReverse } from "./LMoves";
import { moveR, moveRDouble, moveRReverse } from "./RMoves";
import { moveU, moveUDouble, moveUReverse } from "./UMoves";

export function applyMoves(currentCubeState, move) {
  const movesArray = move.trim().split(/\s+/).filter(Boolean);
  if (movesArray.length === 0) return currentCubeState;

  movesArray.forEach((singleMove) => {
    switch (singleMove) {
      case "U":
        currentCubeState = moveU(currentCubeState);
        break;
      case "U'":
        currentCubeState = moveUReverse(currentCubeState);
        break;
      case "U2":
        currentCubeState = moveUDouble(currentCubeState);
        break;

      case "L":
        currentCubeState = moveL(currentCubeState);
        break;
      case "L'":
        currentCubeState = moveLReverse(currentCubeState);
        break;
      case "L2":
        currentCubeState = moveLDouble(currentCubeState);
        break;

      case "R":
        currentCubeState = moveR(currentCubeState);
        break;
      case "R'":
        currentCubeState = moveRReverse(currentCubeState);
        break;
      case "R2":
        currentCubeState = moveRDouble(currentCubeState);
        break;

      case "D":
        currentCubeState = moveD(currentCubeState);
        break;
      case "D'":
        currentCubeState = moveDReverse(currentCubeState);
        break;
      case "D2":
        currentCubeState = moveDDouble(currentCubeState);
        break;

      case "F":
        currentCubeState = moveF(currentCubeState);
        break;
      case "F'":
        currentCubeState = moveFReverse(currentCubeState);
        break;
      case "F2":
        currentCubeState = moveFDouble(currentCubeState);
        break;

      case "B":
        currentCubeState = moveB(currentCubeState);
        break;
      case "B'":
        currentCubeState = moveBReverse(currentCubeState);
        break;
      case "B2":
        currentCubeState = moveBDouble(currentCubeState);
        break;

      default:
        throw new Error(`Invalid move: ${singleMove}`);
    }
  });
  return currentCubeState;
}
