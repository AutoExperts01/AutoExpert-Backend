import { Request, Response } from "express";
import { logger } from "../lib/logger";

export async function registerUser(
  name: string,
  email: string,
  password: string,
) {
  logger.info({ name, email, password });
}

export async function loginUser(email: string, password: string) {
  logger.info({ email, password });
}
