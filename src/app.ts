import cookieParser from "cookie-parser";
import compression from "compression";
import cors from "cors";
import express from "express";
import { userRouter } from "./modules/user/user.route";
import { blogRouter } from "./modules/blog/blog.route";
import { projectRouter } from "./modules/project/project.route";
import { authRouter } from "./modules/auth/auth.route";

const app = express();

// Middleware
app.use(compression()); // Compresses response bodies for faster delivery
app.use(express.json()); // Parse incoming JSON requests

const allowedOrigins = [
  "http://localhost:3001",
  "https://portfolio-fronend-one.vercel.app",
];

app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    credentials: true,
  })
);

app.use(compression());
app.use(express.json());
app.use(cookieParser());

// API Routes
app.use("/api/v1/user", userRouter);
app.use("/api/v1/blog", blogRouter);
app.use("/api/v1/project", projectRouter);
app.use("/api/v1/auth", authRouter);

// Default route for testing
app.get("/", (_req, res) => {
  res.send("API is running");
});

// 404 Handler
app.use((req, res, next) => {
  res.status(404).json({
    success: false,
    message: "Route Not Found",
  });
});

export default app;
