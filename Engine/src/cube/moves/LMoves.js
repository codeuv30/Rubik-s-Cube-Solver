export function moveL(cube) {
  const newCubeState = {
    cp: [...cube.cp],
    co: [...cube.co],
    ep: [...cube.ep],
    eo: [...cube.eo],
  };

  // Rotate corners
  newCubeState.cp[1] = cube.cp[2];
  newCubeState.cp[2] = cube.cp[6];
  newCubeState.cp[6] = cube.cp[5];
  newCubeState.cp[5] = cube.cp[1];

  // Rotate corner orientations
  newCubeState.co[1] = (cube.co[2] + 1) % 3;
  newCubeState.co[2] = (cube.co[6] + 2) % 3;
  newCubeState.co[6] = (cube.co[5] + 1) % 3;
  newCubeState.co[5] = (cube.co[1] + 2) % 3;

  // Rotate edges
  // Rotate edges
  newCubeState.ep[9] = cube.ep[2];
  newCubeState.ep[6] = cube.ep[9];
  newCubeState.ep[10] = cube.ep[6];
  newCubeState.ep[2] = cube.ep[10];

  newCubeState.eo[2] = cube.eo[10];
  newCubeState.eo[9] = cube.eo[2];
  newCubeState.eo[6] = cube.eo[9];
  newCubeState.eo[10] = cube.eo[6];

  return newCubeState;
}

export function moveLReverse(cube) {
  const newCubeState = {
    cp: [...cube.cp],
    co: [...cube.co],
    ep: [...cube.ep],
    eo: [...cube.eo],
  };

  // Rotate corners
  newCubeState.cp[2] = cube.cp[1];
  newCubeState.cp[6] = cube.cp[2];
  newCubeState.cp[5] = cube.cp[6];
  newCubeState.cp[1] = cube.cp[5];

  // Rotate corner orientations
  newCubeState.co[2] = (cube.co[1] + 2) % 3;
  newCubeState.co[6] = (cube.co[2] + 1) % 3;
  newCubeState.co[5] = (cube.co[6] + 2) % 3;
  newCubeState.co[1] = (cube.co[5] + 1) % 3;

  // Rotate edges
  newCubeState.ep[2] = cube.ep[9];
  newCubeState.ep[9] = cube.ep[6];
  newCubeState.ep[6] = cube.ep[10];
  newCubeState.ep[10] = cube.ep[2];

  newCubeState.eo[2] = cube.eo[9];
  newCubeState.eo[9] = cube.eo[6];
  newCubeState.eo[6] = cube.eo[10];
  newCubeState.eo[10] = cube.eo[2];

  return newCubeState;
}

export function moveLDouble(cube) {
  const newCubeState = {
    cp: [...cube.cp],
    co: [...cube.co],
    ep: [...cube.ep],
    eo: [...cube.eo],
  };

  // Rotate corners
  newCubeState.cp[1] = cube.cp[6];
  newCubeState.cp[2] = cube.cp[5];
  newCubeState.cp[6] = cube.cp[1];
  newCubeState.cp[5] = cube.cp[2];

  // Rotate corner orientations
  newCubeState.co[1] = (cube.co[6] + 0) % 3;
  newCubeState.co[2] = (cube.co[5] + 0) % 3;
  newCubeState.co[6] = (cube.co[1] + 0) % 3;
  newCubeState.co[5] = (cube.co[2] + 0) % 3;

  // Rotate edges
  newCubeState.ep[2] = cube.ep[6];
  newCubeState.ep[9] = cube.ep[10];
  newCubeState.ep[6] = cube.ep[2];
  newCubeState.ep[10] = cube.ep[9];

  newCubeState.eo[2] = cube.eo[6];
  newCubeState.eo[9] = cube.eo[10];
  newCubeState.eo[6] = cube.eo[2];
  newCubeState.eo[10] = cube.eo[9];

  return newCubeState;
}
