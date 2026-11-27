export function encodeCornerPermutation(cornerPermutation) {
  if (!Array.isArray(cornerPermutation) || cornerPermutation.length !== 8) {
    throw new Error("Corner permutation must contain exactly 8 elements.");
  }

  const sortedCorners = [...cornerPermutation].sort((a, b) => a - b);

  if (!sortedCorners.every((corner, index) => corner === index)) {
    throw new Error("Invalid corner permutation.");
  }

  let encodedValue = 0;

  for (let i = 0; i < 8; i++) {
    let smallerCorners = 0;

    for (let j = i + 1; j < 8; j++) {
      if (cornerPermutation[j] < cornerPermutation[i]) {
        smallerCorners++;
      }
    }

    encodedValue = encodedValue * (8 - i) + smallerCorners;
  }

  return encodedValue;
}



export function decodeCornerPermutation(encodedValue) {
    if (
        !Number.isInteger(encodedValue) ||
        encodedValue < 0 ||
        encodedValue >= 40320
    ) {
        throw new Error("Invalid encoded corner permutation.");
    }

    const factorials = [1, 1, 2, 6, 24, 120, 720, 5040];

    const availableCorners = [0, 1, 2, 3, 4, 5, 6, 7];

    const cornerPermutation = [];

    let remainingValue = encodedValue;

    for (let i = 0; i < 8; i++) {
        const factorial = factorials[7 - i];

        const index = Math.floor(remainingValue / factorial);

        remainingValue %= factorial;

        cornerPermutation.push(availableCorners[index]);

        availableCorners.splice(index, 1);
    }

    return cornerPermutation;
}
