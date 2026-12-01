import { z } from "../lib/zod";
import { loginSchema, registerSchema } from "../validations/auth.validations";

export type LoginType = z.infer<typeof loginSchema>;
export type RegisterType = z.infer<typeof registerSchema>;
