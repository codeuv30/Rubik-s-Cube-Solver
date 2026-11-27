
import { describe, it, expect } from "vitest";
import { generateScramble } from "../cube/scramble/generateScramble.js";

describe("generateScramble()", () => {
    it("should generate exactly the requested number of moves", () => {
        const scramble = generateScramble(20);
        const moves = scramble.split(" ");

        expect(moves).toHaveLength(20);
    });

    it("should never generate consecutive moves from the same face", () => {
        const scramble = generateScramble(100);
        const moves = scramble.split(" ");

        for (let i = 1; i < moves.length; i++) {
            expect(moves[i][0]).not.toBe(moves[i - 1][0]);
        }
    });

    it("should generate only valid move notations", () => {
        const validMoves = [
            "U", "U'", "U2",
            "D", "D'", "D2",
            "R", "R'", "R2",
            "L", "L'", "L2",
            "F", "F'", "F2",
            "B", "B'", "B2",
        ];

        const scramble = generateScramble(50);
        const moves = scramble.split(" ");

        moves.forEach((move) => {
            expect(validMoves).toContain(move);
        });
    });

    it("should return an empty string for length 0", () => {
        expect(generateScramble(0)).toBe("");
    });
});
