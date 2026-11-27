export function encodeCornerOrientation(co) {
  if (co.length !== 8) {
    throw new Error("Corners: Invalid orientation length");
  }

  let sum = 0;

  for (let i = 0; i < co.length; i++) {
    if (co[i] !== 0 && co[i] !== 1 && co[i] !== 2) {
      throw new Error("Corners: Invalid orientation values");
    }
    sum += co[i];
  }

  if (sum % 3 !== 0) {
    throw new Error("Cube: Invalid corner orientation sum.");
  }

  let encodedNumber = 0;
  let multiplier = 1;

  for (let i = 0; i < co.length - 1; i++) {
    encodedNumber += co[i] * multiplier;
    multiplier *= 3;
  }

  return encodedNumber;
}

export function decodeCornerOrientation(encodedNumber) {
    if(encodedNumber < 0 || encodedNumber >= 2187) {
        throw new Error("Encoded number out of valid range for corner orientation.");
    }

    if(!Number.isInteger(encodedNumber) || isNaN(encodedNumber) || !isFinite(encodedNumber)) {
        throw new Error("Invalid encoded number for corner orientation.");
    }

    let co = [];

    for(let i = 0; i < 7; i++) {
        co[i] = encodedNumber % 3;
        encodedNumber = Math.floor(encodedNumber / 3);
    }

    let sum = co.reduce((acc, val) => acc + val, 0);

    let eigthValue = (3 - (sum % 3)) % 3;
    co[7] = eigthValue;

    return co;
}