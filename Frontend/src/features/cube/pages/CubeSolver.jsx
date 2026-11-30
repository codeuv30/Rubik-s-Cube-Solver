import React, { useEffect, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import Cube from "../components/Cube";
import {
  ArrowUpDown,
  Focus,
  Loader2,
  RotateCcw,
  RotateCw,
} from "lucide-react";
import * as THREE from "three";
import useCube from "../hooks/useCube";
import { useDispatch } from "react-redux";
import { setCubeState } from "../state/cube.slice";
import { applyFaceletMove, backendMoveToFrontend, createSolvedFacelets, faceletsToBackendFaces } from "../utils/faceLetMoves";

const FACE_COLORS = {
  U: "#FFFFFF",
  R: "#E33D35",
  F: "#277453",
  D: "#F1C342",
  L: "#E98432",
  B: "#326B9B",
};

const FaceNet = ({
  face,
  faceIndex,
  refChild,
  activeBrush,
  facelets,
  setFacelets,
  stickerSourceMapRef,
  logicalFaceletsRef,
  setLogicalFacelets,
}) => {
  return (
    <div className="grid grid-cols-3 gap-[2px]">
      {Array.from({ length: 9 }, (_, i) => {
        const stickerIndex = faceIndex * 9 + i;

        const stickerColor = facelets[stickerIndex] ?? face;

        return (
          <div
            ref={(div) => (refChild[i] = div)}
            key={i}
            onClick={() => {
              if (i === 4) return;

              const baseStickerIndex = stickerSourceMapRef.current[stickerIndex];
              setFacelets((prev) =>
                prev.map((value, index) => index === baseStickerIndex ? activeBrush : value),
              );
              logicalFaceletsRef.current = logicalFaceletsRef.current.map(
                (value, index) => index === stickerIndex ? activeBrush : value,
              );
              setLogicalFacelets(logicalFaceletsRef.current);
            }}
            className={`h-[19px] w-[19px] rounded-[3px] border border-black/20 shadow-sm flex items-center justify-center text-[8px] font-bold ${
              i === 4 ? "cursor-not-allowed" : "cursor-pointer"
            }`}
            style={{
              backgroundColor: FACE_COLORS[stickerColor],
            }}
          >
            {i === 4 && <span className="text-black/60">{face}</span>}
          </div>
        );
      })}
    </div>
  );
};

const PanelHeading = ({ title, subtitle, right }) => (
  <div className="flex items-start justify-between border-b border-[#E8E4DC] pb-4">
    <div>
      <h2 className="font-semibold text-[17px] text-[#20242B]">{title}</h2>
      <p className="text-sm text-[#777B80] mt-0.5">{subtitle}</p>
    </div>
    {right}
  </div>
);

const SmallButton = ({ children, active = false, onClick, disabled }) => (
  <button
    onClick={onClick}
    disabled={disabled}
    className={`rounded-lg border px-3 py-2 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
      active
        ? "border-[#376F60] bg-[#E9F2EE] text-[#376F60]"
        : "border-[#E5E0D7] bg-white text-[#30343A] hover:bg-[#F7F6F2]"
    }`}
  >
    {children}
  </button>
);

function CameraAnimator({ targetPosition, controlsRef }) {
  const { camera } = useThree();

  const start = useRef(new THREE.Spherical());
  const end = useRef(new THREE.Spherical());
  const current = useRef(new THREE.Spherical());

  const progress = useRef(1);
  const previousDamping = useRef(true);

  useEffect(() => {
    const target = new THREE.Vector3(...targetPosition);

    if (camera.position.distanceTo(target) < 0.01) return;

    start.current.setFromVector3(camera.position);
    end.current.setFromVector3(target);

    const angle = end.current.theta - start.current.theta;

    if (angle > Math.PI) end.current.theta -= Math.PI * 2;
    if (angle < -Math.PI) end.current.theta += Math.PI * 2;

    progress.current = 0;

    const controls = controlsRef.current;

    if (controls) {
      previousDamping.current = controls.enableDamping;
      controls.enabled = false;
      controls.enableDamping = false;
    }
  }, [camera, targetPosition, controlsRef]);

  useFrame((_, delta) => {
    if (progress.current >= 1) return;

    progress.current = Math.min(1, progress.current + delta / 0.6);

    const t = THREE.MathUtils.smoothstep(progress.current, 0, 1);

    current.current.radius = THREE.MathUtils.lerp(
      start.current.radius,
      end.current.radius,
      t,
    );

    current.current.phi = THREE.MathUtils.lerp(
      start.current.phi,
      end.current.phi,
      t,
    );

    current.current.theta = THREE.MathUtils.lerp(
      start.current.theta,
      end.current.theta,
      t,
    );

    camera.position.setFromSpherical(current.current);
    camera.lookAt(0, 0, 0);

    if (progress.current === 1) {
      camera.position.setFromSpherical(end.current);

      const controls = controlsRef.current;

      if (controls) {
        controls.target.set(0, 0, 0);
        controls.update();
        controls.enableDamping = previousDamping.current;
        controls.enabled = true;
      }
    }
  });

  return null;
}

const CubeSolver = () => {
  const { handleGenerateScramble, handleSolveCube } = useCube();
  const dispatch = useDispatch();

  const [activeBrush, setActiveBrush] = useState("U");
  const [activeView, setActiveView] = useState("ISO");
  const [activeStep, setActiveStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isSolving, setIsSolving] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [cameraPosition, setCameraPosition] = useState([5, 4, 6]);
  // facelets is the base sticker layout consumed by the 3D meshes.
  const [facelets, setFacelets] = useState(Array(54).fill(null));
  // The logical state follows every move immediately, independently of animation timing.
  const [logicalFacelets, setLogicalFacelets] = useState(createSolvedFacelets);
  const logicalFaceletsRef = useRef(createSolvedFacelets());
  // Maps each current logical sticker slot back to the original mesh sticker slot.
  const stickerSourceMapRef = useRef(Array.from({ length: 54 }, (_, index) => index));
  const [scrambleLength, setScrambleLength] = useState(0);
  const [scramble, setScramble] = useState(null);

  // Solution sequence coming back from the solver (played as a timeline)
  const [solutionMoves, setSolutionMoves] = useState([]);

  const cubeRotationAnimationRef = useRef(null);
  const cubeUpDownRotationAnimationRef = useRef(null);
  const cubeRotationResetAnimationRef = useRef(null);
  const orbitControlRef = useRef(null);
  const moveQueueRef = useRef([]);
  const appliedMovesRef = useRef([]);
  const unfoldedNetRef = useRef(
    Array.from({ length: 6 }, () => Array(9).fill(null)),
  );

  // Timeline / playback bookkeeping
  const timelineTimersRef = useRef([]);
  const playIntervalRef = useRef(null);
  const appliedSolutionCountRef = useRef(0);
  const lastVerticalDirectionRef = useRef(1);

  const CAMERA_DISTANCE = Math.hypot(5, 4, 6);

  // Duration of a single layer turn in the 3D scene (scaled by speed)
  const MOVE_DURATION = 0.5 / speed;
  const STEP_INTERVAL = (MOVE_DURATION + 0.15) * 1000;

  const cameraViews = {
    ISO: [5, 4, 6],
    F: [0, 0, CAMERA_DISTANCE],
    R: [CAMERA_DISTANCE, 0, 0],
    U: [0, CAMERA_DISTANCE, 0],
    B: [0, 0, -CAMERA_DISTANCE],
    L: [-CAMERA_DISTANCE, 0, 0],
    D: [0, -CAMERA_DISTANCE, 0],
  };

  const faceConfig = {
    U: { axis: "y", match: 1 },
    D: { axis: "y", match: -1 },

    R: { axis: "x", match: 1 },
    L: { axis: "x", match: -1 },

    F: { axis: "z", match: 1 },
    B: { axis: "z", match: -1 },
  };

  const moveValues = {
    "": 1,
    2: 2,
    "'": 3,
  };

  const moveSuffixes = {
    0: "",
    1: "",
    2: "2",
    3: "'",
  };

  const faces = ["U", "L", "F", "R", "D", "B"];

  const COLOR_COUNTS = logicalFacelets.reduce(
    (counts, color, index) => {
      const defaultFace = faces[Math.floor(index / 9)];

      let effectiveColor = color ?? defaultFace;

      counts[effectiveColor]++;

      return counts;
    },
    {
      U: 0,
      R: 0,
      F: 0,
      D: 0,
      L: 0,
      B: 0,
    },
  );

  const isBalanced = Object.values(COLOR_COUNTS).every((count) => count === 9);

  const UNFOLDED_NET_FACE_POSITIONS = {
    U: "col-start-2 row-start-1",
    L: "col-start-1 row-start-2",
    F: "col-start-2 row-start-2",
    R: "col-start-3 row-start-2",
    B: "col-start-4 row-start-2",
    D: "col-start-2 row-start-3",
  };

  const brushColors = [
    ["U", FACE_COLORS.U],
    ["R", FACE_COLORS.R],
    ["F", FACE_COLORS.F],
    ["D", FACE_COLORS.D],
    ["L", FACE_COLORS.L],
    ["B", FACE_COLORS.B],
  ];

  const speedOptions = [0.5, 1, 2];

  /* ------------------------------------------------------------------ */
  /* Timeline helpers                                                    */
  /* ------------------------------------------------------------------ */

  function clearTimeline() {
    timelineTimersRef.current.forEach((timer) => clearTimeout(timer));
    timelineTimersRef.current = [];

    if (playIntervalRef.current) {
      clearInterval(playIntervalRef.current);
      playIntervalRef.current = null;
    }

    setIsPlaying(false);
  }

  // Stop playback + rewind any partially applied solution moves physically
  function resetSolutionPlayback() {
    clearTimeline();

    while (appliedSolutionCountRef.current > 0) {
      const moveToUndo =
        solutionMoves[appliedSolutionCountRef.current - 1];

      performMove(invertNotation(moveToUndo), 0.2);
      appliedSolutionCountRef.current--;
    }

    setSolutionMoves([]);
    setActiveStep(0);
  }

  function normalizeSolve(solve) {
    if (!solve) return [];
    if (Array.isArray(solve)) return solve.map(backendMoveToFrontend);
    if (typeof solve === "string")
      return solve.trim().split(/\s+/).filter(Boolean).map(backendMoveToFrontend);
    if (Array.isArray(solve.moves)) return solve.moves.map(backendMoveToFrontend);
    if (Array.isArray(solve.solution)) return solve.solution.map(backendMoveToFrontend);
    return [];
  }

  // Physically move the cube so that exactly `target` solution moves are applied
  function stepTo(target, duration = MOVE_DURATION) {
    if (solutionMoves.length === 0) return;

    const clampedTarget = Math.max(0, Math.min(solutionMoves.length, target));

    // Apply missing forward moves
    while (appliedSolutionCountRef.current < clampedTarget) {
      performMove(solutionMoves[appliedSolutionCountRef.current], duration);
      appliedSolutionCountRef.current++;
    }

    // Undo moves that go beyond the target
    while (appliedSolutionCountRef.current > clampedTarget) {
      const moveToUndo =
        solutionMoves[appliedSolutionCountRef.current - 1];

      performMove(invertNotation(moveToUndo), duration);
      appliedSolutionCountRef.current--;
    }

    setActiveStep(clampedTarget);
  }

  // Play the whole solution move-by-move as a timeline
  function playSolution(movesArray) {
    clearTimeline();

    // Rewind any leftover moves from a previous solution
    while (appliedSolutionCountRef.current > 0) {
      const moveToUndo =
        solutionMoves[appliedSolutionCountRef.current - 1];

      performMove(invertNotation(moveToUndo), 0.2);
      appliedSolutionCountRef.current--;
    }

    setSolutionMoves(movesArray);
    setActiveStep(0);
    setIsPlaying(true);

    movesArray.forEach((move, i) => {
      const timer = setTimeout(
        () => {
          performMove(move, MOVE_DURATION);
          appliedSolutionCountRef.current = i + 1;
          setActiveStep(i);

          if (i === movesArray.length - 1) {
            setIsPlaying(false);
          }
        },
        i * STEP_INTERVAL,
      );

      timelineTimersRef.current.push(timer);
    });
  }

  function startPlayback() {
    if (solutionMoves.length === 0 || playIntervalRef.current) return;

    // If we are at the end, restart from the beginning
    if (appliedSolutionCountRef.current >= solutionMoves.length) {
      stepTo(0);
    }

    setIsPlaying(true);

    const applyNext = () => {
      const nextIndex = appliedSolutionCountRef.current;

      if (nextIndex >= solutionMoves.length) {
        stopPlayback();
        return;
      }

      performMove(solutionMoves[nextIndex], MOVE_DURATION);
      appliedSolutionCountRef.current = nextIndex + 1;
      setActiveStep(nextIndex);
    };

    // Fire the first move immediately, then keep a steady rhythm
    applyNext();
    playIntervalRef.current = setInterval(applyNext, STEP_INTERVAL);
  }

  function stopPlayback() {
    if (playIntervalRef.current) {
      clearInterval(playIntervalRef.current);
      playIntervalRef.current = null;
    }

    setIsPlaying(false);
  }

  // Clean up any pending timers on unmount
  useEffect(() => {
    return () => {
      timelineTimersRef.current.forEach((timer) => clearTimeout(timer));
      if (playIntervalRef.current) clearInterval(playIntervalRef.current);
    };
  }, []);

  /* ------------------------------------------------------------------ */
  /* Cube interactions                                                   */
  /* ------------------------------------------------------------------ */

  function rotateCubeToLeft() {
    if (cubeRotationAnimationRef.current) return;

    cubeRotationAnimationRef.current = {
      duration: 0.4,
      elapsed: 0,
      angle: -(Math.PI / 2),
    };
  }

  function rotateCubeToRight() {
    if (cubeRotationAnimationRef.current) return;

    cubeRotationAnimationRef.current = {
      duration: 0.4,
      elapsed: 0,
      angle: Math.PI / 2,
    };
  }

  function rotateCubeUpDown() {
    lastVerticalDirectionRef.current *= -1;

    cubeUpDownRotationAnimationRef.current = {
      duration: 0.4,
      elapsed: 0,
      angle: lastVerticalDirectionRef.current * (Math.PI / 2),
    };
  }

  function resetCubeView() {
    orbitControlRef.current.reset();

    cubeRotationResetAnimationRef.current = {
      duration: 0.4,
      elapsed: 0,
    };
  }

  function changeCameraView(view) {
    setCameraPosition(cameraViews[view]);
    setActiveView(view);
  }

  function performMove(notation, duration) {
    const parsed = /^([UDRLFB])(['2]?)$/.exec(notation);

    if (!parsed) {
      console.error(`Invalid move: ${notation}`);
      return;
    }

    const [, face, modifier] = parsed;

    const { axis, match } = faceConfig[face];

    const moveConfig = {
      axis,
      match,
      turns: modifier === "2" ? 2 : 1,
      direction: modifier === "'" ? "counterclockwise" : "clockwise",
      duration,
    };

    // Update the authoritative facelet model synchronously; animation remains queued as before.
    logicalFaceletsRef.current = applyFaceletMove(logicalFaceletsRef.current, moveConfig);
    stickerSourceMapRef.current = applyFaceletMove(stickerSourceMapRef.current, moveConfig);
    setLogicalFacelets(logicalFaceletsRef.current);

    appliedMovesRef.current.push(notation);
    moveQueueRef.current.push(moveConfig);
  }

  function invertNotation(notation) {
    if (!notation) return notation;

    const face = notation.charAt(0);
    const suffix = notation.slice(1);

    if (suffix === "2") return notation; // 180° turn is its own inverse
    if (suffix === "'") return face;

    return face + "'";
  }

  function simplifyMoves(moves) {
    const simplified = [];

    for (const move of moves) {
      const face = move[0];
      const suffix = move.slice(1);

      const currentValue = moveValues[suffix];

      const lastMove = simplified[simplified.length - 1];

      if (lastMove && lastMove[0] === face) {
        const lastSuffix = lastMove.slice(1);
        const lastValue = moveValues[lastSuffix];

        const newValue = (lastValue + currentValue) % 4;

        simplified.pop();

        if (newValue !== 0) {
          simplified.push(face + moveSuffixes[newValue]);
        }
      } else {
        simplified.push(move);
      }
    }

    return simplified;
  }

  function reverseAndInverseMultipleNotations(notations) {
    let simplified = simplifyMoves(notations);

    let j = simplified.length - 1;
    for (let i = 0; i < Math.floor(simplified.length / 2); i++) {
      [simplified[i], simplified[j]] = [simplified[j], simplified[i]];
      j--;
    }

    for (let i = 0; i < simplified.length; i++) {
      simplified[i] = invertNotation(simplified[i]);
    }

    return simplified;
  }

  function resetCubeState() {
    resetSolutionPlayback();

    const appliedMoves = [...appliedMovesRef.current];
    const reverseInverseNotation = reverseAndInverseMultipleNotations(appliedMoves);

    reverseInverseNotation.forEach((move) => performMove(move, 0.4));

    // The inverse moves were queued and applied to the model; do not replay them on a second reset.
    appliedMovesRef.current = [];

    setFacelets((prev) => prev.map(() => null));
    // The inverse sequence has brought the model to solved; normalize against drift.
    logicalFaceletsRef.current = createSolvedFacelets();
    stickerSourceMapRef.current = Array.from({ length: 54 }, (_, index) => index);
    setLogicalFacelets(logicalFaceletsRef.current);
  }

  function generateFacesObject() {
    // Backend expects F, R, B, L, U, D and uses the opposite U/D + L/R center convention; the adapter handles both.
    return faceletsToBackendFaces(logicalFaceletsRef.current);
  }

  async function solveCube() {
    if (!isBalanced || isSolving) return;

    setIsSolving(true);

    const cubeState = generateFacesObject();
    dispatch(setCubeState(cubeState));

    try {
      const solve = await handleSolveCube({ cubeState });
      const movesArray = normalizeSolve(solve);

      if (movesArray.length === 0) {
        setIsSolving(false);
        return;
      }

      playSolution(movesArray);
    } catch (error) {
      console.error("Failed to solve cube:", error);
    } finally {
      setIsSolving(false);
    }
  }

  async function generateScramble() {
    resetSolutionPlayback();

    const scramble = await handleGenerateScramble({ length: scrambleLength });
    setScramble(scramble);
    const scrambleArray = scramble.split(" ");

    for (let i = 0; i < scrambleArray.length; i++) {
      performMove(scrambleArray[i], 0.4);
    }
  }

  /* ------------------------------------------------------------------ */
  /* Derived UI values                                                   */
  /* ------------------------------------------------------------------ */

  const totalSteps = solutionMoves.length;
  const percentage =
    totalSteps > 0 ? Math.round(((activeStep + 1) / totalSteps) * 100) : 0;

  const currentMove = solutionMoves[activeStep];
  const currentMoveSuffix = currentMove ? currentMove.slice(1) : "";
  const currentMoveDescription =
    currentMoveSuffix === "2"
      ? "180° (half turn)"
      : currentMoveSuffix === "'"
        ? "90° counterclockwise"
        : "90° clockwise";

  const isSolved =
    totalSteps > 0 &&
    activeStep === totalSteps - 1 &&
    appliedSolutionCountRef.current === totalSteps &&
    !isPlaying;

  const viewControlButtons = [
    {
      icon: <RotateCcw size={16} />,
      onClick: rotateCubeToLeft,
      label: "Rotate cube left",
    },
    {
      icon: <ArrowUpDown size={16} />,
      onClick: rotateCubeUpDown,
      label: "Rotate cube up / down",
    },
    {
      icon: <RotateCw size={16} />,
      onClick: rotateCubeToRight,
      label: "Rotate cube right",
    },
    {
      icon: <Focus size={16} />,
      onClick: resetCubeView,
      label: "Reset camera view",
    },
  ];

  return (
    <div className="h-full w-full overflow-y-auto bg-[#F6F5F1] p-4 md:p-6">
      <div className="mx-auto grid w-full max-w-[1500px] grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(270px,0.85fr)_minmax(430px,1.5fr)_minmax(340px,1.2fr)]">
        {/* LEFT: CUBE STATE */}
        <section className="rounded-xl border border-[#E5E1D9] bg-white p-5 shadow-sm">
          <PanelHeading
            title="Cube State"
            subtitle="Paint stickers on the 2D net"
            right={
              <span
                className={`rounded-lg border px-3 py-1.5 text-xs font-medium ${
                  isBalanced
                    ? "border-[#D5E8DE] bg-[#EDF6F0] text-[#34755C]"
                    : "border-[#F0D2D0] bg-[#FCEDEC] text-[#B83E38]"
                }`}
              >
                {isBalanced ? "✓ Valid" : "✕ Invalid"}
              </span>
            }
          />

          {/* Active brush */}
          <div className="mt-4">
            <p className="mb-3 text-sm text-[#62666B]">Active Brush Color</p>

            <div className="grid grid-cols-3 gap-2">
              {brushColors.map(([face, color]) => (
                <button
                  key={face}
                  onClick={() => setActiveBrush(face)}
                  className={`flex items-center justify-center gap-2 rounded-lg border py-2.5 text-sm transition-colors ${
                    activeBrush === face
                      ? "border-[#376F60] bg-[#EAF2EE] ring-2 ring-[#376F60]/20"
                      : "border-[#E7E3DC] hover:bg-gray-50"
                  }`}
                >
                  <span
                    className="h-4 w-4 rounded-[4px] border border-black/20"
                    style={{ backgroundColor: color }}
                  />
                  {face}
                </button>
              ))}
            </div>
          </div>

          {/* Cube net */}
          <div className="mt-5">
            <p className="mb-3 text-sm text-[#62666B]">
              Unfolded Net (Centers Locked)
            </p>

            <div className="rounded-lg border border-[#E7E3DC] bg-[#FBFAF7] p-3">
              <div className="mx-auto grid w-fit grid-cols-4 gap-2">
                {faces.map((face, i) => {
                  return (
                    <div key={face} className={UNFOLDED_NET_FACE_POSITIONS[face]}>
                      <FaceNet
                        face={face}
                        faceIndex={i}
                        activeBrush={activeBrush}
                        refChild={unfoldedNetRef.current[i]}
                        facelets={logicalFacelets}
                        setFacelets={setFacelets}
                        stickerSourceMapRef={stickerSourceMapRef}
                        logicalFaceletsRef={logicalFaceletsRef}
                        setLogicalFacelets={setLogicalFacelets}
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Sticker distribution */}
          <div className="mt-5">
            <p className="mb-3 text-sm text-[#62666B]">
              Sticker Distribution (9 per face)
            </p>

            <div className="grid grid-cols-6 gap-1.5">
              {brushColors.map(([face, color]) => (
                <div
                  key={face}
                  className="flex flex-col items-center gap-1 rounded-md border border-[#E8E4DD] bg-[#FBFAF7] py-2"
                >
                  <span
                    className="h-3.5 w-3.5 rounded-[3px] border border-black/20"
                    style={{ backgroundColor: color }}
                  />
                  <span className="text-[11px] text-[#42464B]">
                    {face}:{COLOR_COUNTS[face]}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Validation message */}
          <div
            className={`mt-4 flex gap-2 rounded-lg border p-3 text-sm ${
              isBalanced
                ? "border-[#D7E9DC] bg-[#EAF4ED] text-[#34755C]"
                : "border-[#F0D2D0] bg-[#FCEDEC] text-[#B83E38]"
            }`}
          >
            <span className="font-bold">{isBalanced ? "✓" : "✕"}</span>

            <p>
              {isBalanced
                ? "All 54 stickers are balanced (9 of each colour). Ready to solve!"
                : "Invalid sticker distribution! Each colour must appear exactly 9 times. Please fix the sticker counts."}
            </p>
          </div>
        </section>

        {/* CENTER: 3D CUBE WORKSPACE */}
        <section className="rounded-xl border border-[#E5E1D9] bg-white p-5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-[19px] font-semibold text-[#20242B]">
                3D Cube Workspace
              </h2>
              <p className="text-sm text-[#777B80]">
                Drag to orbit or select a face angle below
              </p>
            </div>

            <div className="flex items-center gap-1 rounded-lg border border-[#E6E1D9] p-1">
              {["ISO", "F", "R", "U", "B"].map((view) => (
                <button
                  key={view}
                  onClick={() => changeCameraView(view)}
                  className={`rounded-md px-3 py-2 text-xs ${
                    activeView === view
                      ? "bg-[#E9F2EE] font-semibold text-[#376F60]"
                      : "text-[#62666B] hover:bg-gray-50"
                  }`}
                >
                  {view}
                </button>
              ))}
            </div>
          </div>

          {/* Canvas */}
          <div className="relative mt-5 h-[390px] overflow-hidden rounded-xl border border-[#E7E3DC] bg-[#FBFAF7] sm:h-[430px]">
            <Canvas
              shadows
              camera={{ position: cameraPosition, fov: 38 }}
              style={{ width: "100%", height: "100%" }}
            >
              <CameraAnimator
                targetPosition={cameraPosition}
                controlsRef={orbitControlRef}
              />
              <ambientLight intensity={0.7} />
              <directionalLight position={[5, 8, 5]} intensity={2} castShadow />

              <directionalLight position={[-5, 3, -5]} intensity={0.7} />

              <OrbitControls
                enableDamping
                enableZoom={false}
                dampingFactor={0.05}
                minDistance={2}
                maxDistance={10}
                ref={orbitControlRef}
              />

              <Cube
                facelets={facelets}
                faceColors={FACE_COLORS}
                cubeRotationAnimationRef={cubeRotationAnimationRef}
                cubeUpDownRotationAnimationRef={cubeUpDownRotationAnimationRef}
                cubeRotationResetAnimationRef={cubeRotationResetAnimationRef}
                moveQueueRef={moveQueueRef}
              />
            </Canvas>

            {/* View controls */}
            <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-2">
              {viewControlButtons.map(({ icon, onClick, label }) => (
                <button
                  key={label}
                  onClick={onClick}
                  aria-label={label}
                  title={label}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E5E0D7] bg-white text-[#30343A] shadow-sm transition-colors hover:bg-[#F7F6F2]"
                >
                  {icon}
                </button>
              ))}
            </div>
          </div>

          {/* Main actions */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-b border-[#E7E3DC] pb-5">
            <div className="flex items-center gap-2">
              <SmallButton onClick={generateScramble} disabled={isSolving}>
                ⤨ &nbsp; Scramble
              </SmallButton>

              {/* Scramble length input */}
              <div className="flex items-center gap-2 rounded-lg border border-[#E5E0D7] bg-white px-3 py-2">
                <label
                  htmlFor="scramble-length"
                  className="text-sm text-[#62666B]"
                >
                  Length
                </label>
                <input
                  id="scramble-length"
                  type="number"
                  min={1}
                  max={40}
                  value={scrambleLength}
                  onChange={(e) => setScrambleLength(e.target.value)}
                  className="w-14 rounded-md border border-[#E7E3DC] bg-[#FBFAF7] px-2 py-1 text-center font-mono text-sm text-[#30343A] outline-none transition-colors focus:border-[#376F60] focus:bg-white focus:ring-2 focus:ring-[#376F60]/20"
                />
              </div>

              <SmallButton onClick={resetCubeState} disabled={isSolving}>
                Reset
              </SmallButton>
            </div>

            <button
              disabled={!isBalanced || isSolving}
              onClick={solveCube}
              className={`flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors ${
                isBalanced && !isSolving
                  ? "bg-[#34755C] hover:bg-[#2C634E] focus:outline-none focus:ring-2 focus:ring-[#34755C]/30"
                  : "cursor-not-allowed bg-[#C9CBC6]"
              }`}
            >
              {isSolving ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Solving…
                </>
              ) : (
                <>✦ &nbsp; Solve Cube</>
              )}
            </button>
          </div>

          {/* Quick notation */}
          <div className="mt-4">
            <div className="mb-3 flex flex-wrap justify-between gap-2">
              <p className="text-sm text-[#62666B]">Quick Notation Input</p>
              <p className="font-mono text-xs text-[#777B80]">
                {scramble && `Scramble: ${scramble}`}
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {[
                "U",
                "U'",
                "R",
                "R'",
                "F",
                "F'",
                "D",
                "D'",
                "L",
                "L'",
                "B",
                "B'",
              ].map((move) => (
                <button
                  key={move}
                  onClick={() => performMove(move, 0.6)}
                  className="rounded-md border border-[#E5E0D7] bg-[#FBFAF7] px-2.5 py-2 font-mono text-xs transition-colors hover:bg-[#EDF3EF]"
                >
                  {move}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* RIGHT: SOLUTION SEQUENCE */}
        <section className="rounded-xl border border-[#E5E1D9] bg-white p-5 shadow-sm">
          <PanelHeading
            title="Solution Sequence"
            subtitle="Two-Phase Solver · Step-by-step"
            right={
              <span className="rounded-md border border-[#E7E3DC] bg-[#F1EFE9] px-3 py-1.5 font-mono text-xs text-[#555A60]">
                {totalSteps} HTM
              </span>
            }
          />

          {totalSteps === 0 ? (
            <div className="mt-5 flex flex-col items-center gap-3 rounded-lg border border-dashed border-[#E0DCD4] bg-[#FBFAF7] p-8 text-center">
              <span className="text-2xl text-[#B9B4AA]">◷</span>
              <p className="text-sm text-[#777B80]">
                No solution yet. Paint a valid cube state and hit{" "}
                <span className="font-semibold text-[#376F60]">
                  ✦ Solve Cube
                </span>{" "}
                — the solver moves will appear here and play on the 3D cube.
              </p>
            </div>
          ) : (
            <>
              {/* Progress */}
              <div className="mt-5">
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span className="font-medium text-[#30343A]">
                    Step {Math.min(activeStep + 1, totalSteps)} of {totalSteps}
                  </span>
                  <span className="font-mono text-xs text-[#777B80]">
                    {percentage}%
                  </span>
                </div>

                <div className="h-2 overflow-hidden rounded-full bg-[#EEECE6]">
                  <div
                    className="h-full rounded-full bg-[#376F60] transition-all duration-300"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>

              {/* Move sequence */}
              <div className="mt-5">
                <p className="mb-3 text-sm text-[#62666B]">
                  Move Sequence (Click any step to jump)
                </p>

                <div className="flex max-h-[220px] flex-wrap gap-2 overflow-y-auto rounded-lg border border-[#E5E0D7] bg-[#FBFAF7] p-3">
                  {solutionMoves.map((move, index) => (
                    <button
                      key={index}
                      onClick={() => stepTo(index + 1)}
                      className={`min-w-[47px] rounded-lg border px-3 py-3 text-sm font-medium transition-colors ${
                        index === activeStep && appliedSolutionCountRef.current > 0
                          ? "border-[#376F60] bg-[#376F60] text-white ring-2 ring-[#376F60]/20"
                          : index < activeStep
                            ? "border-[#E0EAE3] bg-[#EDF5EF] text-[#4D7D65]"
                            : "border-[#E6E1D9] bg-white text-[#30343A] hover:bg-gray-50"
                      }`}
                    >
                      {index < activeStep && "✓ "}
                      {move}
                    </button>
                  ))}
                </div>
              </div>

              {/* Current move description */}
              {currentMove && (
                <div className="mt-5 rounded-lg border border-[#E9DED0] bg-[#F9F0E6] p-4">
                  <div className="flex items-start gap-3">
                    <span className="text-xl text-[#A66A25]">◷</span>
                    <div>
                      <p className="font-mono text-sm font-semibold text-[#9A5C1D]">
                        Move {activeStep + 1}: {currentMove}
                      </p>

                      <p className="mt-2 text-sm leading-relaxed text-[#8B5B30]">
                        Rotate the {currentMove[0]} face {currentMoveDescription}{" "}
                        to align the layer pieces.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Solved banner */}
              {isSolved && (
                <div className="mt-4 flex items-center gap-2 rounded-lg border border-[#D5E8DE] bg-[#EDF6F0] px-4 py-3 text-sm font-medium text-[#34755C]">
                  <span className="text-base">✓</span>
                  Cube solved! All {totalSteps} moves have been applied.
                </div>
              )}

              {/* Playback controls */}
              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#E7E3DC] pt-4">
                <div className="flex items-center gap-2">
                  <SmallButton
                    onClick={() => stepTo(0)}
                    disabled={activeStep === 0 && appliedSolutionCountRef.current === 0}
                  >
                    |◀
                  </SmallButton>
                  <SmallButton
                    onClick={() => stepTo(activeStep - 1)}
                    disabled={activeStep === 0}
                  >
                    ‹
                  </SmallButton>

                  <button
                    onClick={() =>
                      isPlaying ? stopPlayback() : startPlayback()
                    }
                    className="rounded-lg bg-[#376F60] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#2E5D4F]"
                  >
                    {isPlaying ? "Ⅱ Pause" : "▶ Play"}
                  </button>

                  <SmallButton
                    onClick={() => stepTo(activeStep + 1)}
                    disabled={activeStep >= totalSteps - 1}
                  >
                    ›
                  </SmallButton>
                </div>

                <div className="flex items-center gap-1">
                  {speedOptions.map((option) => (
                    <button
                      key={option}
                      onClick={() => setSpeed(option)}
                      className={`rounded-md px-2.5 py-1.5 font-mono text-xs transition-colors ${
                        speed === option
                          ? "bg-[#E9F2EE] font-semibold text-[#376F60]"
                          : "text-[#62666B] hover:bg-gray-50"
                      }`}
                    >
                      {option}x
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}
        </section>
      </div>
    </div>
  );
};

export default CubeSolver;