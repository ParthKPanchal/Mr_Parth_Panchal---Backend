import { NextFunction, Request, Response } from "express";
import { getAllUsers, getUserById } from "../services/user.service.js";
import { ApiError } from "../utils/ApiError.js";

interface GetUsersQuery {
  page: number;
  limit: number;
  id: string;
}

export const getAllUsersController = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const { page, limit } = res.locals.validatedData as GetUsersQuery;
    const { users, totalUsers } = await getAllUsers(page, limit);
    const totalPages = Math.ceil(totalUsers / limit);
    res.status(200).json({
      success: true,
      message: "User fetched successfully",
      data: users,
      pagination: {
        page,
        limit,
        totalUsers,
        totalPages,
        returnedUsers: users.length,
        hasNextPage: page < totalPages,
        hasPreviousPage: page > 1,
        nextPage: page < totalPages ? page + 1 : null,
        previousPage: page > 1 ? page - 1 : null,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const getUserByIdController = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const { id } = res.locals.validatedData as GetUsersQuery;
    const user = await getUserById(id);
    if (!user) {
      throw new ApiError(404, "User not found");
    }
    res.status(200).json({
      success: true,
      message: "User is founded by UserID",
      data: user,
    });
  } catch (error) {
    next(error);
  }
};
