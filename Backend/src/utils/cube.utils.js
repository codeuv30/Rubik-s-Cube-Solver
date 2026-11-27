import { cornerIds, faces as facesColours } from "../../constants.js";

export const getCornerPieceId = (colours) => {
  let pieceId = cornerIds[JSON.stringify([...colours].sort())];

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
      if ((color = "green")) facesCount[0] = facesCount[0]++;
      if ((color = "orange")) facesCount[1] = facesCount[1]++;
      if ((color = "blue")) facesCount[2] = facesCount[2]++;
      if ((color = "red")) facesCount[3] = facesCount[3]++;
      if ((color = "yellow")) facesCount[4] = facesCount[4]++;
      if (color == "white") facesCount[5] = facesCount[5]++;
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
};