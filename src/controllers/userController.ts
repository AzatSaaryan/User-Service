import { Request, Response, RequestHandler } from "express";
import { RegisterSchemaZod, LoginSchemaZod } from "../models/UserModel.js";
import { userService } from "../services/userService.js";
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
}

export const userController = new UserController();
