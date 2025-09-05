import { Router } from "express";
import { userController } from "../controllers/userController.js";

const userRouter = Router();

userRouter.post("/register", userController.registerUser);

export default userRouter;
