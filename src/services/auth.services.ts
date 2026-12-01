import { Request, Response } from "express";
import { logger } from "../lib/logger";

export async function registerUser() {}

export async function loginUser(email: string, password: string) {
  logger.info({ email, password });
}
