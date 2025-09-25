import express from "express";
import { createUserAccount,loginUserAccount,getUserByToken } from "../controllers/userController.js";
import { secure } from "../middleware/auth.js";

const userRouter = express.Router();
userRouter.post("/register",createUserAccount);
userRouter.post("/login",loginUserAccount);
userRouter.get("/me",secure,getUserByToken);

export default userRouter;
