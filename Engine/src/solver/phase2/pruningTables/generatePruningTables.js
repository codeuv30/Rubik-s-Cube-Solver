import { encodeCornerPermutation } from "../../phase1/coordinates/cornerPermutation.js";
import { encodeEdgePermutation } from "../../phase1/coordinates/edgePermutation.js";
import { encodeSlicePermutation } from "../../phase1/coordinates/slicePermutation.js";
import {
  cpMoveTable,
  epMoveTable,
  spMoveTable,
} from "../../phase1/moveTables/moveTables.js";

export function decodeCpSpCoordinate(encoded) {
  let cp = Math.floor(encoded / 24);
  let sp = encoded % 24;

  return { cp, sp };
}

export function decodeEpSpCoordinate(encoded) {
  let ep = Math.floor(encoded / 24);
  let sp = encoded % 24;

  return { ep, sp };
}

export function generateCpSpPruningTable(totalPossible, solvedCoordinate) {
  let distance = Array.from({ length: totalPossible }).fill(-1);
  distance[solvedCoordinate] = 0;
  let queue = [solvedCoordinate];

  let head = 0;

  while (head < queue.length) {
    let currentCord = queue[head++];
    let { cp, sp } = decodeCpSpCoordinate(currentCord);

    for (let moveIndex = 0; moveIndex < 10; moveIndex++) {
      let cpNeighbours = cpMoveTable[cp][moveIndex];
      let spNeighbours = spMoveTable[sp][moveIndex];

      let nextCord = cpNeighbours * 24 + spNeighbours;

      if (distance[nextCord] == -1) {
        distance[nextCord] = distance[currentCord] + 1;
        queue.push(nextCord);
      }
    }
  }

  return distance;
}

export function generateEpSpPruningTable(totalPossible, solvedCoordinate) {
  let distance = Array.from({ length: totalPossible }).fill(-1);
  distance[solvedCoordinate] = 0;
  let queue = [solvedCoordinate];

  let head = 0;

  while (head < queue.length) {
    let currentCord = queue[head++];
    let { ep, sp } = decodeEpSpCoordinate(currentCord);

    for (let moveIndex = 0; moveIndex < 10; moveIndex++) {
      let epNeighbours = epMoveTable[ep][moveIndex];
      let spNeighbours = spMoveTable[sp][moveIndex];

      let nextCord = epNeighbours * 24 + spNeighbours;

      if (distance[nextCord] == -1) {
        distance[nextCord] = distance[currentCord] + 1;
        queue.push(nextCord);
      }
    }
  }

  return distance;
}

export const cpSpPruningTable = generateCpSpPruningTable(40320 * 24, 0);
export const epSpPruningTable = generateEpSpPruningTable(40320 * 24, 0);
