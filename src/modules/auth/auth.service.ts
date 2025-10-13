import { prisma } from "../../config/db";
import { generateToken } from "./jwt";
import { Response } from "express";
import bcrypt from "bcrypt";
import createError from "http-errors";

const loginWithEmailAndPassword = async (
  {
    email,
    password,
  }: {
    email: string;
    password: string;
  },
  res: Response
) => {
  const user = await prisma.user.findUnique({
    where: {
      email,
    },
  });

  if (!user) {
    throw createError(404, "User not found");
  }

  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    throw createError(401, "Password is incorrect");
  }

  const token = generateToken(user?.id);
  res.cookie("token", token, {
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
    // maxAge: 4 * 60 * 60 * 1000, this 4 hr
    maxAge: 24 * 60 * 60 * 1000,
  });
  return {
    id: user.id,
    email: user.email,
    name: user.name,
    photo: user.photo,
    token,
  };
};

const logout = async (res: Response) => {
  res.clearCookie("token", {
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
  });

  return { message: "Logged out successfully." };
};

export const AuthService = {
  loginWithEmailAndPassword,
  logout,
};
