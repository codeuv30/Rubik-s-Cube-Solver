
import { describe, it, expect } from "vitest";

import {
    cpMoveTable,
    epMoveTable,
    spMoveTable,
    coMoveTable,
    eoMoveTable,
    udSliceMoveTable,
} from "../phase1/moveTables/moveTables.js";

import {
    moveOrder,
    phase2MoveOrder,
} from "../phase1/moveTables/moveOrder.js";

import {
    decodeCornerPermutation,
    encodeCornerPermutation,
} from "../phase1/coordinates/cornerPermutation.js";

import {
    decodeEdgePermutation,
    encodeEdgePermutation,
} from "../phase1/coordinates/edgePermutation.js";

import {
    decodeSlicePermutation,
    encodeSlicePermutation,
} from "../phase1/coordinates/slicePermutation.js";

import {
    decodeCornerOrientation,
    encodeCornerOrientation,
} from "../phase1/coordinates/cornerOrientation.js";

import {
    decodeEdgeOrientation,
    encodeEdgeOrientation,
} from "../phase1/coordinates/edgeOrientaition.js";

import {
    decodeUDSlice,
    encodeUDSlice,
} from "../phase1/coordinates/udSlice.js";

import { applyMoves } from "../../cube/moves/applyMove.js";


const SOLVED_EDGES = [
    0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11
];

const SOLVED_CORNERS = [
    0, 1, 2, 3, 4, 5, 6, 7
];


// ========================================
// Corner Permutation Move Table - Phase 2
// ========================================

describe("Corner Permutation Move Table", () => {

    it("should generate correct coordinates for every transition", () => {

        expect(cpMoveTable).toHaveLength(40320);

        for (let i = 0; i < 40320; i++) {

            const cp = decodeCornerPermutation(i);

            expect(cpMoveTable[i]).toHaveLength(10);

            const tempCube = {
                cp,
                co: Array(8).fill(0),
                ep: [...SOLVED_EDGES],
                eo: Array(12).fill(0),
            };

            for (let j = 0; j < phase2MoveOrder.length; j++) {

                const move = phase2MoveOrder[j];

                const cubeState = applyMoves(tempCube, move);

                const expected = encodeCornerPermutation(cubeState.cp);

                const actual = cpMoveTable[i][j];

                if (actual !== expected) {
                    throw new Error(
                        `CP mismatch | coordinate: ${i} | move: ${move} | expected: ${expected} | actual: ${actual}`
                    );
                }
            }
        }
    });

});


// ========================================
// Edge Permutation Move Table - Phase 2
// ========================================

describe("Edge Permutation Move Table", () => {

    it("should generate correct coordinates for every transition", () => {

        expect(epMoveTable).toHaveLength(40320);

        for (let i = 0; i < 40320; i++) {

            const ep = decodeEdgePermutation(i);

            expect(epMoveTable[i]).toHaveLength(10);

            const tempCube = {
                cp: [...SOLVED_CORNERS],
                co: Array(8).fill(0),
                ep: [...ep, 8, 9, 10, 11],
                eo: Array(12).fill(0),
            };

            for (let j = 0; j < phase2MoveOrder.length; j++) {

                const move = phase2MoveOrder[j];

                const cubeState = applyMoves(tempCube, move);

                const expected = encodeEdgePermutation(
                    cubeState.ep.slice(0, 8)
                );

                const actual = epMoveTable[i][j];

                if (actual !== expected) {
                    throw new Error(
                        `EP mismatch | coordinate: ${i} | move: ${move} | expected: ${expected} | actual: ${actual}`
                    );
                }
            }
        }
    });

});


// ========================================
// Slice Permutation Move Table - Phase 2
// ========================================

