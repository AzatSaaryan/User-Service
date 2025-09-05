import { User, IUser } from "../models/UserModel.js";

class UserRepository {
  async createUser(userData: IUser): Promise<IUser> {
    try {
      await User.create(userData);
      return userData;
    } catch (error) {
      throw new Error(`Error creating user: ${error}`);
    }
  }
}

export const userRepository = new UserRepository();
