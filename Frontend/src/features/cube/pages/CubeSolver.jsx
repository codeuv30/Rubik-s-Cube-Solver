import React from "react";
import { Canvas } from "@react-three/fiber";
import Cube from "../components/Cube";
import { OrbitControls } from '@react-three/drei'

const CubeSolver = () => {
  return (
    <div className="min-h-screen min-w-screen flex place-items-center">
      <Canvas style={{ height: "100vh", width: "100vw" }}>
        <OrbitControls
          enableDamping={true}
          dampingFactor={0.05}
          minDistance={2}
          maxDistance={10}
        />
        <Cube />
      </Canvas>
    </div>
  );
};

export default CubeSolver;
