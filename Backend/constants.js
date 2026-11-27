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