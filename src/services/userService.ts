import bcrypt from "bcryptjs";
import { userRepository } from "../repositories/userRepository.js";
import { IUser, RegisterUserDto, LoginUserDto } from "../types/userTypes.js";
import jwt from "jsonwebtoken";

class UserService {
  async registerUserService(registerData: RegisterUserDto): Promise<IUser> {
    try {
      const salt = await bcrypt.genSalt(10);
      const passwordHash = await bcrypt.hash(registerData.password, salt);

      const userToCreate: IUser = {
        firstName: registerData.firstName,
        lastName: registerData.lastName,
        middleName: registerData.middleName,
        dateOfBirth: new Date(registerData.dateOfBirth),
        email: registerData.email,
        passwordHash,
        role: "user",
        status: "active",
      };

      const newUser = await userRepository.createUser(userToCreate);

      if (!newUser) throw new Error("User creation failed");
      return newUser;
    } catch (error) {
      throw new Error(`Error in user service: ${error}`);
    }
  }

  async loginUserService(
    loginData: LoginUserDto
  ): Promise<{ user: IUser; token: string }> {
    try {
      const user = await userRepository.getUserByEmail(loginData.email);

      if (!user) throw new Error("User not found");

      const isPasswordValid = await bcrypt.compare(
        loginData.password,
        user.passwordHash
      );
      if (!isPasswordValid) throw new Error("Invalid password");

      const token = jwt.sign(
        { id: user._id, role: user.role },
        process.env.JWT_SECRET as string,
        { expiresIn: "1h" }
      );

      if (!token) throw new Error("Token generation failed");

      return { user, token };
    } catch (error) {
      throw new Error(`Error in user service: ${error}`);
    }
  }

  async blockUserService(
    currentUser: { id: string; role: string },
    userIdToBlock: string
  ): Promise<IUser | null> {
    if (currentUser.role !== "admin" && currentUser.id !== userIdToBlock)
      throw new Error("Forbidden");

    try {
      const updatedUser = await userRepository.blockUserById(userIdToBlock);
      if (!updatedUser) throw new Error("User not found");

      return updatedUser;
    } catch (error) {
      throw new Error(`Error in user service: ${error}`);
    }
  }

  async unblockUserService(
    currentUser: { id: string; role: string },
    userIdToUnblock: string
  ): Promise<IUser | null> {
    if (currentUser.role !== "admin" && currentUser.id !== userIdToUnblock)
      throw new Error("Forbidden");

    try {
      const updatedUser = await userRepository.unblockUserById(userIdToUnblock);
      if (!updatedUser) throw new Error("User not found");

      return updatedUser;
    } catch (error) {
      throw new Error(`Error in user service: ${error}`);
    }
  }
}

export const userService = new UserService();
