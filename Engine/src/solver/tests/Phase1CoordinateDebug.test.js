import { describe, it, expect } from "vitest";

import { encodeCornerOrientation } from "../phase1/coordinates/cornerOrientation.js";
import { encodeEdgeOrientation } from "../phase1/coordinates/edgeOrientaition.js";
import { encodeUDSlice } from "../phase1/coordinates/udSlice.js";

describe("Phase 1 Coordinate Debug", () => {
    it("should encode solved cube coordinates correctly", () => {
        const cube = {
            cp: [0, 1, 2, 3, 4, 5, 6, 7],
            co: [0, 0, 0, 0, 0, 0, 0, 0],
            ep: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
            eo: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        };

        expect(encodeCornerOrientation(cube.co)).toBe(0);
        expect(encodeEdgeOrientation(cube.eo)).toBe(0);
        expect(encodeUDSlice(cube.ep)).toBe(494);
    });
});