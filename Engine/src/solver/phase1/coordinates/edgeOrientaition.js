export function encodeEdgeOrientation(eo) {
  if (eo.length !== 12) {
    throw new Error("Edges: Invalid orientation length");
  }

  let sum = 0;

  for (let i = 0; i < eo.length; i++) {
    if (eo[i] !== 0 && eo[i] !== 1) {
      throw new Error("Edges: Invalid orientation values");
    }
    sum += eo[i];
  }

  if (sum % 2 !== 0) {
    throw new Error("Cube: Invalid edge orientation sum.");
  }

  let encodedNumber = 0;
  let multiplier = 1;

  for (let i = 0; i < eo.length - 1; i++) {
    encodedNumber += eo[i] * multiplier;
    multiplier *= 2;
  }

  return encodedNumber;
}

export function decodeEdgeOrientation(encodedNumber) {
    if(encodedNumber < 0 || encodedNumber >= 2048) {
        throw new Error("Encoded number out of valid range for edge orientation.");
    }

    if(!Number.isInteger(encodedNumber) || isNaN(encodedNumber) || !isFinite(encodedNumber)) {
        throw new Error("Invalid encoded number for edge orientation.");
    }

    let eo = [];

    for(let i = 0; i < 11; i++) {
        eo[i] = encodedNumber % 2;
        encodedNumber = Math.floor(encodedNumber / 2);
    }

    let sum = eo.reduce((acc, val) => acc + val, 0);

    let eigthValue = (2 - (sum % 2)) % 2;
    eo[11] = eigthValue;

    return eo;
}