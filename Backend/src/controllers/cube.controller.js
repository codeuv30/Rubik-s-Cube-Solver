import { solver } from "../../../Engine/src/solver/solver.js";
import { convertFaceletsToCubeState } from "../utils/cube.utils.js";
import { generateScramble } from "../../../Engine/src/cube/scramble/generateScramble.js";

export const cubeScrambleController = (req, res) => {
  try {
    if (!req.query.scrambleLength) {
      return res.status(400).json({
        success: false,
        message:
          "Missing required field: 'scrambleLength'. Please specify the desired number of moves.",
      });
    }

    const scrambleLength = Number(req.query.scrambleLength);

    if (!Number.isInteger(scrambleLength) || scrambleLength <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid 'scrambleLength'. It must be a positive integer.",
      });
    }

    const scrambleMoves = generateScramble(scrambleLength);

    return res.status(200).json({
      success: true,
      message: "",
      scramble: scrambleMoves,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message:
        "An unexpected error occurred while generating the scramble. Please try again later.",
    });
  }
};

export const cubeSolverController = (req, res) => {
  try {
    if (!req.body.faces) {
      return res.status(400).json({
        success: false,
        message:
          "Missing required field: 'faces'. Please provide all 6 cube faces, with 9 stickers per face.",
      });
    }

    const { faces } = req.body;
    let solveMoves;

    try {
      let cube = convertFaceletsToCubeState(faces);
      console.log(cube);
      solveMoves = solver(cube);
    } catch (error) {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    return res.status(200).json({
      success: true,
      message: "Cube solution generated successfully.",
      solve: solveMoves,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message:
        "An unexpected error occurred while generating the solution. Please try again later. If the issue persists, contact our support team.",
    });
  }
};
