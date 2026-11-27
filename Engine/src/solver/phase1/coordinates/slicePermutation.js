import { factorial } from "../../../utils/nCr.util.js";

export function encodeSlicePermutation(permutation) {

    if(permutation.length !== 4) throw new Error("Invalid Input: Missing Items");
    if(!Array.isArray(permutation)) throw new Error("Invalid Input: Passing Non-Array value");

    let set = new Set(permutation);
    if(permutation.length !== set.size) {
        throw new Error("Invalid Input: Gave Duplicate Items")
    }

    let smalllerElements = [];

    for(let i = 0; i < permutation.length; i++) {
        if(permutation[i] < 8 || permutation[i] > 11) throw new Error("Invalid Input: Gave Invalid Permutation")
    }
    
    for(let i = 0; i < permutation.length; i++) {
        let count = 0;

        for(let j = i + 1; j < permutation.length; j++) {
            if(permutation[i] > permutation[j]) count++;
        }

        smalllerElements.push(count);
    }

    let sp = 0;

    for(let i = 0; i < permutation.length; i++) {
        sp += smalllerElements[i] * (factorial(permutation.length - 1 - i));
    }

    return sp;

}

export function decodeSlicePermutation(encodedNumber) {
    if (
        !Number.isInteger(encodedNumber) ||
        encodedNumber < 0 ||
        encodedNumber >= 24
    ) {
        throw new Error("Invalid encoded number for slice permutation.");
    }

    let remaining = encodedNumber;
    const available = [8, 9, 10, 11];
    const permutation = [];

    for (let i = 0; i < 4; i++) {
        const factor = factorial(3 - i);

        const index = Math.floor(remaining / factor);
        remaining %= factor;

        permutation.push(available.splice(index, 1)[0]);
    }

    return permutation;
}