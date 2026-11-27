
import { describe, it, expect } from "vitest";

import { applyMoves } from "../cube/moves/applyMove.js";

const solvedCube = {
  cp: [0, 1, 2, 3, 4, 5, 6, 7],
  co: [0, 0, 0, 0, 0, 0, 0, 0],
  ep: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
  eo: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
};

describe("applyMoves()", () => {
    it("should execute all 18 valid move notations", () => {
        const validMoves = [
            "U", "U'", "U2",
            "D", "D'", "D2",
            "R", "R'", "R2",
            "L", "L'", "L2",
            "F", "F'", "F2",
            "B", "B'", "B2",
        ];

        validMoves.forEach((move) => {
            expect(() =>
                applyMoves(structuredClone(solvedCube), move)
            ).not.toThrow();
        });
    });

    it("should execute a complete move sequence", () => {
        const cube = structuredClone(solvedCube);

        const result = applyMoves(cube, "R U F");

        expect(result).not.toEqual(solvedCube);
    });

    it("should restore the cube after a sequence and its inverse", () => {
        const cube = structuredClone(solvedCube);

        const result = applyMoves(cube, "R U F F' U' R'");

        expect(result).toEqual(solvedCube);
    });

    it("should throw an error for invalid notation", () => {
        const cube = structuredClone(solvedCube);

        expect(() => applyMoves(cube, "X")).toThrow(
            "Invalid move: X"
        );
    });

    it("should stop execution when an invalid move is encountered", () => {
        const cube = structuredClone(solvedCube);

        expect(() => applyMoves(cube, "R X U")).toThrow(
            "Invalid move: X"
        );
    });
});
