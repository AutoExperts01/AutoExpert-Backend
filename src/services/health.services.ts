import { Request, Response } from "express";
import { HttpStatus } from "../config/http-status";

export function health(_req: Request, res: Response) {
  res
    .status(HttpStatus.OK)
    .json({ status: "Auto-Expert API server is working perfectly" });
}
