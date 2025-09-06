import { User } from "../models/UserModel.js";
import { IUser } from "../types/userTypes.js";

class UserRepository {
  async createUser(userData: IUser): Promise<IUser> {
    try {
      await User.create(userData)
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
      return await User.find().select("-passwordHash");
    } catch (error) {
      throw new Error(`Error fetching all users: ${error}`);
    }
  }

  async blockUserById(id: string): Promise<IUser | null> {
    try {
      return await User.findByIdAndUpdate(
        id,
        { status: "inactive" },
        { new: true }
      ).select("-passwordHash");
    } catch (error) {
      throw new Error(`Error blocking user by ID: ${error}`);
    }
  }

  async unblockUserById(id: string): Promise<IUser | null> {
    try {
      return await User.findByIdAndUpdate(
        id,
        { status: "active" },
        { new: true }
      ).select("-passwordHash");
    } catch (error) {
      throw new Error(`Error unblocking user by ID: ${error}`);
    }
  }
}

export const userRepository = new UserRepository();
