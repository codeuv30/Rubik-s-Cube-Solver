
import { describe, it, expect } from "vitest";

import { applyMoves } from "../../../Engine/src/cube/moves/applyMove";
import { moveOrder } from "../../../Engine/src/solver/phase1/moveTables/moveOrder";

import { convertFaceletsToCubeState } from "../utils/cube.utils.js";

// Face order: F, R, B, L, U, D
const solvedFaces = [
  Array(9).fill("green"),
  Array(9).fill("orange"),
  Array(9).fill("blue"),
  Array(9).fill("red"),
  Array(9).fill("yellow"),
  Array(9).fill("white"),
];

const createSolvedCube = () => ({
  cp: [0, 1, 2, 3, 4, 5, 6, 7],
  co: Array(8).fill(0),
  ep: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
  eo: Array(12).fill(0),
});

const CORNER_FACELETS = [
  // URF
  [[4, 8], [1, 0], [0, 2]],
  // UFL
  [[4, 6], [0, 0], [3, 2]],
  // ULB
  [[4, 0], [3, 0], [2, 2]],
  // UBR
  [[4, 2], [2, 0], [1, 2]],
  // DFR
  [[5, 2], [0, 8], [1, 6]],
  // DLF
  [[5, 0], [3, 8], [0, 6]],
  // DBL
  [[5, 6], [2, 8], [3, 6]],
  // DRB
  [[5, 8], [1, 8], [2, 6]],
];

const EDGE_FACELETS = [
  // UR
  [[4, 5], [1, 1]],
  // UF
  [[4, 7], [0, 1]],
  // UL
  [[4, 3], [3, 1]],
  // UB
  [[4, 1], [2, 1]],
  // DR
  [[5, 5], [1, 7]],
  // DF
  [[5, 1], [0, 7]],
  // DL
  [[5, 3], [3, 7]],
  // DB
  [[5, 7], [2, 7]],
  // FR
  [[0, 5], [1, 3]],
  // FL
  [[0, 3], [3, 5]],
  // BL
  [[2, 5], [3, 3]],
  // BR
  [[2, 3], [1, 5]],
];

// Converts a cubie state back into facelets.
// This lets us compare the converter against the Engine.
const convertCubeStateToFacelets = (cube) => {
  const faces = solvedFaces.map((face) => [...face]);

  // Corners
  for (let i = 0; i < 8; i++) {
    const pieceId = cube.cp[i];
    const orientation = cube.co[i];

    for (let j = 0; j < 3; j++) {
      const sourceIndex = (j - orientation + 3) % 3;

      const [targetFace, targetSticker] = CORNER_FACELETS[i][j];

      const [sourceFace, sourceSticker] =
        CORNER_FACELETS[pieceId][sourceIndex];

      faces[targetFace][targetSticker] =
        solvedFaces[sourceFace][sourceSticker];
    }
  }

  // Edges
  for (let i = 0; i < 12; i++) {
    const pieceId = cube.ep[i];
    const orientation = cube.eo[i];

    for (let j = 0; j < 2; j++) {
      const sourceIndex = (j - orientation + 2) % 2;

      const [targetFace, targetSticker] = EDGE_FACELETS[i][j];

      const [sourceFace, sourceSticker] =
        EDGE_FACELETS[pieceId][sourceIndex];

      faces[targetFace][targetSticker] =
        solvedFaces[sourceFace][sourceSticker];
    }
  }

  return faces;
};

// Generates an Engine state, converts it to facelets,
// and converts those facelets back into a cubie state.
const getRoundTripResult = (moves) => {
  let expectedCube = createSolvedCube();

  for (const move of moves) {
    expectedCube = applyMoves(expectedCube, move);
  }

  const facelets = convertCubeStateToFacelets(expectedCube);

  const actualCube = convertFaceletsToCubeState(facelets);

  return { expectedCube, actualCube };
};

describe("convertFaceletsToCubeState", () => {
  it("should correctly convert a solved cube", () => {
    const facelets = solvedFaces.map((face) => [...face]);

    const actualCube = convertFaceletsToCubeState(facelets);

    expect(actualCube).toEqual(createSolvedCube());
  });

  it("should correctly calculate CP for all 18 moves", () => {
    for (const move of moveOrder) {
      const { expectedCube, actualCube } = getRoundTripResult([move]);

      expect(actualCube.cp, `Failed CP for move: ${move}`).toEqual(
        expectedCube.cp,
      );
    }
  });

  it("should correctly calculate CO for all 18 moves", () => {
    for (const move of moveOrder) {
      const { expectedCube, actualCube } = getRoundTripResult([move]);

      expect(actualCube.co, `Failed CO for move: ${move}`).toEqual(
        expectedCube.co,
      );
    }
  });

  it("should correctly calculate EP for all 18 moves", () => {
    for (const move of moveOrder) {
      const { expectedCube, actualCube } = getRoundTripResult([move]);

      expect(actualCube.ep, `Failed EP for move: ${move}`).toEqual(
        expectedCube.ep,
      );
    }
  });

  it("should correctly calculate EO for all 18 moves", () => {
    for (const move of moveOrder) {
      const { expectedCube, actualCube } = getRoundTripResult([move]);

      expect(actualCube.eo, `Failed EO for move: ${move}`).toEqual(
        expectedCube.eo,
      );
    }
  });

  it("should correctly convert the complete cube state for all 18 moves", () => {
    for (const move of moveOrder) {
      const { expectedCube, actualCube } = getRoundTripResult([move]);

      expect(actualCube, `Failed complete state for move: ${move}`).toEqual(
        expectedCube,
      );
    }
  });

  it("should correctly convert the complete cube state for every pair of moves", () => {
    for (const firstMove of moveOrder) {
      for (const secondMove of moveOrder) {
        const moves = [firstMove, secondMove];

        const { expectedCube, actualCube } = getRoundTripResult(moves);

        expect(
          actualCube,
          `Failed complete state for moves: ${moves.join(" ")}`,
        ).toEqual(expectedCube);
      }
    }
  });
});
