import { NextFunction, Request, Response, Router } from "express";
import { loginUser, registerUser } from "../services/auth.services";
import { loginSchema, registerSchema } from "../validations/auth.validations";
import { validationErrorFormat } from "../lib/logger";
import { LoginType, RegisterType } from "../types/auth.types";

export const authRouters = Router();

authRouters.post(
  "/register",
  async (req: Request, _res: Response, next: NextFunction) => {
    try {
      const parsedBody = registerSchema.safeParse(req.body);

      if (!parsedBody.success) {
        validationErrorFormat(parsedBody.error);
      }

      const { name, email, password } = parsedBody.data as RegisterType;
      await registerUser(name, email, password);
    } catch (error) {
      next(error);
    }
  },
);

authRouters.post(
  "/login",
  async (req: Request, _res: Response, next: NextFunction) => {
    try {
      const parsedBody = loginSchema.safeParse(req.body);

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
