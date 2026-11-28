import { Router } from "express";
import { health } from "../services/health.services";

export const healthRouter = Router();

healthRouter.get("/", health);
