import express from "express";
import cubeRouter from "./routes/cube.routes.js";

const app = express();

app.use("/api/v1/cube",  cubeRouter);

export default app;