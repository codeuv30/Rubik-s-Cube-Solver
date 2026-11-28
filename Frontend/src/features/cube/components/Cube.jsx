import React, { useEffect, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

import Cubie, { BODY_SIZE } from "./Cubie";

// Creates and prepares a face rotation
function move({
  axis,
  match,
  turns,
  direction,
  cubiesRef,
  cubeGroupRef,
  animationRef,
}) {
  // Select the 9 cubies belonging to the requested layer
  const selectedCubies = cubiesRef.current.filter((cubie) => {
    return Math.round(cubie.position[axis] / BODY_SIZE) === match;
  });

  if (selectedCubies.length !== 9) {
    console.error(`Expected 9 cubies, but found ${selectedCubies.length}`);
    return;
  }

  // Create a temporary pivot at the cube's center
  const pivot = new THREE.Group();

  cubeGroupRef.current.add(pivot);

  // Attach selected cubies to the pivot
  selectedCubies.forEach((cubie) => {
    pivot.attach(cubie);
  });

  // Calculate the target rotation
  const directionMultiplier = direction === "clockwise" ? -1 : 1;

  const targetAngle = directionMultiplier * match * (Math.PI / 2) * turns;

  // Store animation information
  animationRef.current = {
    pivot,
    selectedCubies,
    axis,
    targetAngle,
    elapsed: 0,
    duration: 0.4,
  };
}

const Cube = () => {
  const coordinates = [-1, 0, 1];

  const cubiesRef = useRef([]);
  const cubeGroupRef = useRef(null);

  const animationRef = useRef(null);
  const moveQueueRef = useRef([]);

  // Keyboard controls
  useEffect(() => {
    const moves = {
      R: { axis: "x", match: 1 },
      L: { axis: "x", match: -1 },

      U: { axis: "y", match: 1 },
      D: { axis: "y", match: -1 },

      F: { axis: "z", match: 1 },
      B: { axis: "z", match: -1 },
    };

    const handleKeyUp = (e) => {
      const key = e.key.toUpperCase();

      if (!moves[key]) return;

      e.preventDefault();

      moveQueueRef.current.push({
        ...moves[key],
        direction: e.shiftKey ? "anti-clockwise" : "clockwise",
        turns: 1,
      });
    };

    window.addEventListener("keyup", handleKeyUp);

    return () => {
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, []);

  // Process move queue and animate the current move
  useFrame((state, delta) => {
    let animation = animationRef.current;

    // Start the next move if no animation is running
    if (!animation) {
      const nextMove = moveQueueRef.current.shift();

      if (nextMove) {
        move({
          ...nextMove,
          cubiesRef,
          cubeGroupRef,
          animationRef,
        });
      }

      return;
    }

    // Update elapsed animation time
    animation.elapsed += Math.min(delta, 0.05);

    const progress = Math.min(animation.elapsed / animation.duration, 1);

    // Smoothstep easing
    const easedProgress = progress * progress * (3 - 2 * progress);

    // Rotate the pivot
    animation.pivot.rotation[animation.axis] =
      animation.targetAngle * easedProgress;

    // Complete the rotation
    if (progress >= 1) {
      animation.selectedCubies.forEach((cubie) => {
        // Return cubie to the main cube group
        cubeGroupRef.current.attach(cubie);

        // Correct floating-point position errors
        cubie.position.set(
          Math.round(cubie.position.x / BODY_SIZE) * BODY_SIZE,
          Math.round(cubie.position.y / BODY_SIZE) * BODY_SIZE,
          Math.round(cubie.position.z / BODY_SIZE) * BODY_SIZE,
        );

        // Snap rotation to 90-degree increments
        const quarterTurn = Math.PI / 2;

        cubie.rotation.set(
          Math.round(cubie.rotation.x / quarterTurn) * quarterTurn,
          Math.round(cubie.rotation.y / quarterTurn) * quarterTurn,
          Math.round(cubie.rotation.z / quarterTurn) * quarterTurn,
        );
      });

      // Remove the temporary pivot
      cubeGroupRef.current.remove(animation.pivot);

      // Mark the animation as complete
      animationRef.current = null;
    }
  });

  // Generate all 26 visible cubies
  const cubies = [];
  let cubieIndex = 0;

  for (const x of coordinates) {
    for (const y of coordinates) {
      for (const z of coordinates) {
        const colors = {
          right: x === 1 ? "#FF8500" : "black",
          left: x === -1 ? "#FF3045" : "black",

          top: y === 1 ? "#FFD900" : "black",
          bottom: y === -1 ? "#FFFFFF" : "black",

          front: z === 1 ? "#00D66B" : "black",
          back: z === -1 ? "#1677FF" : "black",
        };

        const index = cubieIndex++;

        // Skip the invisible core
        if (x === 0 && y === 0 && z === 0) {
          cubieIndex--;
          continue;
        }

        cubies.push(
          <Cubie
            key={`${x}-${y}-${z}`}
            x={x}
            y={y}
            z={z}
            colors={colors}
            onRef={(cubie) => {
              cubiesRef.current[index] = cubie;
            }}
          />,
        );
      }
    }
  }

  return <group ref={cubeGroupRef}>{cubies}</group>;
};

export default Cube;
