import React from "react";
import CornerCubie from "./CornerCubie";
import CenterCube from "./CenterCube";
import EdgeCubie from "./EdgeCubie";

const Cube = () => {
  let cubeSize = 3;

  return (
    <mesh>
      {(() => {
        let cubies = [];
        for (let x = -1; x < cubeSize - 1; x++) {
          for (let y = -1; y < cubeSize - 1; y++) {
            for (let z = -1; z < cubeSize - 1; z++) {
              const colors = {
                right: x === 1 ? "orange" : "black",
                left: x === -1 ? "red" : "black",

                top: y === 1 ? "yellow" : "black",
                bottom: y === -1 ? "white" : "black",

                front: z === 1 ? "green" : "black",
                back: z === -1 ? "blue" : "black",

            };

              let cords = [x, y, z];
              let length = cords.filter((cord) => cord !== 0).length;

              if (length === 3) cubies.push(<CornerCubie x={x} y={y} z={z} colors={colors} />);
              if (length === 2) cubies.push(<EdgeCubie x={x} y={y} z={z} colors={colors} />);
              if (length === 1) cubies.push(<CenterCube x={x} y={y} z={z} colors={colors} />);
            }
          }
        }
        return cubies;
      })()}
    </mesh>
  );
};

export default Cube;
