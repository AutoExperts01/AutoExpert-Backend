import { z } from "../lib/zod";

export const LoginSchema = z.object({
  email: z.email().openapi({ example: "example@gmail.com" }),
  password: z.string(),
});
