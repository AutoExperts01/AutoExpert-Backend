import { z } from "../lib/zod";
import { LoginSchema } from "../validations/auth.validations";

export type Register = {
  email: string;
};

export type LoginType = z.infer<typeof LoginSchema>;
