import { Request, Response, RequestHandler } from "express";
import { RegisterSchemaZod, LoginSchemaZod } from "../models/UserModel.js";
import { userService } from "../services/userService.js";
import { userRepository } from "../repositories/userRepository.js";
import { hoursToMilliseconds } from "date-fns";

class UserController {
  public registerUser: RequestHandler = async (req: Request, res: Response) => {
    const userData = req.body;

    try {
      const parsedData = RegisterSchemaZod.parse(userData);
      const newUser = await userService.registerUserService(parsedData);
      res.status(201).json(newUser);
    } catch (error) {
      res.status(400).json({ error: (error as Error).message });
    }
  };

  public loginUser: RequestHandler = async (req: Request, res: Response) => {
    const userData = req.body;

    try {
      const parsedData = LoginSchemaZod.parse(userData);

      const { user, token } = await userService.loginUserService(parsedData);

      res.cookie("token", token, {
        httpOnly: true,
        secure: true,
        sameSite: "strict",
        maxAge: hoursToMilliseconds(1),
      });
      res.status(200).json({
        user: {
          id: user._id,
          email: user.email,
          firstName: user.firstName,
          lastName: user.lastName,
        },
        message: "Login successful",
      });
    } catch (error) {
      res.status(400).json({ error: (error as Error).message });
    }
  };

  public getUserById: RequestHandler = async (req: Request, res: Response) => {
    const requestedUserId = req.params.id;
    if (!requestedUserId)
      return res.status(400).json({ error: "User ID is required" });

    try {
      const user = await userRepository.getUserById(requestedUserId);

      if (!user) return res.status(404).json({ error: "User not found" });

      res.status(200).json(user);
    } catch (error) {
      res.status(500).json({ error: (error as Error).message });
    }
  };

  public getAllUsers: RequestHandler = async (req: Request, res: Response) => {
    try {
      const users = await userRepository.getAllUsers();

      if (users.length === 0)
        return res.status(200).json({ message: "No users found", users: [] });

      res.status(200).json(users);
    } catch (error) {
      res.status(500).json({ error: (error as Error).message });
    }
  };

  public blockUser: RequestHandler = async (req: Request, res: Response) => {
    const userIdToBlock = req.params.id;
    if (!userIdToBlock)
      return res.status(400).json({ error: "User ID is required" });

    try {
      const currentUser = req.user as { id: string; role: string };
      const blockedUser = await userService.blockUserService(
        currentUser,
        userIdToBlock
      );
      res
        .status(200)
        .json({ blockedUser, message: "User blocked successfully" });
    } catch (error) {
      res.status(500).json({ error: (error as Error).message });
    }
  };

  public unblockUser: RequestHandler = async (req: Request, res: Response) => {
    const userIdToUnblock = req.params.id;
    if (!userIdToUnblock)
      return res.status(400).json({ error: "User ID is required" });

    try {
      const currentUser = req.user as { id: string; role: string };

      const unblockedUser = await userService.unblockUserService(
        currentUser,
        userIdToUnblock
      );
      res
        .status(200)
        .json({ unblockedUser, message: "User unblocked successfully" });
    } catch (error) {
      res.status(500).json({ error: (error as Error).message });
    }
  };

  public getCurrentUser: RequestHandler = async (
    req: Request,
    res: Response
  ) => {
    try {
      const currentUser = req.user as { id: string; role: string };

      const user = await userRepository.getUserById(currentUser.id);

      if (!user) return res.status(404).json({ error: "User not found" });
      res.status(200).json(user);
    } catch (error) {
      res.status(500).json({ error: (error as Error).message });
    }
  };
}

export const userController = new UserController();
