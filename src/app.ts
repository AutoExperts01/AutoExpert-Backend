import express from "express";
import { apiRouter } from "./routers";
import { notFound } from "./middlewares/not-found";
import { errorHandler } from "./middlewares/error-handler";
import { buildOpenApiDoc } from "./openapi/generate";
import { Scalar } from "@scalar/express-api-reference";
import swaggerUi from "swagger-ui-express";

export function createApp() {
  const app = express();

  const doc = buildOpenApiDoc();

  app.get("/openapi.json", (_req, res) => {
    res.json(doc);
  });

  // open-api doc
  app.use(
    "/docs",
    Scalar({
      url: "/openapi.json",
    }),
  );

  // swagger-doc
  app.use("/swagger-docs", swaggerUi.serve, swaggerUi.setup(doc));

  app.get("/", (req, res) => {
    res.send(`Hello from ${req.url}`);
  });

  app.use("/api", apiRouter);

  app.use(errorHandler);
  app.use(notFound);

  return app;
}
