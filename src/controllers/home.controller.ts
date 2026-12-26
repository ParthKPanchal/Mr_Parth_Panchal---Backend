import type { Request, Response } from "express";

export const getHomePage = (req: Request, res: Response): void => {
  res.status(200).json({
    success: true,
    message: "Welcome to Mr Parth Panchal",
  });
};
