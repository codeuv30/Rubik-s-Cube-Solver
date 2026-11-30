import express from "express";
import cubeRouter from "./routes/cube.routes.js";
import cors from "cors";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

app.use("/api/v1/cube",  cubeRouter);

export default app;