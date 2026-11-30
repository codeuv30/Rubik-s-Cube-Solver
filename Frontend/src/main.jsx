import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./app/App.jsx";
import { RouterProvider } from "react-router";
import routes from "./app/app.routes.jsx";
import "./app/App.css";
import { Provider } from "react-redux";
import { store } from "../src/app/app.store.js";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider store={store}>
      <RouterProvider router={routes} />
    </Provider>
  </StrictMode>,
);
