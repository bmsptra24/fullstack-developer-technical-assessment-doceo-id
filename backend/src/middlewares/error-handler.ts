import type { NextFunction, Request, Response } from "express";
import { ZodError } from "zod";
import { isProduction } from "../config/env.ts";
import { AppError } from "../utils/app-error.ts";

const POSTGRES_UNIQUE_VIOLATION = "23505";

interface PostgresError extends Error {
  code?: string;
  detail?: string;
}

function isPostgresError(error: unknown): error is PostgresError {
  return error instanceof Error && "code" in error && typeof (error as PostgresError).code === "string";
}

export function errorHandler(error: unknown, req: Request, res: Response, _next: NextFunction) {
  if (error instanceof ZodError) {
    res.status(400).json({
      success: false,
      error: {
        code: "VALIDATION_ERROR",
        message: "Invalid request data",
        details: error.issues.map((issue) => ({
          field: issue.path.join(".") || "root",
          message: issue.message,
        })),
      },
    });
    return;
  }

  if (error instanceof AppError) {
    res.status(error.statusCode).json({
      success: false,
      error: {
        code: error.code,
        message: error.message,
        ...(error.details ? { details: error.details } : {}),
      },
    });
    return;
  }

  if (isPostgresError(error) && error.code === POSTGRES_UNIQUE_VIOLATION) {
    res.status(409).json({
      success: false,
      error: { code: "DUPLICATE_ENTRY", message: "Resource already exists" },
    });
    return;
  }

  console.error(`[error] ${req.method} ${req.originalUrl}:`, error);

  res.status(500).json({
    success: false,
    error: {
      code: "INTERNAL_SERVER_ERROR",
      message: "Something went wrong on our side",
      ...(isProduction ? {} : { details: [{ field: "stack", message: String(error) }] }),
    },
  });
}
