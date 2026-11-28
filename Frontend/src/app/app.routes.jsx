import { createBrowserRouter, Outlet } from "react-router";
import App from "./App";
import CubeSolver from "../features/cube/pages/CubeSolver";
import CubeSolverLayout from "../features/cube/CubeSolverLayout";

const routes = createBrowserRouter([
    {
        path: "",
        element: <App />
    },
    {
        path: "cube",
        element: <CubeSolverLayout />,
        children: [
            {
                path: "solver",
                element: <CubeSolver />
            },
        ]
    }
]);

export default routes;