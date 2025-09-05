import { User } from "../models/UserModel.js";
import { IUser } from "../types/userTypes.js";

class UserRepository {
  async createUser(userData: IUser): Promise<IUser> {
    try {
      await User.create(userData);
      return userData;
    } catch (error) {
      throw new Error(`Error creating user: ${error}`);
    }
  }

  async getUserByEmail(email: string): Promise<IUser | null> {
    try {
      return await User.findOne({ email });
    } catch (error) {
      throw new Error(`Error fetching user by email: ${error}`);
    }
  }

  async getUserById(id: string): Promise<IUser | null> {
    try {
      return await User.findById(id).select("-passwordHash");
    } catch (error) {
      throw new Error(`Error fetching user by ID: ${error}`);
    }
  }

  async getAllUsers(): Promise<IUser[]> {
    try {
      return await User.find();
    } catch (error) {
      throw new Error(`Error fetching all users: ${error}`);
    }
  }
}

export const userRepository = new UserRepository();
