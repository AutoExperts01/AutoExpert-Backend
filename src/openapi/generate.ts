import { OpenApiGeneratorV31 } from "@asteasolutions/zod-to-openapi";
import { registry } from "./registry";
import { env } from "../config/env";
import "./health/health.docs";

export function buildOpenApiDoc() {
  return new OpenApiGeneratorV31(registry.definitions).generateDocument({
    openapi: "3.1.0",
    info: {
      title: "Auto-Expert",
      version: "1.0.0",
      description: "Solution for both Drivers and Mechanics",
    },
    servers: [{ url: env.api_url ? env.api_url : "http://localhost:3000" }],
  });
}
