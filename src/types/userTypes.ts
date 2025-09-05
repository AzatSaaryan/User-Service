export interface IUser {
  _id?: string;
  firstName: string;
  lastName: string;
  middleName?: string | undefined;
  dateOfBirth: Date;
  email: string;
  passwordHash: string;
  role: "admin" | "user";
  status: "active" | "inactive";
}

export interface RegisterUserDto {
  firstName: string;
  lastName: string;
  middleName?: string | undefined;
  dateOfBirth: string;
  email: string;
  password: string;
}

export interface LoginUserDto {
  email: string;
  password: string;
}
