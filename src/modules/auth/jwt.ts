import jwt, { JwtPayload } from "jsonwebtoken";

const secret = process.env.JWT_SECRET as string;

if (!secret) {
  throw new Error("JWT_SECRET is not defined in environment variables.");
}

export const generateToken = (userId: number) => {
  // need to change this
  return jwt.sign({ userId }, secret, { expiresIn: "1d" });
};

export const verifyToken = async (token: string): Promise<JwtPayload> => {
  try {
    return jwt.verify(token, secret) as JwtPayload;
  } catch (error) {
    throw new Error("Token verification failed: Invalid or expired token");
  }
};
