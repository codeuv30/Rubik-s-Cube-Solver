import { CORNER_COUNT, EDGE_COUNT } from "./constants.js";

export class Cube {
  constructor({
    cornerPermutation,
    cornerOrientation,
    edgePermutation,
    edgeOrientation,
  } = {}) {
    // Which corner piece occupies which corner position
    this.cp = cornerPermutation
      ? [...cornerPermutation]
      : Array.from({ length: CORNER_COUNT }, (_, i) => i);

    // Orientation of each corner piece
    this.co = cornerOrientation
      ? [...cornerOrientation]
      : Array.from({ length: CORNER_COUNT }, () => 0);

    // Which edge piece occupies which edge position
    this.ep = edgePermutation
      ? [...edgePermutation]
      : Array.from({ length: EDGE_COUNT }, (_, i) => i);

    // Orientation of each edge piece
    this.eo = edgeOrientation
      ? [...edgeOrientation]
      : Array.from({ length: EDGE_COUNT }, () => 0);

    // Validate the structure of the cube
    this.validateStructure();
  }

  validateStructure() {
    const cornerParity =this.validatePermutation(this.cp, CORNER_COUNT, "Corners");
    const edgeParity = this.validatePermutation(this.ep, EDGE_COUNT, "Edges");

    if(cornerParity !== edgeParity) {
      throw new Error("Cube: Parity mismatch between corners and edges.");
    }

    const cornerOrientationSum = this.validateOrientation(this.co, CORNER_COUNT, 3, "Corners");
    const edgeOrientationSum = this.validateOrientation(this.eo, EDGE_COUNT, 2, "Edges");

    if(cornerOrientationSum % 3 !== 0) {
      throw new Error("Cube: Invalid corner orientation sum.");
    }

    if(edgeOrientationSum % 2 !== 0) {
      throw new Error("Cube: Invalid edge orientation sum.");
    }
  }

  validatePermutation(permutation, count, name) {
    if (permutation.length !== count) {
      throw new Error(`${name}: Invalid permutation length.`);
    }

    const uniqueValues = new Set(permutation);

    if (
      uniqueValues.size !== count ||
      permutation.some(
        (value) => value < 0 || value >= count || !Number.isInteger(value),
      )
    ) {
      throw new Error(`${name}: Invalid permutation values.`);
    }

    // Get inversions
    let inversions = 0;
    for (let i = 0; i < permutation.length; i++) {
      for (let j = i + 1; j < permutation.length; j++) {
        if (permutation[i] > permutation[j]) {
          inversions++;
        }
      }
    }

    return inversions % 2 === 0 ? "Even" : "Odd";
  }

  validateOrientation(orientation, count, max, name) {
    if (orientation.length !== count) {
      throw new Error(`${name}: Invalid orientation length`);
    }

    const isInvalid = orientation.some(
      (value) => !Number.isInteger(value) || value < 0 || value >= max,
    );

    if (isInvalid) {
      throw new Error(`${name}: Invalid orientation values`);
    }

    let orientationSum = 0;

    for (let i = 0; i < orientation.length; i++) {
      orientationSum += orientation[i];
    }

    return orientationSum;
  }

  isSolved() {
    const cornersSolved = this.cp.every(
      (piece, position) => piece === position && this.co[position] === 0,
    );

    const edgesSolved = this.ep.every(
      (piece, position) => piece === position && this.eo[position] === 0,
    );

    return cornersSolved && edgesSolved;
  }
}
