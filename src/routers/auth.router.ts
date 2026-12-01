import { NextFunction, Request, Response, Router } from "express";
import { loginUser, registerUser } from "../services/auth.services";
import { LoginSchema } from "../validations/auth.validations";
import { AppError } from "../lib/app-error";
import { validationErrorFormat } from "../lib/logger";
import { LoginType } from "../types/auth.types";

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
  async (req: Request, _res: Response, next: NextFunction) => {
    try {
      const parsedBody = LoginSchema.safeParse(req.body);

      if (!parsedBody.success) {
        validationErrorFormat(parsedBody.error);
      }

      const { email, password } = parsedBody.data as LoginType;
      await loginUser(email, password);
    } catch (error) {
      next(error);
    }
  },
);
