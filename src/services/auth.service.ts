import bcrypt from "bcrypt";
import User from "../models/user.model.js";

interface RegisterInput {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  password: string;
}

export const registerUser = async (userData: RegisterInput) => {
  const existingUser = await User.findOne({
    $or: [{ email: userData.email }, { phone: userData.phone }],
  });

  if (existingUser) {
    throw new Error("Email or phone number already registered");
  }

  const hashedPassword = await bcrypt.hash(userData.password, 12);

  const newUser = await User.create({
    firstName: userData.firstName,
    lastName: userData.lastName,
    email: userData.email,
    phone: userData.phone,
    password: hashedPassword,
  });

  const userObject = newUser.toObject();
  const { password, ...safeUser } = userObject;

  return safeUser;
};
