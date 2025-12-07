import express from "express";
import {
  createUserController,
  loginUserController,
} from "../controllers/auth.controller.js";

const authRouter = express.Router();

authRouter.post("/login", loginUserController);
authRouter.post("/signup", createUserController);

export default authRouter;
