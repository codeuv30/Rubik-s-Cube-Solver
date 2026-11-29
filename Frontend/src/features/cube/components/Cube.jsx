import React, { useEffect, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

import Cubie, { BODY_SIZE } from "./Cubie";

const FACELET_OFFSETS = {
  U: 0,
  L: 9,
  F: 18,
  R: 27,
  D: 36,
  B: 45,
};

const FACELET_INDEX = {
  U: (x, y, z) => (z + 1) * 3 + (x + 1), // -1, 1, 1    -    6

  L: (x, y, z) => (1 - y) * 3 + (z + 1),

  F: (x, y, z) => (1 - y) * 3 + (x + 1),

  R: (x, y, z) => (1 - y) * 3 + (1 - z),

  D: (x, y, z) => (1 - z) * 3 + (x + 1),

  B: (x, y, z) => (1 - y) * 3 + (1 - x),
};

function getStickerColor(facelets, faceColors, face, x, y, z) {
  const index = FACELET_OFFSETS[face] + FACELET_INDEX[face](x, y, z);

  const colorId = facelets[index] ?? face;

  return faceColors[colorId];
}

// Creates and prepares a face rotation
function move({
  axis,
  match,
  turns,
  direction,
  cubiesRef,
  cubeGroupRef,
  animationRef,
  duration,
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
    duration,
  };
}

const Cube = ({
  facelets,
  faceColors,
  rotateCubeToLeft,
  rotateCubeToRight,
  cubeRotationAnimationRef,
  cubeUpDownRotationAnimationRef,
  cubeRotationResetAnimationRef,
  moveQueueRef,
}) => {
  const coordinates = [-1, 0, 1];

  const cubiesRef = useRef([]);
  const cubeGroupRef = useRef(null);

  const animationRef = useRef(null);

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

  useFrame((state, delta) => {
    const animation = cubeRotationAnimationRef.current;
    if (!animation) return;

    if (animation.startAngle === undefined)
      animation.startAngle = cubeGroupRef.current.rotation.y;

    animation.elapsed += delta;

    const progress = Math.min(animation.elapsed / animation.duration, 1);
    const easedProgress = progress * progress * (3 - 2 * progress);

    cubeGroupRef.current.rotation.y =
      animation.startAngle + easedProgress * animation.angle;

    if (progress === 1) {
      cubeRotationAnimationRef.current = null;
    }
  });

  useFrame((state, delta) => {
    const animation = cubeUpDownRotationAnimationRef.current;
    if (!animation) return;

    if (!animation.startAngle)
      animation.startAngle = cubeGroupRef.current.rotation.z;

    animation.elapsed += delta;

    const progress = Math.min(animation.elapsed / animation.duration, 1);
    const easedProgress = progress * progress * (3 - 2 * progress);

    cubeGroupRef.current.rotation.z =
      animation.startAngle + animation.angle * easedProgress;

    if (progress === 1) {
      cubeUpDownRotationAnimationRef.current = null;
    }
  });

  useFrame((state, delta) => {
    const animation = cubeRotationResetAnimationRef.current;
    if (!animation) return;

    if (!animation.startRotation) {
      animation.startRotation = {
        x: cubeGroupRef.current.rotation.x,
        y: cubeGroupRef.current.rotation.y,
        z: cubeGroupRef.current.rotation.z,
      };
    }

    animation.elapsed += delta;

    const progress = Math.min(animation.elapsed / animation.duration, 1);

    const easedProgress = progress * progress * (3 - 2 * progress);

    // Gradually move all rotations towards zero
    cubeGroupRef.current.rotation.set(
      animation.startRotation.x * (1 - easedProgress),
      animation.startRotation.y * (1 - easedProgress),
      animation.startRotation.z * (1 - easedProgress),
    );

    if (progress >= 1) {
      cubeGroupRef.current.rotation.set(0, 0, 0);

      cubeRotationResetAnimationRef.current = null;
    }
  });

  // Generate all 26 visible cubies
  const cubies = [];
  let cubieIndex = 0;

  for (const x of coordinates) {
    for (const y of coordinates) {
      for (const z of coordinates) {
        const colors = {
          right:
            x === 1
              ? getStickerColor(facelets, faceColors, "R", x, y, z)
              : "black",

          left:
            x === -1
              ? getStickerColor(facelets, faceColors, "L", x, y, z)
              : "black",

          top:
            y === 1
              ? getStickerColor(facelets, faceColors, "U", x, y, z)
              : "black",

          bottom:
            y === -1
              ? getStickerColor(facelets, faceColors, "D", x, y, z)
              : "black",

          front:
            z === 1
              ? getStickerColor(facelets, faceColors, "F", x, y, z)
              : "black",

          back:
            z === -1
              ? getStickerColor(facelets, faceColors, "B", x, y, z)
              : "black",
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
