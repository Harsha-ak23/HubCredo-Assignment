import express from "express";
import userAuthMiddleware from "../middleware/authMiddleware.js";
import {
  getUserController,
  updateUserController,
} from "../controllers/user.controller.js";

const userRouter = express.Router();

userRouter.get("/get", userAuthMiddleware, getUserController);
userRouter.put("/update", userAuthMiddleware, updateUserController);

export default userRouter;
