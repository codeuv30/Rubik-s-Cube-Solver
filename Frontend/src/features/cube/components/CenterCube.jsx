import { useFrame } from "@react-three/fiber";
import React, { useRef } from "react";

const CenterCube = ({ colors, x, y, z }) => {
  const meshRef = useRef();

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.position.set(x, y, z);
    }
  });

  return (
    <>
      <group>
        <mesh ref={meshRef}>
          <boxGeometry args={[1, 1, 1]} />
          <meshBasicMaterial color={"black"} />
          <meshBasicMaterial attach={"material-0"} color={colors.right} />
          <meshBasicMaterial attach={"material-1"} color={colors.left} />
          <meshBasicMaterial attach={"material-2"} color={colors.top} />
          <meshBasicMaterial attach={"material-3"} color={colors.bottom} />
          <meshBasicMaterial attach={"material-4"} color={colors.front} />
          <meshBasicMaterial attach={"material-5"} color={colors.back} />
        </mesh>
      </group>
    </>
  );
};

export default CenterCube;
