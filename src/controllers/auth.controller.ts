import type { Request, Response, NextFunction } from "express";
import { loginUser, registerUser } from "../services/auth.service";
import { email, success } from "zod";

export const register = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const user = await registerUser(req.body);

    res.status(201).json({
      success: true,
      message: "User register successfully!",
      data: user,
    });
  } catch (error) {
    next(error);
  }
};

export const login = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const { email, password } = req.body;
    const result = await loginUser(email, password);
    res.status(200).json({
      success: true,
      message: "User login successfully!",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};
