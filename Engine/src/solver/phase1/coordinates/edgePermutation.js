
export function encodeEdgePermutation(edgePermutation) {
    if (!Array.isArray(edgePermutation) || edgePermutation.length !== 8) {
        throw new Error("Edge permutation must contain exactly 8 elements.");
    }

    const sortedEdges = [...edgePermutation].sort((a, b) => a - b);

    for (let i = 0; i < 8; i++) {
        if (sortedEdges[i] !== i) {
            throw new Error("Invalid edge permutation.");
        }
    }

    let encodedValue = 0;

    for (let i = 0; i < 8; i++) {
        let smallerEdges = 0;

        for (let j = i + 1; j < 8; j++) {
            if (edgePermutation[j] < edgePermutation[i]) {
                smallerEdges++;
            }
        }

        encodedValue = encodedValue * (8 - i) + smallerEdges;
    }

    return encodedValue;
}


export function decodeEdgePermutation(encodedValue) {
    if (!Number.isInteger(encodedValue) || encodedValue < 0 || encodedValue >= 40320) {
        throw new Error("Invalid edge permutation coordinate.");
    }

    const factorials = [1, 1, 2, 6, 24, 120, 720, 5040];

    const availableEdges = [0, 1, 2, 3, 4, 5, 6, 7];

    const edgePermutation = [];

    let remainingValue = encodedValue;

    for (let i = 0; i < 8; i++) {
        const factorial = factorials[7 - i];

        const index = Math.floor(remainingValue / factorial);

        remainingValue %= factorial;

        edgePermutation.push(availableEdges[index]);

        availableEdges.splice(index, 1);
    }

    return edgePermutation;
}
