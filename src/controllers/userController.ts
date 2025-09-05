import { Request, Response, RequestHandler } from "express";
import { UserSchemaZod } from "../models/UserModel.js";
import { userService } from "../services/userService.js";

class UserController {
  public registerUser: RequestHandler = async (req: Request, res: Response) => {
    try {
      const userData = req.body;
      const parsedData = UserSchemaZod.parse(userData);

      const newUser = await userService.createUserService(parsedData);
      res.status(201).json(newUser);
    } catch (error) {
      res.status(400).json({ error: (error as Error).message });
    }
  };
}

export const userController = new UserController();
