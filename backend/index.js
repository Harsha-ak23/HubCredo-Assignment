import express from "express";
import morgan from "morgan";
import dotenv from "dotenv";
import authRouter from "./routes/auth.router.js";
import userRouter from "./routes/user.router.js";
import connectDB from "./config/db.js";
import cors from "cors";

dotenv.config();

const app = express();

const PORT = process.env.PORT || 8000;

app.use(express.json());
app.use(morgan("dev"));
app.use(cors({ origin: "*", credentials: true }));

app.use("/api/v1/auth", authRouter);
app.use("/api/v1/user", userRouter);
app.get("/", (req, res) => {
  res.status(200).json({ message: "Testing Successful", success: true });
});

connectDB()
  .then(() =>
    app.listen(PORT, () => {
      console.log(`Server is running at port ${PORT}`);
    })
  )
  .catch((err) => {
    console.error("Database connection failed!", err);
  });
