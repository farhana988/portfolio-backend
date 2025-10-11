import { Request, Response } from "express";
import { AuthService } from "./auth.service";

const loginWithEmailAndPassword = async (req: Request, res: Response) => {
  try {
    const result = await AuthService.loginWithEmailAndPassword(req.body, res);
    res.status(200).json(result);
  } catch (error) {
    res.status(500).send(error);
  }
};

const logout = async (req: Request, res: Response) => {
  try {
    const result = await AuthService.logout(res);
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ error: "Logout failed." });
  }
};

export const AuthController = {
  loginWithEmailAndPassword,
  logout,
};
