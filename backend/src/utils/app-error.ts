export interface ErrorDetail {
  field: string;
  message: string;
}

export class AppError extends Error {
  readonly statusCode: number;
  readonly code: string;
  readonly details?: ErrorDetail[];

  constructor(statusCode: number, code: string, message: string, details?: ErrorDetail[]) {
    super(message);
    this.name = "AppError";
    this.statusCode = statusCode;
    this.code = code;
    this.details = details;
  }

  static notFound(message: string, code = "NOT_FOUND") {
    return new AppError(404, code, message);
  }

  static badRequest(message: string, details?: ErrorDetail[], code = "BAD_REQUEST") {
    return new AppError(400, code, message, details);
  }

  static conflict(message: string, code = "CONFLICT") {
    return new AppError(409, code, message);
  }
}
