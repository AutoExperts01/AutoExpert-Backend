import { NextFunction, Request, Response, Router } from "express";
import { loginUser, registerUser } from "../services/auth.services";

export const authRouters = Router();

authRouters.post(
  "/register",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      await registerUser();
    } catch (error) {
      next(error);
    }
  },
);

authRouters.post(
  "/login",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      await loginUser();
    } catch (error) {
      next(error);
    }
  },
);
