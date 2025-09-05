export interface IUser {
  firstName: string;
  lastName: string;
  middleName?: string | undefined;
  dateOfBirth: Date;
  email: string;
  passwordHash: string;
  role: "admin" | "user";
  status: "active" | "inactive";
}

export interface CreateUserDto {
  firstName: string;
  lastName: string;
  middleName?: string | undefined;
  dateOfBirth: string;
  email: string;
  password: string;
}
