import mongoose from "mongoose";
import { CONFIG } from "./config.js";

export async function connectToDB() {
  try {
    const connection = await mongoose.connect(CONFIG.MONGO_URI);
    console.log("Connected to DB");
  } catch (error) {
    console.log("An error occured while connecting to MongoDB");
  }
}
