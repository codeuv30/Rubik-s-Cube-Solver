export function moveD(cube) {
  const newCubeState = {
    cp: [...cube.cp],
    co: [...cube.co],
    ep: [...cube.ep],
    eo: [...cube.eo],
  };

  // Rotate corners
  newCubeState.cp[4] = cube.cp[5];
  newCubeState.cp[5] = cube.cp[6];
  newCubeState.cp[6] = cube.cp[7];
  newCubeState.cp[7] = cube.cp[4];

  newCubeState.co[4] = cube.co[5];
  newCubeState.co[5] = cube.co[6];
  newCubeState.co[6] = cube.co[7];
  newCubeState.co[7] = cube.co[4];

  // Rotate edges
  newCubeState.ep[4] = cube.ep[5];
  newCubeState.ep[5] = cube.ep[6];
  newCubeState.ep[6] = cube.ep[7];
  newCubeState.ep[7] = cube.ep[4];

  newCubeState.eo[4] = cube.eo[5];
  newCubeState.eo[5] = cube.eo[6];
  newCubeState.eo[6] = cube.eo[7];
  newCubeState.eo[7] = cube.eo[4];

  return newCubeState;
}

export function moveDReverse(cube) {
  const newCubeState = {
    cp: [...cube.cp],
    co: [...cube.co],
    ep: [...cube.ep],
    eo: [...cube.eo],
  };

  // Rotate corners
  newCubeState.cp[4] = cube.cp[7];
  newCubeState.cp[5] = cube.cp[4];
  newCubeState.cp[6] = cube.cp[5];
  newCubeState.cp[7] = cube.cp[6];

  newCubeState.co[4] = cube.co[7];
  newCubeState.co[5] = cube.co[4];
  newCubeState.co[6] = cube.co[5];
  newCubeState.co[7] = cube.co[6];

  // Rotate edges
  newCubeState.ep[4] = cube.ep[7];
  newCubeState.ep[5] = cube.ep[4];
  newCubeState.ep[6] = cube.ep[5];
  newCubeState.ep[7] = cube.ep[6];

  newCubeState.eo[4] = cube.eo[7];
  newCubeState.eo[5] = cube.eo[4];
  newCubeState.eo[6] = cube.eo[5];
  newCubeState.eo[7] = cube.eo[6];

  return newCubeState;
}

export function moveDDouble(cube) {
  const newCubeState = {
    cp: [...cube.cp],
    co: [...cube.co],
    ep: [...cube.ep],
    eo: [...cube.eo],
  };

  // Rotate corners
  newCubeState.cp[4] = cube.cp[6];
  newCubeState.cp[5] = cube.cp[7];
  newCubeState.cp[6] = cube.cp[4];
  newCubeState.cp[7] = cube.cp[5];

  newCubeState.co[4] = cube.co[6];
  newCubeState.co[5] = cube.co[7];
  newCubeState.co[6] = cube.co[4];
  newCubeState.co[7] = cube.co[5];

  // Rotate edges
  newCubeState.ep[4] = cube.ep[6];
  newCubeState.ep[5] = cube.ep[7];
  newCubeState.ep[6] = cube.ep[4];
  newCubeState.ep[7] = cube.ep[5];

  newCubeState.eo[4] = cube.eo[6];
  newCubeState.eo[5] = cube.eo[7];
  newCubeState.eo[6] = cube.eo[4];
  newCubeState.eo[7] = cube.eo[5];

  return newCubeState;
}
