export const faces = {
  0: "green",
  1: "orange",
  2: "blue",
  3: "red",
  4: "yellow",
  5: "white",
};

export const cornerIds = {
    [JSON.stringify(["green", "orange", "yellow"])]: 0, // 0: URF
    [JSON.stringify(["green", "red", "yellow"])]: 1, // 1: UFL
    [JSON.stringify(["blue", "red", "yellow"])]: 2, // 2: ULB
    [JSON.stringify(["blue", "orange", "yellow"])]: 3, // 3: UBR
    [JSON.stringify(["green", "orange", "white"])]: 4, // 4: DFR
    [JSON.stringify(["green", "red", "white"])]: 5, // 5: DLF
    [JSON.stringify(["blue", "red", "white"])]: 6, // 6: DBL
    [JSON.stringify(["blue", "orange", "white"])]: 7, // 7: DRB
};


export const edgeIds = {
  [JSON.stringify(["orange", "yellow"])]: 0, // UR
  [JSON.stringify(["green", "yellow"])]: 1,  // UF
  [JSON.stringify(["red", "yellow"])]: 2,    // UL
  [JSON.stringify(["blue", "yellow"])]: 3,   // UB

  [JSON.stringify(["orange", "white"])]: 4,  // DR
  [JSON.stringify(["green", "white"])]: 5,   // DF
  [JSON.stringify(["red", "white"])]: 6,     // DL
  [JSON.stringify(["blue", "white"])]: 7,    // DB

  [JSON.stringify(["green", "orange"])]: 8,  // FR
  [JSON.stringify(["green", "red"])]: 9,     // FL
  [JSON.stringify(["blue", "red"])]: 10,     // BL
  [JSON.stringify(["blue", "orange"])]: 11,  // BR
};

export const CORNER_NAMES = [
  "URF", "UFL", "ULB", "UBR",
  "DFR", "DLF", "DBL", "DRB"
];

export const EDGE_NAMES = [
  "UR", "UF", "UL", "UB",
  "DR", "DF", "DL", "DB",
  "FR", "FL", "BL", "BR"
];