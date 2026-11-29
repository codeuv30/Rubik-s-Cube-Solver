import { RoundedBox } from "@react-three/drei";
import React from "react";

export const BODY_SIZE = 0.96;
const STICKER_SIZE = 0.78; // Previously 0.78
const STICKER_THICKNESS = 0.04;
const STICKER_OFFSET = BODY_SIZE / 2 + STICKER_THICKNESS / 2;

const Sticker = ({ position, color, size }) => {
  if (color === "black") return null;

  return (
    <RoundedBox position={position} args={size} radius={0.012} smoothness={4}>
      <meshStandardMaterial color={color} roughness={0.3} metalness={0} />
    </RoundedBox>
  );
};

const Cubie = ({ x, y, z, colors, onRef }) => {
  return (
    <>
      <group position={[x * BODY_SIZE, y * BODY_SIZE, z * BODY_SIZE]} ref={onRef}>
        <RoundedBox
          args={[BODY_SIZE, BODY_SIZE, BODY_SIZE]}
          radius={0.06}
          smoothness={4}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial
            color="#2B2C29"
            roughness={0.35}
            metalness={0.05}
          />
        </RoundedBox>

        {/* RIGHT */}
        <Sticker
          position={[STICKER_OFFSET, 0, 0]}
          color={colors.right}
          size={[STICKER_THICKNESS, STICKER_SIZE, STICKER_SIZE]}
        />

        {/* LEFT */}
        <Sticker
          position={[-STICKER_OFFSET, 0, 0]}
          color={colors.left}
          size={[STICKER_THICKNESS, STICKER_SIZE, STICKER_SIZE]}
        />

        {/* TOP */}
        <Sticker
          position={[0, STICKER_OFFSET, 0]}
          color={colors.top}
          size={[STICKER_SIZE, STICKER_THICKNESS, STICKER_SIZE]}
        />

        {/* BOTTOM */}
        <Sticker
          position={[0, -STICKER_OFFSET, 0]}
          color={colors.bottom}
          size={[STICKER_SIZE, STICKER_THICKNESS, STICKER_SIZE]}
        />

        {/* FRONT */}
        <Sticker
          position={[0, 0, STICKER_OFFSET]}
          color={colors.front}
          size={[STICKER_SIZE, STICKER_SIZE, STICKER_THICKNESS]}
        />

        {/* BACK */}
        <Sticker
          position={[0, 0, -STICKER_OFFSET]}
          color={colors.back}
          size={[STICKER_SIZE, STICKER_SIZE, STICKER_THICKNESS]}
        />
      </group>
    </>
  );
};

export default Cubie;
