const FACE_ORDER = ["U", "L", "F", "R", "D", "B"];
const FACE_OFFSETS = Object.fromEntries(FACE_ORDER.map((face, i) => [face, i * 9]));

// Coordinate/index equations mirror Cube.jsx's FACELET_INDEX exactly.
function faceletCoordinates(face, index) {
  const row = Math.floor(index / 3), col = index % 3;
  switch (face) {
    case "U": return [col - 1, 1, row - 1];
    case "L": return [-1, 1 - row, col - 1];
    case "F": return [col - 1, 1 - row, 1];
    case "R": return [1, 1 - row, 1 - col];
    case "D": return [col - 1, -1, 1 - row];
    case "B": return [1 - col, 1 - row, -1];
    default: throw new Error(`Unknown face ${face}`);
  }
}

function faceAndIndexFromCoordinates([x, y, z], normal) {
  if (normal[1] === 1) return ["U", (z + 1) * 3 + x + 1];
  if (normal[0] === -1) return ["L", (1 - y) * 3 + z + 1];
  if (normal[2] === 1) return ["F", (1 - y) * 3 + x + 1];
  if (normal[0] === 1) return ["R", (1 - y) * 3 + 1 - z];
  if (normal[1] === -1) return ["D", (1 - z) * 3 + x + 1];
  if (normal[2] === -1) return ["B", (1 - y) * 3 + 1 - x];
  throw new Error("Unable to map rotated sticker to a cube face.");
}

function rotateVector([x, y, z], axis, angle) {
  const c = Math.round(Math.cos(angle)), s = Math.round(Math.sin(angle));
  if (axis === "x") return [x, c * y - s * z, s * y + c * z];
  if (axis === "y") return [c * x + s * z, y, -s * x + c * z];
  return [c * x - s * y, s * x + c * y, z];
}

export function createSolvedFacelets() {
  return FACE_ORDER.flatMap((face) => Array(9).fill(face));
}

// Uses the same signed quarter-turn angle as Cube.jsx's animated pivot.
export function applyFaceletMove(facelets, { axis, match, turns, direction }) {
  if (!Array.isArray(facelets) || facelets.length !== 54) {
    throw new Error("A cube state must contain exactly 54 facelets.");
  }
  const next = [...facelets];
  const angle = (direction === "clockwise" ? -1 : 1) * match * (Math.PI / 2) * turns;
  const axisIndex = axis === "x" ? 0 : axis === "y" ? 1 : 2;

  FACE_ORDER.forEach((face) => {
    const normal = face === "U" ? [0, 1, 0] : face === "D" ? [0, -1, 0]
      : face === "L" ? [-1, 0, 0] : face === "R" ? [1, 0, 0]
      : face === "F" ? [0, 0, 1] : [0, 0, -1];
    for (let index = 0; index < 9; index++) {
      const sourceIndex = FACE_OFFSETS[face] + index;
      const position = faceletCoordinates(face, index);
      if (position[axisIndex] !== match) continue;
      const [targetFace, targetIndex] = faceAndIndexFromCoordinates(
        rotateVector(position, axis, angle), rotateVector(normal, axis, angle),
      );
      next[FACE_OFFSETS[targetFace] + targetIndex] = facelets[sourceIndex];
    }
  });
  return next;
}

export function faceletsToBackendFaces(facelets) {
  // Backend centers are F=green, R=orange, B=blue, L=red, U=yellow, D=white.
  // The rendered frontend cube uses U=white, R=red, D=yellow, L=orange.
  // A 180-degree reorientation around Z aligns both coordinate/color conventions:
  // (x, y, z) -> (-x, -y, z). This swaps U/D and R/L while preserving F/B.
  const backendOrder = ["F", "R", "B", "L", "U", "D"];
  const backendOffsets = Object.fromEntries(backendOrder.map((face, i) => [face, i * 9]));
  const frontendColors = {
    U: "white", L: "orange", F: "green",
    R: "red", D: "yellow", B: "blue",
  };
  const faces = backendOrder.map(() => Array(9));

  FACE_ORDER.forEach((face) => {
    const normal = face === "U" ? [0, 1, 0] : face === "D" ? [0, -1, 0]
      : face === "L" ? [-1, 0, 0] : face === "R" ? [1, 0, 0]
      : face === "F" ? [0, 0, 1] : [0, 0, -1];
    for (let index = 0; index < 9; index++) {
      const [x, y, z] = faceletCoordinates(face, index);
      const transformedPosition = [-x, -y, z];
      const transformedNormal = [-normal[0], -normal[1], normal[2]];
      const [targetFace, targetIndex] = faceAndIndexFromCoordinates(
        transformedPosition, transformedNormal,
      );
      const sticker = facelets[FACE_OFFSETS[face] + index];
      faces[backendOrder.indexOf(targetFace)][targetIndex] = frontendColors[sticker];
    }
  });

  return { faces };
}

// Solver moves are expressed in the backend's rotated frame. Convert them
// back to the frontend's displayed face labels; the 180-degree Z rotation
// preserves turn direction.
export function backendMoveToFrontend(notation) {
  const faceMap = { U: "D", D: "U", L: "R", R: "L", F: "F", B: "B" };
  return `${faceMap[notation[0]] ?? notation[0]}${notation.slice(1)}`;
}