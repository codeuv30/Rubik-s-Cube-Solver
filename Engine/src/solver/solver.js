import { applyMoves } from "../cube/moves/applyMove.js";
import { idaSearch as phase1IdaSearch } from "../solver/phase1/idaSearch.js";
import { idaSearch as phase2IdaSearch } from "../solver/phase2/idaSearch.js";

const moveValues = {
  "": 1,
  2: 2,
  "'": 3,
};

const moveSuffixes = {
  0: "",
  1: "",
  2: "2",
  3: "'",
};

export function simplifyMoves(moves) {
  const simplified = [];

  for (const move of moves) {
    const face = move[0];
    const suffix = move.slice(1);

    const currentValue = moveValues[suffix];

    const lastMove = simplified[simplified.length - 1];

    if (lastMove && lastMove[0] === face) {
      const lastSuffix = lastMove.slice(1);
      const lastValue = moveValues[lastSuffix];

      const newValue = (lastValue + currentValue) % 4;

      simplified.pop();

      if (newValue !== 0) {
        simplified.push(face + moveSuffixes[newValue]);
      }
    } else {
      simplified.push(move);
    }
  }

  return simplified;
}

export function solver(cubeState) {
  const start1 = performance.now();

  const phase1Moves = phase1IdaSearch(cubeState);

  const end1 = performance.now();

  const phase1CubeState = applyMoves(
    cubeState,
    phase1Moves.join(" ")
  );

  const start2 = performance.now();

  const phase2Moves = phase2IdaSearch(phase1CubeState);

  const end2 = performance.now();

  console.log("Phase 1:", (end1 - start1).toFixed(2), "ms");
  console.log("Phase 2:", (end2 - start2).toFixed(2), "ms");

  return simplifyMoves([...phase1Moves, ...phase2Moves]);
}