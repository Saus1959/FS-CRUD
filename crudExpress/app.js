import "dotenv/config";
import express from "express";
import mongoose from "mongoose";
import productRouter from "./routes/productRoutes.js";
import userRouter from "./routes/userRoutes.js";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import authRouter from "./routes/authRoutes.js";
import { authMiddleware } from "./middleware/auth.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const app = express();
const port = process.env.PORT;
const db_uri = process.env.MONGODB_URI;

app.use(cors());
app.use(express.json());

app.use("/uploads", express.static(path.join(__dirname, "public", "uploads")));
app.use("/api/products", authMiddleware, productRouter);
app.use("/api/users", authMiddleware, userRouter);

app.use("/api/auth", authRouter);

mongoose
  .connect(db_uri)
  .then((res) => {
    console.log("Connected to mongodb succesfully!");
    app.listen(port, () => {
      console.log("Server is running....");
    });
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err.message);
  });
