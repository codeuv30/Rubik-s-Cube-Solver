import { createSlice } from "@reduxjs/toolkit";

export const cubeSlice = createSlice({
  name: "cube",
  initialState: {
    error: null,
    cubeState: {
      face1: [
        "green",
        "green",
        "green",
        "green",
        "green",
        "green",
        "green",
        "green",
        "green",
      ],
      face2: [
        "orange",
        "orange",
        "orange",
        "orange",
        "orange",
        "orange",
        "orange",
        "orange",
        "orange",
      ],
      face3: [
        "blue",
        "blue",
        "blue",
        "blue",
        "blue",
        "blue",
        "blue",
        "blue",
        "blue",
      ],
      face4: ["red", "red", "red", "red", "red", "red", "red", "red", "red"],
      face5: [
        "yellow",
        "yellow",
        "yellow",
        "yellow",
        "yellow",
        "yellow",
        "yellow",
        "yellow",
        "yellow",
      ],
      face6: [
        "white",
        "white",
        "white",
        "white",
        "white",
        "white",
        "white",
        "white",
        "white",
      ],
    },
  },
  reducers: {
    setError: (state, action) => {
      state.error = action.payload;
    },
    setCubeState: (state, action) => {
      state.cubeState = action.payload;
    },
  },
});

export const { setError, setCubeState } = cubeSlice.actions;
export default cubeSlice.reducer;
