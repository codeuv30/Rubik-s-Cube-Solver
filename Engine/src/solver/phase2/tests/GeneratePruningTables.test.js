import { describe, it, expect, beforeAll } from "vitest";

import {
    decodeCpSpCoordinate,
    decodeEpSpCoordinate,
    generateCpSpPruningTable,
    generateEpSpPruningTable,
} from "../pruningTables/generatePruningTables.js";

import {
    cpMoveTable,
    epMoveTable,
    spMoveTable,
} from "../../phase1/moveTables/moveTables.js";

import { phase2MoveOrder } from "../../phase1/moveTables/moveOrder.js";

import {
    encodeCornerPermutation,
} from "../../phase1/coordinates/cornerPermutation.js";

import {
    encodeEdgePermutation,
} from "../../phase1/coordinates/edgePermutation.js";

import {
    encodeSlicePermutation,
} from "../../phase1/coordinates/slicePermutation.js";


const TOTAL_POSSIBLE = 40320 * 24;

const solvedCP = encodeCornerPermutation([
    0, 1, 2, 3, 4, 5, 6, 7
]);

const solvedEP = encodeEdgePermutation([
    0, 1, 2, 3, 4, 5, 6, 7
]);

const solvedSP = encodeSlicePermutation([
    8, 9, 10, 11
]);

const solvedCpSpCoordinate = solvedCP * 24 + solvedSP;
const solvedEpSpCoordinate = solvedEP * 24 + solvedSP;

let cpSpPruningTable;
let epSpPruningTable;


beforeAll(() => {
    cpSpPruningTable = generateCpSpPruningTable(
        TOTAL_POSSIBLE,
        solvedCpSpCoordinate
    );

    epSpPruningTable = generateEpSpPruningTable(
        TOTAL_POSSIBLE,
        solvedEpSpCoordinate
    );
}, 600000);


describe("Phase 2 Combined Coordinate Decoding", () => {

    it("should decode CP + SP coordinate correctly", () => {
        let encoded = 120 * 24 + 7;

        expect(decodeCpSpCoordinate(encoded)).toEqual({
            cp: 120,
            sp: 7,
        });
    });

    it("should decode UD-EP + SP coordinate correctly", () => {
        let encoded = 250 * 24 + 8;

        expect(decodeEpSpCoordinate(encoded)).toEqual({
            ep: 250,
            sp: 8,
        });
    });
});


describe("Phase 2 Move Tables", () => {

    it("should contain exactly 10 Phase 2 moves", () => {
        expect(phase2MoveOrder).toHaveLength(10);
    });

    it("should have correct dimensions", () => {
        expect(cpMoveTable).toHaveLength(40320);
        expect(epMoveTable).toHaveLength(40320);
        expect(spMoveTable).toHaveLength(24);

        expect(cpMoveTable[solvedCP]).toHaveLength(10);
        expect(epMoveTable[solvedEP]).toHaveLength(10);
        expect(spMoveTable[solvedSP]).toHaveLength(10);
    });
});


describe("CP + SP Pruning Table", () => {

    it("should have the expected number of coordinates", () => {
        expect(cpSpPruningTable).toHaveLength(TOTAL_POSSIBLE);
    });

    it("should assign distance 0 to solved coordinate", () => {
        expect(cpSpPruningTable[solvedCpSpCoordinate]).toBe(0);
    });

    it("should assign distance 1 to direct neighbours of solved coordinate", () => {
        for (let i = 0; i < 10; i++) {
            let nextCP = cpMoveTable[solvedCP][i];
            let nextSP = spMoveTable[solvedSP][i];

            let nextCoordinate = nextCP * 24 + nextSP;

            expect(cpSpPruningTable[nextCoordinate]).toBe(1);
        }
    });

    it("should assign a valid distance to every coordinate", () => {
        expect(cpSpPruningTable.every(distance => distance >= 0)).toBe(true);
    });
});


describe("UD-EP + SP Pruning Table", () => {

    it("should have the expected number of coordinates", () => {
        expect(epSpPruningTable).toHaveLength(TOTAL_POSSIBLE);
    });

    it("should assign distance 0 to solved coordinate", () => {
        expect(epSpPruningTable[solvedEpSpCoordinate]).toBe(0);
    });

    it("should assign distance 1 to direct neighbours of solved coordinate", () => {
        for (let i = 0; i < 10; i++) {
            let nextEP = epMoveTable[solvedEP][i];
            let nextSP = spMoveTable[solvedSP][i];

            let nextCoordinate = nextEP * 24 + nextSP;

            expect(epSpPruningTable[nextCoordinate]).toBe(1);
        }
    });

    it("should assign a valid distance to every coordinate", () => {
        expect(epSpPruningTable.every(distance => distance >= 0)).toBe(true);
    });
});