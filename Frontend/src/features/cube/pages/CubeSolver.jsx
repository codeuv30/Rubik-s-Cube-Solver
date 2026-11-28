import React from 'react'
import { Canvas } from '@react-three/fiber'
import Cube from '../components/Cube'

const CubeSolver = () => {
  return (
    <div>
        <Canvas>
            <Cube />
        </Canvas>
    </div>
  )
}

export default CubeSolver