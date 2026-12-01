import { z } from "../lib/zod";

const passwordSchema = z
  .string()
  .min(8, "Password must be at least 8 characters long")
  .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
  .regex(/[0-9]/, "Password must contain at least one number")
  .regex(
    /[^A-Za-z0-9]/,
    "Password must contain at least one special character",
  );

export const registerSchema = z.object({
  name: z.string().openapi({ example: "Auto Expert" }),
  email: z.email().openapi({ example: "example@gmail.com" }),
  password: passwordSchema.openapi({ example: "password" }),
});

export const loginSchema = z.object({
  email: z.email().openapi({ example: "example@gmail.com" }),
  password: passwordSchema.openapi({ example: "password" }),
});
