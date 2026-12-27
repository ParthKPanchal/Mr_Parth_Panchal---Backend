import User from "../models/user.model.js";

export const getAllUsers = async (page: number, limit: number) => {
  const skip = (page - 1) * limit;
  const [users, totalUsers] = await Promise.all([
    User.find()
      .select("-password")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),
    User.countDocuments(),
  ]);

  return {
    users,
    totalUsers,
  };
};

export const getUserById = async (userId: string) => {
  const user = await User.findById(userId).select("-password");
  return user;
};
