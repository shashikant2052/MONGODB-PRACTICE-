import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import { connectDB } from "./config/db.js";
import queryRoutes from "./routes/queryRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());

connectDB();

app.use("/api/query", queryRoutes);

app.listen(process.env.PORT || 5000, () => {
  console.log("Server running on port", process.env.PORT || 5000);
});
