import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import Cube from "../components/Cube";
import { ArrowUpDown, Focus, RotateCcw, RotateCw } from "lucide-react";
import * as THREE from "three";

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

              setFacelets((prev) =>
                prev.map((value, index) =>
                  index === stickerIndex ? activeBrush : value,
                ),
              );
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

const SmallButton = ({ children, active = false, onClick }) => (
  <button
    onClick={onClick}
    className={`rounded-lg border px-3 py-2 text-sm font-medium transition-colors ${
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
  const [activeBrush, setActiveBrush] = useState("U");
  const [activeView, setActiveView] = useState("ISO");
  const [activeStep, setActiveStep] = useState(2);
  const [isPlaying, setIsPlaying] = useState(false);
  const [lastRotate, setLastRotate] = useState(null);
  const [cameraPosition, setCameraPosition] = useState([5, 4, 6]);
  const [facelets, setFacelets] = useState(Array(54).fill(null));

  const cubeRotationAnimationRef = useRef(null);
  const cubeUpDownRotationAnimationRef = useRef(null);
  const cubeRotationResetAnimationRef = useRef(null);
  const cubeLayerRotationAnimationRef = useRef(null);
  const orbitControlRef = useRef(null);
  const moveQueueRef = useRef([]);
  const appliedMovesRef = useRef([]);
  const unfoldedNetRef = useRef(
    Array.from({ length: 6 }, () => Array(9).fill(null)),
  );

  const CAMERA_DISTANCE = Math.hypot(5, 4, 6);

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

  const moves = ["L'", "F'", "U", "R2", "B", "D'", "L2", "F", "U'", "R'"];

  const faces = ["U", "L", "F", "R", "D", "B"];

  const COLOR_COUNTS = facelets.reduce(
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
    if (lastRotate == "down") setLastRotate("up");
    else setLastRotate("down");

    cubeUpDownRotationAnimationRef.current = {
      duration: 0.4,
      elapsed: 0,
      angle: lastRotate === "down" ? -(Math.PI / 2) : Math.PI / 2,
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

    appliedMovesRef.current.push(notation);
    moveQueueRef.current.push(moveConfig);
  }

  function invertNotation(notation) {
    if (!notation) return;

    let newNotation = notation.charAt(0);
    if (notation.charAt(1) === "") newNotation += "'";

    return newNotation;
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
    const appliedMoves = appliedMovesRef.current;
    if (!appliedMoves) return;

    let reverseInverseNotation =
      reverseAndInverseMultipleNotations(appliedMoves);

    reverseInverseNotation.map((move) => {
      performMove(move, 0.4);
    });

    setFacelets((prev) => prev.map((face, index) => null));
  }

  function generateFacesObject() {
    const facesKeys = ["face1", "face2", "face3", "face4", "face5", "face6"];
    const facesValue = {
      F: "green",
      R: "orange",
      B: "blue",
      L: "red",
      U: "yellow",
      D: "white",
    };
    const facesObject = new Object();

    for (let i = 0; i < 6; i++) {
      facesObject[facesKeys[i]] = new Array(6);
    }

    facelets.forEach((face, index) => {
      const faceIndex = Math.floor(index / 9);
      let key = facesKeys[faceIndex];
      let effectiveColor =
        facesValue[facelets[index]] ?? Object.values(facesValue)[faceIndex];

      //console.log(faceIndex, key, effectiveColor);

      facesObject[key].push(effectiveColor);
    });
    return facesObject;
  }

  const percentage = Math.round(((activeStep + 1) / moves.length) * 100);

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
                    <div className={UNFOLDED_NET_FACE_POSITIONS[face]}>
                      <FaceNet
                        face={face}
                        faceIndex={i}
                        activeBrush={activeBrush}
                        refChild={unfoldedNetRef.current[i]}
                        facelets={facelets}
                        setFacelets={setFacelets}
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

            {/* Face view controls - visual placeholders */}
            <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-2">
              {[
                <RotateCcw onClick={rotateCubeToLeft} />,
                <ArrowUpDown onClick={rotateCubeUpDown} />,
                <RotateCw onClick={rotateCubeToRight} />,
                <Focus onClick={resetCubeView} />,
              ].map((icon, index) => (
                <button
                  key={index}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E5E0D7] bg-white text-lg shadow-sm hover:bg-gray-50"
                >
                  {icon}
                </button>
              ))}
            </div>
          </div>

          {/* Main actions */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-b border-[#E7E3DC] pb-5">
            <div className="flex gap-2">
              <SmallButton>⤨ &nbsp; Scramble</SmallButton>
              <SmallButton onClick={resetCubeState}>Reset</SmallButton>
            </div>

            <button
              disabled={!isBalanced}
              className={`rounded-lg px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors ${
                isBalanced
                  ? "bg-[#376F60] hover:bg-[#2B5D50] cursor-pointer"
                  : "bg-gray-400 cursor-not-allowed opacity-60"
              }`}
            >
              ✦ &nbsp; Solve Cube
            </button>
          </div>

          {/* Quick notation */}
          <div className="mt-4">
            <div className="mb-3 flex flex-wrap justify-between gap-2">
              <p className="text-sm text-[#62666B]">Quick Notation Input</p>
              <p className="font-mono text-xs text-[#777B80]">
                Scramble: R U F' L2 D B'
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
                  onClick={(e) => performMove(move, 0.6)}
                  className="rounded-md border border-[#E5E0D7] bg-[#FBFAF7] px-2.5 py-2 font-mono text-xs hover:bg-[#EDF3EF]"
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
                {moves.length} HTM
              </span>
            }
          />

          {/* Progress */}
          <div className="mt-5">
            <div className="mb-2 flex items-center justify-between text-sm">
              <span className="font-medium text-[#30343A]">
                Step {activeStep + 1} of {moves.length}
              </span>
              <span className="font-mono text-xs text-[#777B80]">
                {percentage}%
              </span>
            </div>

            <div className="h-2 overflow-hidden rounded-full bg-[#EEECE6]">
              <div
                className="h-full rounded-full bg-[#376F60] transition-all"
                style={{ width: `${percentage}%` }}
              />
            </div>
          </div>

          {/* Move sequence */}
          <div className="mt-5">
            <p className="mb-3 text-sm text-[#62666B]">
              Move Sequence (Click any step to jump)
            </p>

            <div className="flex flex-wrap gap-2 rounded-lg border border-[#E5E0D7] bg-[#FBFAF7] p-3">
              {moves.map((move, index) => (
                <button
                  key={index}
                  onClick={() => setActiveStep(index)}
                  className={`min-w-[47px] rounded-lg border px-3 py-3 text-sm font-medium transition-colors ${
                    index === activeStep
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
          <div className="mt-5 rounded-lg border border-[#E9DED0] bg-[#F9F0E6] p-4">
            <div className="flex items-start gap-3">
              <span className="text-xl text-[#A66A25]">◷</span>
              <div>
                <p className="font-mono text-sm font-semibold text-[#9A5C1D]">
                  Move {activeStep + 1}: {moves[activeStep]}
                </p>

                <p className="mt-2 text-sm leading-relaxed text-[#8B5B30]">
                  Rotate the {moves[activeStep][0]} ({moves[activeStep][0]})
                  face 90° to align the layer pieces.
                </p>
              </div>
            </div>
          </div>

          {/* Playback controls */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#E7E3DC] pt-4">
            <div className="flex items-center gap-2">
              <SmallButton onClick={() => setActiveStep(0)}>|◀</SmallButton>
              <SmallButton
                onClick={() => setActiveStep(Math.max(0, activeStep - 1))}
              >
                ‹
              </SmallButton>

              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="rounded-lg bg-[#376F60] px-4 py-2 text-sm font-semibold text-white"
              >
                {isPlaying ? "Ⅱ Pause" : "▶ Play"}
              </button>

              <SmallButton
                onClick={() =>
                  setActiveStep(Math.min(moves.length - 1, activeStep + 1))
                }
              >
                ›
              </SmallButton>
            </div>

            <SmallButton>1.0x</SmallButton>
          </div>
        </section>
      </div>
    </div>
  );
};

export default CubeSolver;
