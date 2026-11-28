import {
  cornerIds,
  edgeIds,
  faces as facesColours,
  CORNER_NAMES,
  EDGE_NAMES,
} from "../../constants.js";

export const getCornerPieceId = (colours) => {
  let pieceId = cornerIds[JSON.stringify([...colours].sort())];

  return pieceId;
};

export const getEdgePieceId = (colours) => {
  let pieceId = edgeIds[JSON.stringify([...colours].sort())];

  return pieceId;
};

export const convertFaceletsToCubeState = (faces) => {
  if (faces.length !== 6)
    throw new Error("Invalid cube input: exactly 6 faces are required.");

  let facesCount = Array(6).fill(0); // 0 = green, 1 = orange, 2 = blue, 3 = red, 4 = yellow, 5 = white
  faces.forEach((element) => {
    if (element.length !== 9)
      throw new Error(
        "Invalid face input: each face must contain exactly 9 stickers.",
      );
    element.forEach((color) => {
      if (color === "green") facesCount[0]++;
      if (color === "orange") facesCount[1]++;
      if (color === "blue") facesCount[2]++;
      if (color === "red") facesCount[3]++;
      if (color === "yellow") facesCount[4]++;
      if (color === "white") facesCount[5]++;
    });
  });

  facesCount.forEach((count, index) => {
    if (count !== 9) {
      throw new Error(
        `Invalid cube: expected exactly 9 ${facesColours[index]} stickers, but found ${count}.`,
      );
    }
  });

  const CORNER_FACELETS = [
    // URF
    [
      [4, 8],
      [1, 0],
      [0, 2],
    ],

    // UFL
    [
      [4, 6],
      [0, 0],
      [3, 2],
    ],

    // ULB
    [
      [4, 0],
      [3, 0],
      [2, 2],
    ],

    // UBR
    [
      [4, 2],
      [2, 0],
      [1, 2],
    ],

    // DFR
    [
      [5, 2],
      [0, 8],
      [1, 6],
    ],

    // DLF
    [
      [5, 0],
      [3, 8],
      [0, 6],
    ],

    // DBL
    [
      [5, 6],
      [2, 8],
      [3, 6],
    ],

    // DRB
    [
      [5, 8],
      [1, 8],
      [2, 6],
    ],
  ];

  // CP
  let cp = new Array(8);
  let visited = new Set();

  for (let i = 0; i < CORNER_FACELETS.length; i++) {
    let firstColourArray = CORNER_FACELETS[i][0];
    let secondColourArray = CORNER_FACELETS[i][1];
    let thirdColourArray = CORNER_FACELETS[i][2];

    let firstColour = faces[firstColourArray[0]][firstColourArray[1]];
    let secondColour = faces[secondColourArray[0]][secondColourArray[1]];
    let thirdColour = faces[thirdColourArray[0]][thirdColourArray[1]];

    let pieceId = getCornerPieceId([firstColour, secondColour, thirdColour]);

    if (pieceId === undefined) {
      throw new Error(
        `Invalid cube: unrecognized corner colour combination at position ${CORNER_NAMES[i]}.`,
      );
    }

    if (visited.has(pieceId)) {
      throw new Error(
        `Invalid cube: corner piece ${CORNER_NAMES[pieceId]} appears more than once.`,
      );
    } else {
      visited.add(pieceId);
    }

    cp[i] = pieceId;
  }

  // CO
  let co = new Array(8);

  for (let i = 0; i < CORNER_FACELETS.length; i++) {
    let firstColourArray = CORNER_FACELETS[i][0];
    let secondColourArray = CORNER_FACELETS[i][1];
    let thirdColourArray = CORNER_FACELETS[i][2];

    let firstColour = faces[firstColourArray[0]][firstColourArray[1]];
    let secondColour = faces[secondColourArray[0]][secondColourArray[1]];
    let thirdColour = faces[thirdColourArray[0]][thirdColourArray[1]];
    let cornerColours = [firstColour, secondColour, thirdColour];

    let referenceIndices = cornerColours
      .map((color, index) => {
        if (color === "white" || color === "yellow") return index;
        else return -1;
      })
      .filter((index) => index !== -1);

    if (referenceIndices.length !== 1) {
      throw new Error(
        `Invalid cube: corner at position ${CORNER_NAMES[i]} must contain exactly one yellow or white sticker.`,
      );
    }

    co[i] = referenceIndices[0];
  }

  const EDGE_FACELETS = [
    // UR
    [
      [4, 5],
      [1, 1],
    ],

    // UF
    [
      [4, 7],
      [0, 1],
    ],

    // UL
    [
      [4, 3],
      [3, 1],
    ],

    // UB
    [
      [4, 1],
      [2, 1],
    ],

    // DR
    [
      [5, 5],
      [1, 7],
    ],

    // DF
    [
      [5, 1],
      [0, 7],
    ],

    // DL
    [
      [5, 3],
      [3, 7],
    ],

    // DB
    [
      [5, 7],
      [2, 7],
    ],

    // FR
    [
      [0, 5],
      [1, 3],
    ],

    // FL
    [
      [0, 3],
      [3, 5],
    ],

    // BL
    [
      [2, 5],
      [3, 3],
    ],

    // BR
    [
      [2, 3],
      [1, 5],
    ],
  ];

  // EP
  visited.clear();
  let ep = new Array(12);

  for (let i = 0; i < EDGE_FACELETS.length; i++) {
    let firstColourArray = EDGE_FACELETS[i][0];
    let secondColourArray = EDGE_FACELETS[i][1];

    let firstColour = faces[firstColourArray[0]][firstColourArray[1]];
    let secondColour = faces[secondColourArray[0]][secondColourArray[1]];
    let colours = [firstColour, secondColour];

    let pieceId = getEdgePieceId(colours);

    if (pieceId === undefined) {
      throw new Error(
        `Invalid cube: unrecognized edge colour combination at position ${EDGE_NAMES[i]}.`,
      );
    }

    if (visited.has(pieceId)) {
      throw new Error(
        `Invalid cube: edge piece ${EDGE_NAMES[pieceId]} appears more than once.`,
      );
    } else visited.add(pieceId);

    ep[i] = pieceId;
  }

  // EO
  const eo = new Array(12);
  const udColours = ["yellow", "white"];
  const fbColours = ["green", "blue"];

  for (let i = 0; i < EDGE_FACELETS.length; i++) {
    const firstColourArray = EDGE_FACELETS[i][0];
    const secondColourArray = EDGE_FACELETS[i][1];

    const firstColour = faces[firstColourArray[0]][firstColourArray[1]];

    const secondColour = faces[secondColourArray[0]][secondColourArray[1]];

    const colours = [firstColour, secondColour];

    // Decide which reference-colour pair to use
    const isUDEdge = colours.some((color) => udColours.includes(color));

    const referenceColours = isUDEdge ? udColours : fbColours;

    // Find the reference sticker
    const referenceIndices = colours
      .map((color, index) => (referenceColours.includes(color) ? index : -1))
      .filter((index) => index !== -1);

    if (referenceIndices.length !== 1) {
      throw new Error(
        `Invalid cube: edge at position ${EDGE_NAMES[i]} must contain exactly one reference colour.`,
      );
    }

    // Find which face contains the reference sticker
    // const referenceFace =
    //   referenceIndices[0] === 0 ? firstColourArray[0] : secondColourArray[0];

    // // Calculate edge orientation
    // if (isUDEdge) {
    //   eo[i] = [4, 5].includes(referenceFace) ? 0 : 1;
    // } else {
    //   eo[i] = [0, 2].includes(referenceFace) ? 0 : 1;
    // }

    eo[i] = referenceIndices[0]
  }

  return { cp, co, ep, eo };
};
