
import { describe, it, expect } from "vitest";
import { createEpFromSlicePositions, decodeUDSlice, encodeUDSlice } from "../phase1/coordinates/udSlice.js"

describe("decodeUDSlice", () => {
    it("should decode coordinate 0", () => {
        expect(decodeUDSlice(0)).toEqual([0, 1, 2, 3]);
    });

    it("should decode coordinate 67", () => {
        expect(decodeUDSlice(67)).toEqual([2, 5, 6, 7]);
    });

    it("should decode coordinate 494", () => {
        expect(decodeUDSlice(494)).toEqual([8, 9, 10, 11]);
    });

    it("should return exactly 4 positions", () => {
        const result = decodeUDSlice(67);

        expect(result).toHaveLength(4);
    });

    it("should return positions in ascending order", () => {
        const result = decodeUDSlice(67);

        expect(result).toEqual([...result].sort((a, b) => a - b));
    });

    it("should return unique positions", () => {
        const result = decodeUDSlice(67);

        expect(new Set(result).size).toBe(4);
    });

    it("should return positions between 0 and 11", () => {
        const result = decodeUDSlice(67);

        result.forEach((position) => {
            expect(position).toBeGreaterThanOrEqual(0);
            expect(position).toBeLessThanOrEqual(11);
        });
    });

    it("should throw an error for negative coordinates", () => {
        expect(() => decodeUDSlice(-1)).toThrow();
    });

    it("should throw an error for coordinates greater than or equal to 495", () => {
        expect(() => decodeUDSlice(495)).toThrow();
        expect(() => decodeUDSlice(500)).toThrow();
    });

    it("should throw an error for decimal coordinates", () => {
        expect(() => decodeUDSlice(67.5)).toThrow();
    });

    it("should throw an error for NaN", () => {
        expect(() => decodeUDSlice(NaN)).toThrow();
    });

    it("should throw an error for Infinity", () => {
        expect(() => decodeUDSlice(Infinity)).toThrow();
        expect(() => decodeUDSlice(-Infinity)).toThrow();
    });

    it("should throw an error for non-number inputs", () => {
        expect(() => decodeUDSlice("67")).toThrow();
        expect(() => decodeUDSlice(null)).toThrow();
        expect(() => decodeUDSlice(undefined)).toThrow();
    });
});

describe("Slice Combination Encoding and Decoding", () => {
    it("should correctly encode a decoded coordinate", () => {
        for (let coordinate = 0; coordinate < 495; coordinate++) {
            const positions = decodeUDSlice(coordinate);

            expect(encodeUDSlice(createEpFromSlicePositions(positions))).toBe(coordinate);
        }
    });

    it("should decode all 495 coordinates into unique combinations", () => {
        const combinations = new Set();

        for (let coordinate = 0; coordinate < 495; coordinate++) {
            const positions = decodeUDSlice(coordinate);

            combinations.add(positions.join(","));
        }

        expect(combinations.size).toBe(495);
    });
});
