
import React, { useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import Cube from "../components/Cube";
import { ArrowUpDown, RotateCcw, RotateCw } from "lucide-react";

const FACE_COLORS = {
  U: "#FFFFFF",
  R: "#E33D35",
  F: "#277453",
  D: "#F1C342",
  L: "#E98432",
  B: "#326B9B",
};

const FaceNet = ({ face, color }) => (
  <div className="grid grid-cols-3 gap-[2px]">
    {Array.from({ length: 9 }, (_, i) => (
      <div
        key={i}
        className="h-[19px] w-[19px] rounded-[3px] border border-black/20 shadow-sm flex items-center justify-center text-[8px] font-bold"
        style={{ backgroundColor: color }}
      >
        {i === 4 && (
          <span className="text-black/60">{face}</span>
        )}
      </div>
    ))}
  </div>
);

const PanelHeading = ({ title, subtitle, right }) => (
  <div className="flex items-start justify-between border-b border-[#E8E4DC] pb-4">
    <div>
      <h2 className="font-semibold text-[17px] text-[#20242B]">
        {title}
      </h2>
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

const CubeSolver = () => {
  const [activeBrush, setActiveBrush] = useState("U");
  const [activeView, setActiveView] = useState("Iso");
  const [activeStep, setActiveStep] = useState(2);
  const [isPlaying, setIsPlaying] = useState(false);

  const moves = ["L'", "F'", "U", "R2", "B", "D'", "L2", "F", "U'", "R'"];

  const brushColors = [
    ["U", FACE_COLORS.U],
    ["R", FACE_COLORS.R],
    ["F", FACE_COLORS.F],
    ["D", FACE_COLORS.D],
    ["L", FACE_COLORS.L],
    ["B", FACE_COLORS.B],
  ];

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
              <span className="rounded-lg border border-[#D5E8DE] bg-[#EDF6F0] px-3 py-1.5 text-xs font-medium text-[#34755C]">
                ✓ Valid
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
                <div className="col-start-2 row-start-1">
                  <FaceNet face="U" color={FACE_COLORS.U} />
                </div>

                <div className="col-start-1 row-start-2">
                  <FaceNet face="L" color={FACE_COLORS.L} />
                </div>

                <div className="col-start-2 row-start-2">
                  <FaceNet face="F" color={FACE_COLORS.F} />
                </div>

                <div className="col-start-3 row-start-2">
                  <FaceNet face="R" color={FACE_COLORS.R} />
                </div>

                <div className="col-start-4 row-start-2">
                  <FaceNet face="B" color={FACE_COLORS.B} />
                </div>

                <div className="col-start-2 row-start-3">
                  <FaceNet face="D" color={FACE_COLORS.D} />
                </div>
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
                    {face}:9
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Validation message */}
          <div className="mt-4 flex gap-2 rounded-lg border border-[#D7E9DC] bg-[#EAF4ED] p-3 text-sm text-[#34755C]">
            <span>✓</span>
            <p>All 54 stickers balanced (9 per face). Ready to solve.</p>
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
              {["Iso", "F", "R", "U", "B"].map((view) => (
                <button
                  key={view}
                  onClick={() => setActiveView(view)}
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
              camera={{ position: [5, 4, 6], fov: 38 }}
              style={{ width: "100%", height: "100%" }}
            >
              <ambientLight intensity={0.7} />

              <directionalLight
                position={[5, 8, 5]}
                intensity={2}
                castShadow
              />

              <directionalLight
                position={[-5, 3, -5]}
                intensity={0.7}
              />

              <OrbitControls
                enableDamping
                enableZoom={false}
                dampingFactor={0.05}
                minDistance={2}
                maxDistance={10}
              />

              <Cube />
            </Canvas>

            {/* Face view controls - visual placeholders */}
            <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-2">
              {[<RotateCcw />, <ArrowUpDown />, <RotateCw />].map((icon, index) => (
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
              <SmallButton>Reset</SmallButton>
            </div>

            <button className="rounded-lg bg-[#376F60] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#2B5D50]">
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
              {["U", "U'", "R", "R'", "F", "F'", "D", "D'", "L", "L'", "B", "B'"].map((move) => (
                <button
                  key={move}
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
                  Rotate the {moves[activeStep][0]} (
                  {moves[activeStep][0]}) face 90° to align the layer pieces.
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
