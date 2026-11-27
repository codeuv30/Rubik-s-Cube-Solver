import {
  coMoveTable,
  eoMoveTable,
  udSliceMoveTable,
} from "../moveTables/moveTables.js";

export function decodeCoUdCoordinate(encoded) {
  let co = Math.floor(encoded / 495);
  let udSlice = encoded % 495;

  return { co, udSlice };
}

export function decodeEoUdCoordinate(encoded) {
  let eo = Math.floor(encoded / 495);
  let udSlice = encoded % 495;

  return { eo, udSlice };
}

// CO + UD SLICE PRUNING TABLE
export function generateCoPruningTable(totalCoordinates, solvedCoordinate) {
  let queue = [solvedCoordinate];
  let distance = Array.from({ length: totalCoordinates }).fill(-1);
  distance[solvedCoordinate] = 0;

  let head = 0;

  while (head < queue.length) {
    let currentCoordinate = queue[head++];

    let { co, udSlice } = decodeCoUdCoordinate(currentCoordinate);

    for (let moveIndex = 0; moveIndex < 18; moveIndex++) {
      let coNeighbour = coMoveTable[co][moveIndex];
      let udSliceNeighbour = udSliceMoveTable[udSlice][moveIndex];

      let nextCoordinate = coNeighbour * 495 + udSliceNeighbour;
      if (distance[nextCoordinate] === -1) {
        distance[nextCoordinate] = distance[currentCoordinate] + 1;
        queue.push(nextCoordinate);
      }
    }
  }

  return distance;
}

// EO + UD SLICE PRUNING TABLE
export function generateEoPruningTable(totalCoordinates, solvedCoordinate) {
  let queue = [solvedCoordinate];
  let distance = Array.from({ length: totalCoordinates }).fill(-1);
  distance[solvedCoordinate] = 0;

  let head = 0;

  while (head < queue.length) {
    let currentCoordinate = queue[head++];

    let { eo, udSlice } = decodeEoUdCoordinate(currentCoordinate);

    for (let moveIndex = 0; moveIndex < 18; moveIndex++) {
      let eoNeighbour = eoMoveTable[eo][moveIndex];
      let udSliceNeighbour = udSliceMoveTable[udSlice][moveIndex];

      let nextCoordinate = eoNeighbour * 495 + udSliceNeighbour;
      if (distance[nextCoordinate] === -1) {
        distance[nextCoordinate] = distance[currentCoordinate] + 1;
        queue.push(nextCoordinate);
      }
    }
  }

  return distance;
}

export const coPruningTable = generateCoPruningTable(2187 * 495, 494);
export const eoPruningTable = generateEoPruningTable(2048 * 495, 494);