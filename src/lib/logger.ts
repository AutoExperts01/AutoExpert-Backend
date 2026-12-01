import pino from "pino";
import { env } from "../config/env";
import { ZodError } from "zod";
import { AppError } from "./app-error";

export const logger = pino({
  transport:
    env.node_env !== "production"
      ? {
          target: "pino-pretty",
          options: {
            colorize: true,
            translateTime: "SYS:standard",
            ignore: "pid,hostname",
          },
        }
      : undefined,
  level: env.log_level || "info",
});

export function validationErrorFormat(error: ZodError): string {
  const fieldErrors = error.flatten().fieldErrors;
  const errorMessages = Object.entries(fieldErrors).flat().join(". ");

  throw new AppError(400, errorMessages);
}
