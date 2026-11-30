import axios from "axios";
import { setError } from "../state/cube.slice";

const BASE_API_URL = import.meta.env.VITE_BACKEND_URL + "/api/v1/cube";

const cubeApiInstance = axios.create({
  baseURL: BASE_API_URL,
});

export const generateScramble = async ({ length, dispatch }) => {
  try {
    if (!length) throw new Error("Length is required");

    const url = `/scramble?scrambleLength=${length}`;
    const response = await cubeApiInstance.get(url);

    return response.data;
  } catch (error) {
    dispatch(
      setError(error.response.data?.message || "An error occured, please try again.")
    );
  }
};

export const solveCube = async ({ cubeState, dispatch }) => {
  try {
    const url = "/solve";

    const response = await cubeApiInstance.post(url, cubeState);
    return response.data;
    
  } catch (error) {
    console.log(error);
    dispatch(
      setError(error.response?.data?.message || "An error occured, please try again.")
    );
  }
};
