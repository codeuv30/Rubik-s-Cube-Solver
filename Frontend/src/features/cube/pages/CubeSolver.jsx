import React from "react";
import { Canvas } from "@react-three/fiber";
import Cube from "../components/Cube";
import { OrbitControls } from "@react-three/drei";

const CubeSolver = () => {
  return (
    <div className="min-h-screen min-w-screen flex place-items-center">
      
    </div>
  );
};

export default CubeSolver;

`{/* <Canvas shadows style={{ width: "100vw", height: "100vh" }}>
        {/* Base lighting */}
        <ambientLight intensity={0.7} />

        {/* Main light */}
        <directionalLight position={[5, 8, 5]} intensity={2} castShadow />

        {/* Fill light */}
        <directionalLight position={[-5, 3, -5]} intensity={0.7} />

        <OrbitControls
          enableDamping
          dampingFactor={0.05}
          minDistance={2}
          maxDistance={10}
        />

        <Cube />
      </Canvas> */}`