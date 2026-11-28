import { createBrowserRouter, Outlet } from "react-router";
import App from "./App";
import CubeSolver from "../features/cube/pages/CubeSolver";

const routes = createBrowserRouter([
    {
        path: "",
        element: <App />
    },
    {
        path: "cube",
        element: <
        children: [
            {
                path: "solver",
                element: <CubeSolver />
            },
        ]
    }
]);

export default routes;