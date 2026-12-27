import { NextFunction, Request, Response } from "express";
import { getAllUsers } from "../services/user.service.js";

interface GetUsersQuery {
  page: number;
  limit: number;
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
