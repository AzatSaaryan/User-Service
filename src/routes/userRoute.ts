import { Router } from "express";
import { userController } from "../controllers/userController.js";
import { authMiddleware } from "../middlewares/authMiddleware.js";
import { isAdminMiddleware } from "../middlewares/isAdminMiddleware.js";

const userRouter = Router();

userRouter.post("/register", userController.registerUser);

userRouter.post("/login", userController.loginUser);

userRouter.get("/me", authMiddleware, userController.getCurrentUser);

userRouter.get(
  "/:id",
  authMiddleware,
  isAdminMiddleware,
  userController.getUserById
);

userRouter.get(
  "/",
  authMiddleware,
  isAdminMiddleware,
  userController.getAllUsers
);

userRouter.patch("/:id/block", authMiddleware, userController.blockUser);

userRouter.patch("/:id/unblock", authMiddleware, userController.unblockUser);

export default userRouter;
