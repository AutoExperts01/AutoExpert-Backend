import { NextFunction, Request, Response, Router } from "express";
import { loginUser, registerUser } from "../services/auth.services";

export const authRouters = Router();

authRouters.post(
  "/register",
  async (_req: Request, _res: Response, next: NextFunction) => {
    try {
      await registerUser();
    } catch (error) {
      next(error);
    }
  },
);

authRouters.post(
  "/login",
  async (_req: Request, _res: Response, next: NextFunction) => {
    try {
      await loginUser();
    } catch (error) {
      next(error);
    }
  },
);
