import { configureStore} from "@reduxjs/toolkit"
import cubeSlice from "../features/cube/state/cube.slice";

export const store = configureStore({
    reducer: {
        cube: cubeSlice
    }
});