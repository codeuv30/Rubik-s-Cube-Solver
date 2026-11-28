import express from "express";
import cubeRouter from "./routes/cube.routes.js";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/v1/cube",  cubeRouter);

export default app;