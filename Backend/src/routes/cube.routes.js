import { Router } from "express";
import { cubeScrambleController, cubeSolverController } from "../controllers/cube.controller.js";

const cubeRouter = Router();

/**
 * @route       GET /api/v1/cube/scramble
 * @description Generates a random Rubik's Cube scramble sequence
 *              based on the requested scramble length.
 *
 * @queryParam {number} scrambleLength - Desired number of moves in the generated scramble.
 *
 * @returns {200} Scramble generated successfully.
 * @returns {400} Missing or invalid scramble length.
 * @returns {500} Internal server error.
 */
cubeRouter.get("/scramble", cubeScrambleController);

/**
 * @route       POST /api/v1/cube/solve
 * @description Validates a Rubik's Cube configuration and generates
 *              a solution using the two-phase solving algorithm.
 *
 * @requestBody {Object} body
 * @requestBody {string[][]} body.faces - Array containing 6 cube faces,
 *                                         each with exactly 9 sticker colors.
 *
 * @returns {200} Cube solution generated successfully.
 * @returns {400} Missing or invalid cube configuration.
 * @returns {500} Internal server error.
 */
cubeRouter.post("/solve", cubeSolverController);

export default cubeRouter;