
import { describe, it, expect } from "vitest";

import {
    encodeSlicePermutation,
    decodeSlicePermutation
} from "../phase1/coordinates/slicePermutation.js";


describe("encodeSlicePermutation", () => {

    it("should encode solved slice permutation as 0", () => {
        expect(encodeSlicePermutation([8, 9, 10, 11])).toBe(0);
    });

    it("should correctly encode a valid permutation", () => {
        expect(encodeSlicePermutation([11, 9, 8, 10])).toBe(20);
    });

    it("should encode reverse permutation as 23", () => {
        expect(encodeSlicePermutation([11, 10, 9, 8])).toBe(23);
    });

    it("should encode another valid permutation", () => {
        expect(encodeSlicePermutation([9, 11, 10, 8])).toBe(11);
    });

    it("should reject duplicate elements", () => {
        expect(() => encodeSlicePermutation([8, 9, 9, 11])).toThrow();
    });

    it("should reject missing elements", () => {
        expect(() => encodeSlicePermutation([8, 9, 10])).toThrow();
    });

    it("should reject invalid elements", () => {
        expect(() => encodeSlicePermutation([8, 9, 10, 12])).toThrow();
    });

});


describe("decodeSlicePermutation", () => {
    it("should decode 0 to the solved permutation", () => {
        expect(decodeSlicePermutation(0)).toEqual([8, 9, 10, 11]);
    });

    it("should decode a valid permutation", () => {
        expect(decodeSlicePermutation(20)).toEqual([11, 9, 8, 10]);
    });

    it("should decode the maximum coordinate", () => {
        expect(decodeSlicePermutation(23)).toEqual([11, 10, 9, 8]);
    });

    it("should return all 24 unique permutations", () => {
        const permutations = new Set();

        for (let i = 0; i < 24; i++) {
            permutations.add(
                JSON.stringify(decodeSlicePermutation(i))
            );
        }

        expect(permutations.size).toBe(24);
    });

    it("should contain only valid slice edge IDs", () => {
        for (let i = 0; i < 24; i++) {
            const result = decodeSlicePermutation(i);

            expect(result).toHaveLength(4);
            expect([...result].sort((a, b) => a - b))
                .toEqual([8, 9, 10, 11]);
        }
    });

    it("should round-trip with the encoder", () => {
        for (let i = 0; i < 24; i++) {
            const decoded = decodeSlicePermutation(i);

            expect(encodeSlicePermutation(decoded)).toBe(i);
        }
    });

    it("should reject invalid coordinates", () => {
        expect(() => decodeSlicePermutation(-1)).toThrow();
        expect(() => decodeSlicePermutation(24)).toThrow();
        expect(() => decodeSlicePermutation(1.5)).toThrow();
        expect(() => decodeSlicePermutation("5")).toThrow();
        expect(() => decodeSlicePermutation(NaN)).toThrow();
    });
});
