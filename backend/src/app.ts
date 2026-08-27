import cors from "cors";
import express, { type Express } from "express";
import helmet from "helmet";
import morgan from "morgan";
import { env } from "./config/env.ts";
import { queryClient } from "./db/index.ts";
import { errorHandler } from "./middlewares/error-handler.ts";
import { notFoundMiddleware } from "./middlewares/not-found.ts";
import { apiRouter } from "./routes/index.ts";
import { asyncHandler } from "./utils/async-handler.ts";

export function createApp(): Express {
  const app = express();

  app.use(helmet());
  app.use(cors({ origin: env.CORS_ORIGIN }));
  app.use(morgan(env.NODE_ENV === "development" ? "dev" : "combined"));
  app.use(express.json());

  app.get(
    "/health",
    asyncHandler(async (_req, res) => {
      await queryClient`select 1`;
      res.status(200).json({ success: true, data: { status: "ok", database: "connected" } });
    }),
  );

  app.use("/api", apiRouter);

  app.use(notFoundMiddleware);
  app.use(errorHandler);

  return app;
}
