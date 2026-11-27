import { describe, it, expect } from "vitest";

import { idaSearch } from "../phase1/idaSearch.js";
import { applyMoves } from "../../cube/moves/applyMove.js";

import { encodeCornerOrientation } from "../phase1/coordinates/cornerOrientation.js";
import { encodeEdgeOrientation } from "../phase1/coordinates/edgeOrientaition.js";
import { encodeUDSlice } from "../phase1/coordinates/udSlice.js";


function createSolvedCube() {
    return {
        cp: [0, 1, 2, 3, 4, 5, 6, 7],
        co: [0, 0, 0, 0, 0, 0, 0, 0],

        ep: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
        eo: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    };
}


function isPhase1Solved(cube) {
    return (
        encodeCornerOrientation(cube.co) === 0 &&
        encodeEdgeOrientation(cube.eo) === 0 &&
        encodeUDSlice(cube.ep) === 494
    );
}


function applySolution(cube, solution) {
    return solution.reduce(
        (currentCube, move) => applyMoves(currentCube, move),
        cube
    );
}


describe("Phase 1 IDA* Search", () => {

    it("should return an empty path for a solved cube", () => {
        const cube = createSolvedCube();

        const solution = idaSearch(cube);

        expect(solution).toEqual([]);
    });


    it("should return an empty path if Phase 1 is already solved", () => {
        const solvedCube = createSolvedCube();

        // U move changes permutation but preserves Phase 1 coordinates.
        const cube = applyMoves(solvedCube, "U");

        expect(isPhase1Solved(cube)).toBe(true);

        const solution = idaSearch(cube);

        expect(solution).toEqual([]);
    });


    it("should find a solution for a one-move scramble", () => {
        const solvedCube = createSolvedCube();

        const scrambledCube = applyMoves(solvedCube, "R");

        expect(isPhase1Solved(scrambledCube)).toBe(false);

        const solution = idaSearch(scrambledCube);

        expect(Array.isArray(solution)).toBe(true);
        expect(solution.length).toBeGreaterThan(0);

        const finalCube = applySolution(scrambledCube, solution);

        expect(isPhase1Solved(finalCube)).toBe(true);
    });

});