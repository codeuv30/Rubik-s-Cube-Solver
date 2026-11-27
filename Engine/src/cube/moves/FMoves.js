export function moveF(cube) {
  const newCubeState = {
    cp: [...cube.cp],
    co: [...cube.co],
    ep: [...cube.ep],
    eo: [...cube.eo],
  };

  // Rotate corners
  newCubeState.cp[0] = cube.cp[1];
  newCubeState.cp[1] = cube.cp[5];
  newCubeState.cp[5] = cube.cp[4];
  newCubeState.cp[4] = cube.cp[0];

  // Rotate corner orientations
  newCubeState.co[0] = (cube.co[1] + 1) % 3;
  newCubeState.co[1] = (cube.co[5] + 2) % 3;
  newCubeState.co[5] = (cube.co[4] + 1) % 3;
  newCubeState.co[4] = (cube.co[0] + 2) % 3;

  // Rotate edges
  newCubeState.ep[1] = cube.ep[9];
  newCubeState.ep[9] = cube.ep[5];
  newCubeState.ep[5] = cube.ep[8];
  newCubeState.ep[8] = cube.ep[1];

  // Flip edge orientations
  newCubeState.eo[1] = (cube.eo[9] + 1) % 2;
  newCubeState.eo[9] = (cube.eo[5] + 1) % 2;
  newCubeState.eo[5] = (cube.eo[8] + 1) % 2;
  newCubeState.eo[8] = (cube.eo[1] + 1) % 2;

  return newCubeState;
}

export function moveFReverse(cube) {
  const newCubeState = {
    cp: [...cube.cp],
    co: [...cube.co],
    ep: [...cube.ep],
    eo: [...cube.eo],
  };

  // Rotate corners
  newCubeState.cp[1] = cube.cp[0];
  newCubeState.cp[5] = cube.cp[1];
  newCubeState.cp[4] = cube.cp[5];
  newCubeState.cp[0] = cube.cp[4];

  // Rotate corner orientations
  newCubeState.co[1] = (cube.co[0] + 2) % 3;
  newCubeState.co[5] = (cube.co[1] + 1) % 3;
  newCubeState.co[4] = (cube.co[5] + 2) % 3;
  newCubeState.co[0] = (cube.co[4] + 1) % 3;

  // Rotate edges
  newCubeState.ep[9] = cube.ep[1];
  newCubeState.ep[5] = cube.ep[9];
  newCubeState.ep[8] = cube.ep[5];
  newCubeState.ep[1] = cube.ep[8];

  // Flip edge orientations
  newCubeState.eo[9] = (cube.eo[1] + 1) % 2;
  newCubeState.eo[5] = (cube.eo[9] + 1) % 2;
  newCubeState.eo[8] = (cube.eo[5] + 1) % 2;
  newCubeState.eo[1] = (cube.eo[8] + 1) % 2;

  return newCubeState;
}

export function moveFDouble(cube) {
  const newCubeState = {
    cp: [...cube.cp],
    co: [...cube.co],
    ep: [...cube.ep],
    eo: [...cube.eo],
  };

  // Rotate corners
  newCubeState.cp[0] = cube.cp[5];
  newCubeState.cp[1] = cube.cp[4];
  newCubeState.cp[5] = cube.cp[0];
  newCubeState.cp[4] = cube.cp[1];

  newCubeState.co[0] = cube.co[5];
  newCubeState.co[1] = cube.co[4];
  newCubeState.co[5] = cube.co[0];
  newCubeState.co[4] = cube.co[1];

  // Rotate edges
  newCubeState.ep[1] = cube.ep[5];
  newCubeState.ep[9] = cube.ep[8];
  newCubeState.ep[5] = cube.ep[1];
  newCubeState.ep[8] = cube.ep[9];

  newCubeState.eo[1] = cube.eo[5];
  newCubeState.eo[9] = cube.eo[8];
  newCubeState.eo[5] = cube.eo[1];
  newCubeState.eo[8] = cube.eo[9];

  return newCubeState;
}
