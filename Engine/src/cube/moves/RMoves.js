export function moveR(cube) {
  const newCubeState = {
    cp: [...cube.cp],
    co: [...cube.co],
    ep: [...cube.ep],
    eo: [...cube.eo],
  };

  // Rotate corners
  newCubeState.cp[0] = cube.cp[4];
  newCubeState.cp[3] = cube.cp[0];
  newCubeState.cp[7] = cube.cp[3];
  newCubeState.cp[4] = cube.cp[7];

  // Rotate corner orientations
  newCubeState.co[0] = (cube.co[4] + 2) % 3;
  newCubeState.co[3] = (cube.co[0] + 1) % 3;
  newCubeState.co[7] = (cube.co[3] + 2) % 3;
  newCubeState.co[4] = (cube.co[7] + 1) % 3;

  // Rotate edges
  newCubeState.ep[0] = cube.ep[8];
  newCubeState.ep[11] = cube.ep[0];
  newCubeState.ep[4] = cube.ep[11];
  newCubeState.ep[8] = cube.ep[4];

  // Edge orientations
  newCubeState.eo[0] = cube.eo[8];
  newCubeState.eo[11] = cube.eo[0];
  newCubeState.eo[4] = cube.eo[11];
  newCubeState.eo[8] = cube.eo[4];

  return newCubeState;
}

export function moveRReverse(cube) {
  const newCubeState = {
    cp: [...cube.cp],
    co: [...cube.co],
    ep: [...cube.ep],
    eo: [...cube.eo],
  };

  // Rotate corners
  newCubeState.cp[0] = cube.cp[3];
  newCubeState.cp[3] = cube.cp[7];
  newCubeState.cp[7] = cube.cp[4];
  newCubeState.cp[4] = cube.cp[0];

  // Rotate corner orientations
  newCubeState.co[0] = (cube.co[3] + 2) % 3;
  newCubeState.co[3] = (cube.co[7] + 1) % 3;
  newCubeState.co[7] = (cube.co[4] + 2) % 3;
  newCubeState.co[4] = (cube.co[0] + 1) % 3;

  // Rotate edges
  newCubeState.ep[0] = cube.ep[11];
  newCubeState.ep[11] = cube.ep[4];
  newCubeState.ep[4] = cube.ep[8];
  newCubeState.ep[8] = cube.ep[0];

  // Edge Orientations
  newCubeState.eo[0] = cube.eo[11];
  newCubeState.eo[11] = cube.eo[4];
  newCubeState.eo[4] = cube.eo[8];
  newCubeState.eo[8] = cube.eo[0];

  return newCubeState;
}

export function moveRDouble(cube) {
  const newCubeState = {
    cp: [...cube.cp],
    co: [...cube.co],
    ep: [...cube.ep],
    eo: [...cube.eo],
  };

  // Rotate corners
  newCubeState.cp[0] = cube.cp[7];
  newCubeState.cp[3] = cube.cp[4];
  newCubeState.cp[7] = cube.cp[0];
  newCubeState.cp[4] = cube.cp[3];

  // Rotate corner orientations
  newCubeState.co[0] = (cube.co[7] + 0) % 3;
  newCubeState.co[3] = (cube.co[4] + 0) % 3;
  newCubeState.co[7] = (cube.co[0] + 0) % 3;
  newCubeState.co[4] = (cube.co[3] + 0) % 3;

  // Rotate edges
  newCubeState.ep[0] = cube.ep[4];
  newCubeState.ep[11] = cube.ep[8];
  newCubeState.ep[4] = cube.ep[0];
  newCubeState.ep[8] = cube.ep[11];

  // Edge Orientations
  newCubeState.eo[0] = cube.eo[4];
  newCubeState.eo[11] = cube.eo[8];
  newCubeState.eo[4] = cube.eo[0];
  newCubeState.eo[8] = cube.eo[11];

  return newCubeState;
}
