import bcrypt from "bcryptjs";
import { userRepository } from "../repositories/userRepository.js";
import { IUser, CreateUserDto } from "../types/userTypes.js";

class UserService {
  async createUserService(userData: CreateUserDto): Promise<IUser> {
    try {
      const salt = await bcrypt.genSalt(10);
      const passwordHash = await bcrypt.hash(userData.password, salt);

      const userToCreate: IUser = {
        firstName: userData.firstName,
        lastName: userData.lastName,
        middleName: userData.middleName,
        dateOfBirth: new Date(userData.dateOfBirth),
        email: userData.email,
        passwordHash,
        role: "user",
        status: "active",
      };

      return await userRepository.createUser(userToCreate);
    } catch (error) {
      throw new Error(`Error in user service: ${error}`);
    }
  }
}

export const userService = new UserService();
