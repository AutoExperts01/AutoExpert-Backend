import { Router } from "express";
import { healthRouter } from "./health.router";
import { authRouters } from "./auth.router";

export const v1Router = Router();

v1Router.use("/health", healthRouter);
v1Router.use("/auth", authRouters);
