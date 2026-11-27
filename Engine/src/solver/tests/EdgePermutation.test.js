
import { describe, it, expect } from "vitest";

import {
    encodeEdgePermutation,
    decodeEdgePermutation
} from "../phase1/coordinates/edgePermutation.js";


describe("Edge Permutation", () => {

    it("should encode solved edge permutation as 0", () => {
        const edges = [0, 1, 2, 3, 4, 5, 6, 7];

        expect(encodeEdgePermutation(edges)).toBe(0);
    });


    it("should decode coordinate 0 into solved edge permutation", () => {
        expect(decodeEdgePermutation(0)).toEqual(
            [0, 1, 2, 3, 4, 5, 6, 7]
        );
    });


    it("should correctly encode and decode a valid permutation", () => {
        const edges = [3, 0, 7, 2, 5, 1, 6, 4];

        const encoded = encodeEdgePermutation(edges);

        const decoded = decodeEdgePermutation(encoded);

        expect(decoded).toEqual(edges);
    });


    it("should correctly decode and encode all valid coordinates", () => {
        for (let i = 0; i < 40320; i++) {
            const decoded = decodeEdgePermutation(i);

            expect(encodeEdgePermutation(decoded)).toBe(i);
        }
    });


    it("should reject invalid coordinates", () => {
        expect(() => decodeEdgePermutation(-1)).toThrow();
        expect(() => decodeEdgePermutation(40320)).toThrow();
        expect(() => decodeEdgePermutation(1.5)).toThrow();
    });


    it("should reject invalid permutations", () => {
        expect(() => encodeEdgePermutation([0, 1, 2])).toThrow();

        expect(() => encodeEdgePermutation(
            [0, 1, 2, 3, 4, 5, 6, 6]
        )).toThrow();
    });

});
