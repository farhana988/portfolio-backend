import { prisma } from "../../config/db";
import { generateToken } from "./jwt";
import { Response } from "express";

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
    throw new Error("User not found!");
  }

  if (password === user.password) {
    const token = generateToken(user?.id);
    res.cookie("token", token, {
      httpOnly: true,
      sameSite: "strict",
      secure: process.env.NODE_ENV === "production",
      maxAge: 10 * 60 * 1000,
    });
    return {
      id: user.id,
      email: user.email,
      name: user.name,
      photo: user.photo,
      token,
    };
  } else {
    throw new Error("Password is incorrect!");
  }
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
