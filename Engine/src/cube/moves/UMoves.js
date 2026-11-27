export function moveU(cube) {
  const newCubeState = {
    cp: [...cube.cp],
    co: [...cube.co],
    ep: [...cube.ep],
    eo: [...cube.eo],
  };

  // Rotate corners
  newCubeState.cp[0] = cube.cp[3];
  newCubeState.cp[1] = cube.cp[0];
  newCubeState.cp[2] = cube.cp[1];
  newCubeState.cp[3] = cube.cp[2];

  newCubeState.co[0] = cube.co[3];
  newCubeState.co[1] = cube.co[0];
  newCubeState.co[2] = cube.co[1];
  newCubeState.co[3] = cube.co[2];

  // Rotate edges
  newCubeState.ep[0] = cube.ep[3];
  newCubeState.ep[1] = cube.ep[0];
  newCubeState.ep[2] = cube.ep[1];
  newCubeState.ep[3] = cube.ep[2];

  newCubeState.eo[0] = cube.eo[3];
  newCubeState.eo[1] = cube.eo[0];
  newCubeState.eo[2] = cube.eo[1];
  newCubeState.eo[3] = cube.eo[2];

  return newCubeState;
}

export function moveUReverse(cube) {
  const newCubeState = {
    cp: [...cube.cp],
    co: [...cube.co],
    ep: [...cube.ep],
    eo: [...cube.eo],
  };

  // Rotate corners
  newCubeState.cp[0] = cube.cp[1];
  newCubeState.cp[1] = cube.cp[2];
  newCubeState.cp[2] = cube.cp[3];
  newCubeState.cp[3] = cube.cp[0];

  newCubeState.co[0] = cube.co[1];
  newCubeState.co[1] = cube.co[2];
  newCubeState.co[2] = cube.co[3];
  newCubeState.co[3] = cube.co[0];

  // Rotate edges
  newCubeState.ep[0] = cube.ep[1];
  newCubeState.ep[1] = cube.ep[2];
  newCubeState.ep[2] = cube.ep[3];
  newCubeState.ep[3] = cube.ep[0];

  newCubeState.eo[0] = cube.eo[1];
  newCubeState.eo[1] = cube.eo[2];
  newCubeState.eo[2] = cube.eo[3];
  newCubeState.eo[3] = cube.eo[0];

  return newCubeState;
}

export function moveUDouble(cube) {
  const newCubeState = {
    cp: [...cube.cp],
    co: [...cube.co],
    ep: [...cube.ep],
    eo: [...cube.eo],
  };

  // Rotate corners
  newCubeState.cp[0] = cube.cp[2];
  newCubeState.cp[1] = cube.cp[3];
  newCubeState.cp[2] = cube.cp[0];
  newCubeState.cp[3] = cube.cp[1];

  newCubeState.co[0] = cube.co[2];
  newCubeState.co[1] = cube.co[3];
  newCubeState.co[2] = cube.co[0];
  newCubeState.co[3] = cube.co[1];

  // Rotate edges
  newCubeState.ep[0] = cube.ep[2];
  newCubeState.ep[1] = cube.ep[3];
  newCubeState.ep[2] = cube.ep[0];
  newCubeState.ep[3] = cube.ep[1];

  newCubeState.eo[0] = cube.eo[2];
  newCubeState.eo[1] = cube.eo[3];
  newCubeState.eo[2] = cube.eo[0];
  newCubeState.eo[3] = cube.eo[1];

  return newCubeState;
}