describe("Slice Permutation Move Table", () => {

    it("should generate correct coordinates for every transition", () => {

        expect(spMoveTable).toHaveLength(24);

        for (let i = 0; i < 24; i++) {

            const sp = decodeSlicePermutation(i);

            expect(spMoveTable[i]).toHaveLength(10);

            const tempCube = {
                cp: [...SOLVED_CORNERS],
                co: Array(8).fill(0),
                ep: [...SOLVED_EDGES.slice(0, 8), ...sp],
                eo: Array(12).fill(0),
            };

            for (let j = 0; j < phase2MoveOrder.length; j++) {

                const move = phase2MoveOrder[j];

                const cubeState = applyMoves(tempCube, move);

                const expected = encodeSlicePermutation(
                    cubeState.ep.slice(8, 12)
                );

                const actual = spMoveTable[i][j];

                if (actual !== expected) {
                    throw new Error(
                        `SP mismatch | coordinate: ${i} | move: ${move} | expected: ${expected} | actual: ${actual}`
                    );
                }

                const slicePositions = [];

                for (let position = 0; position < 12; position++) {
                    if (cubeState.ep[position] >= 8) {
                        slicePositions.push(position);
                    }
                }

                expect(slicePositions.sort((a, b) => a - b)).toEqual([
                    8, 9, 10, 11
                ]);
            }
        }
    });

});


// ========================================
// Corner Orientation Move Table - Phase 1
// ========================================

describe("Corner Orientation Move Table", () => {

    it("should generate correct coordinates for every transition", () => {

        expect(coMoveTable).toHaveLength(2187);

        for (let i = 0; i < 2187; i++) {

            const co = decodeCornerOrientation(i);

            expect(coMoveTable[i]).toHaveLength(18);

            const tempCube = {
                cp: [...SOLVED_CORNERS],
                co,
                ep: [...SOLVED_EDGES],
                eo: Array(12).fill(0),
            };

            for (let j = 0; j < moveOrder.length; j++) {

                const move = moveOrder[j];

                const cubeState = applyMoves(tempCube, move);

                const expected = encodeCornerOrientation(cubeState.co);

                const actual = coMoveTable[i][j];

                if (actual !== expected) {
                    throw new Error(
                        `CO mismatch | coordinate: ${i} | move: ${move} | expected: ${expected} | actual: ${actual}`
                    );
                }
            }
        }
    });

});


// ========================================
// Edge Orientation Move Table - Phase 1
// ========================================

describe("Edge Orientation Move Table", () => {

    it("should generate correct coordinates for every transition", () => {

        expect(eoMoveTable).toHaveLength(2048);

        for (let i = 0; i < 2048; i++) {

            const eo = decodeEdgeOrientation(i);

            expect(eoMoveTable[i]).toHaveLength(18);

            const tempCube = {
                cp: [...SOLVED_CORNERS],
                co: Array(8).fill(0),
                ep: [...SOLVED_EDGES],
                eo,
            };

            for (let j = 0; j < moveOrder.length; j++) {

                const move = moveOrder[j];

                const cubeState = applyMoves(tempCube, move);

                const expected = encodeEdgeOrientation(cubeState.eo);

                const actual = eoMoveTable[i][j];

                if (actual !== expected) {
                    throw new Error(
                        `EO mismatch | coordinate: ${i} | move: ${move} | expected: ${expected} | actual: ${actual}`
                    );
                }
            }
        }
    });

});


// ========================================
// UD-Slice Move Table - Phase 1
// ========================================

describe("UD-Slice Move Table", () => {

    it("should generate correct coordinates for every transition", () => {

        expect(udSliceMoveTable).toHaveLength(495);

        for (let i = 0; i < 495; i++) {

            const slicePositions = decodeUDSlice(i);

            expect(udSliceMoveTable[i]).toHaveLength(18);

            const ep = new Array(12);

            let nextSliceEdge = 8;
            let nextNormalEdge = 0;

            for (let position = 0; position < 12; position++) {

                if (slicePositions.includes(position)) {
                    ep[position] = nextSliceEdge++;
                } else {
                    ep[position] = nextNormalEdge++;
                }
            }

            const tempCube = {
                cp: [...SOLVED_CORNERS],
                co: Array(8).fill(0),
                ep,
                eo: Array(12).fill(0),
            };

            for (let j = 0; j < moveOrder.length; j++) {

                const move = moveOrder[j];

                const cubeState = applyMoves(tempCube, move);

                const expected = encodeUDSlice(cubeState.ep);

                const actual = udSliceMoveTable[i][j];

                if (actual !== expected) {
                    throw new Error(
                        `UD-Slice mismatch | coordinate: ${i} | move: ${move} | expected: ${expected} | actual: ${actual}`
                    );
                }
            }
        }
    });

});
