export function moveB(cube) {
  const newCubeState = {
    cp: [...cube.cp],
    co: [...cube.co],
    ep: [...cube.ep],
    eo: [...cube.eo],
  };

  // Rotate corners
  newCubeState.cp[2] = cube.cp[3];
  newCubeState.cp[3] = cube.cp[7];
  newCubeState.cp[7] = cube.cp[6];
  newCubeState.cp[6] = cube.cp[2];

  // Corner orientations
  newCubeState.co[2] = (cube.co[3] + 1) % 3;
  newCubeState.co[3] = (cube.co[7] + 2) % 3;
  newCubeState.co[7] = (cube.co[6] + 1) % 3;
  newCubeState.co[6] = (cube.co[2] + 2) % 3;

  // Rotate edges
  newCubeState.ep[3] = cube.ep[11];
  newCubeState.ep[11] = cube.ep[7];
  newCubeState.ep[7] = cube.ep[10];
  newCubeState.ep[10] = cube.ep[3];

  // Edge orientations
  newCubeState.eo[3] = (cube.eo[11] + 1) % 2;
  newCubeState.eo[11] = (cube.eo[7] + 1) % 2;
  newCubeState.eo[7] = (cube.eo[10] + 1) % 2;
  newCubeState.eo[10] = (cube.eo[3] + 1) % 2;

  return newCubeState;
}

export function moveBReverse(cube) {
  const newCubeState = {
    cp: [...cube.cp],
    co: [...cube.co],
    ep: [...cube.ep],
    eo: [...cube.eo],
  };

  // Rotate corners
  newCubeState.cp[3] = cube.cp[2];
  newCubeState.cp[7] = cube.cp[3];
  newCubeState.cp[6] = cube.cp[7];
  newCubeState.cp[2] = cube.cp[6];

  // Corner orientations
  newCubeState.co[3] = (cube.co[2] + 2) % 3;
  newCubeState.co[7] = (cube.co[3] + 1) % 3;
  newCubeState.co[6] = (cube.co[7] + 2) % 3;
  newCubeState.co[2] = (cube.co[6] + 1) % 3;

  // Rotate edges
  newCubeState.ep[11] = cube.ep[3];
  newCubeState.ep[7] = cube.ep[11];
  newCubeState.ep[10] = cube.ep[7];
  newCubeState.ep[3] = cube.ep[10];

  // Edge orientations
  newCubeState.eo[11] = (cube.eo[3] + 1) % 2;
  newCubeState.eo[7] = (cube.eo[11] + 1) % 2;
  newCubeState.eo[10] = (cube.eo[7] + 1) % 2;
  newCubeState.eo[3] = (cube.eo[10] + 1) % 2;

  return newCubeState;
}

export function moveBDouble(cube) {
  const newCubeState = {
    cp: [...cube.cp],
    co: [...cube.co],
    ep: [...cube.ep],
    eo: [...cube.eo],
  };

  // Rotate corners
  newCubeState.cp[2] = cube.cp[7];
  newCubeState.cp[3] = cube.cp[6];
  newCubeState.cp[7] = cube.cp[2];
  newCubeState.cp[6] = cube.cp[3];

  newCubeState.co[2] = cube.co[7];
  newCubeState.co[3] = cube.co[6];
  newCubeState.co[7] = cube.co[2];
  newCubeState.co[6] = cube.co[3];

  // Rotate edges
  newCubeState.ep[3] = cube.ep[7];
  newCubeState.ep[11] = cube.ep[10];
  newCubeState.ep[7] = cube.ep[3];
  newCubeState.ep[10] = cube.ep[11];

  newCubeState.eo[3] = cube.eo[7];
  newCubeState.eo[11] = cube.eo[10];
  newCubeState.eo[7] = cube.eo[3];
  newCubeState.eo[10] = cube.eo[11];

  return newCubeState;
}
