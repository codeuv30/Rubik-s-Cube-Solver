
import { describe, it, expect } from "vitest";

import { encodeCornerPermutation, decodeCornerPermutation } from "../phase1/coordinates/cornerPermutation.js";

describe("Corner Permutation", () => {
    it("should encode a solved permutation as 0", () => {
        const permutation = [0, 1, 2, 3, 4, 5, 6, 7];

        expect(encodeCornerPermutation(permutation)).toBe(0);
    });

    it("should decode 0 into a solved permutation", () => {
        expect(decodeCornerPermutation(0)).toEqual([
            0, 1, 2, 3, 4, 5, 6, 7
        ]);
    });

    it("should correctly encode and decode a permutation", () => {
        const permutation = [1, 0, 3, 2, 5, 4, 7, 6];

        const encoded = encodeCornerPermutation(permutation);
        const decoded = decodeCornerPermutation(encoded);

        expect(decoded).toEqual(permutation);
    });

    it("should correctly encode and decode every coordinate", () => {
        for (let coordinate = 0; coordinate < 40320; coordinate++) {
            const permutation = decodeCornerPermutation(coordinate);

            expect(encodeCornerPermutation(permutation)).toBe(coordinate);
        }
    });

    it("should reject invalid coordinates", () => {
        expect(() => decodeCornerPermutation(-1)).toThrow();
        expect(() => decodeCornerPermutation(40320)).toThrow();
    });

    it("should reject invalid permutations", () => {
        expect(() => encodeCornerPermutation([0, 1, 2])).toThrow();

        expect(() =>
            encodeCornerPermutation([0, 1, 2, 3, 4, 5, 6, 6])
        ).toThrow();
    });
});
