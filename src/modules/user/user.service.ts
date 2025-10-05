import { Prisma, User } from "@prisma/client";
import { prisma } from "../../config/db";

const createUser = async (payload: Prisma.UserCreateInput): Promise<User> => {
  const createdUser = await prisma.user.create({
    data: payload,
  });
  return createdUser;
};

const getAllUsers = async () => {
  const result = await prisma.user.findMany({
    select: {
      id: true,
      name: true,
      email: true,
      photo: true,
      createdAt: true,
      updatedAt: true,
      blogs: true,
    },
  });
  return result;
};


export const UserService = {
  createUser,
  getAllUsers,
};
