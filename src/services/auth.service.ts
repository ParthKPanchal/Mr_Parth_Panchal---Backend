import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "../models/user.model.js";
import { ApiError } from "../utils/ApiError.js";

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
    throw new ApiError(409, "Email or phone number already registered");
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

export const loginUser = async (email: string, password: string) => {
  const user = await User.findOne({ email });

  if (!user) {
    throw new ApiError(401, "Invalid email");
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);

  if (!isPasswordValid) {
    throw new ApiError(401, "Invalid password");
  }

  const jwtSecret = process.env.JWT_SECRET;

  if (!jwtSecret) {
    throw new Error("JWT_SECRET is not configured");
  }

  const token = jwt.sign({ userId: user._id.toString() }, jwtSecret, {
    expiresIn: "1d",
  });

  const userObject = user.toObject();
  const { password: hashedPassword, ...safeUser } = userObject;

  return {
    user: safeUser,
    token,
  };
};
