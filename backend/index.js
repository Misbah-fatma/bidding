import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import contractRoutes from "./routes/contract.routes.js";
import authRoutes from "./routes/auth.routes.js";

dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/contracts", contractRoutes);
app.use("/api/auth", authRoutes);

const PORT = process.env.PORT || 5090;

app.listen(PORT, () =>
  console.log(`Server running on http://localhost:${PORT}`)
);
