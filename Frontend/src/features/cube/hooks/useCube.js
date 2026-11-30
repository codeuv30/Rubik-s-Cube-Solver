import React from 'react'
import { useDispatch, useSelector } from "react-redux"
import { generateScramble, solveCube } from '../services/cube.api';

const useCube = () => {
    const dispatch = useDispatch();

    const handleGenerateScramble = async ({ length }) => {
        const response = await generateScramble({ length, dispatch });
        return response.scramble;
    }

    const handleSolveCube = async ({ cubeState }) => {
        const response = await solveCube({ cubeState, dispatch });

        return response.solve;
    }
    
    return { handleGenerateScramble, handleSolveCube };
}

export default useCube