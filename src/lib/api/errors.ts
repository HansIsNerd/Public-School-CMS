export type ErrorCode =
  | "BAD_REQUEST"
  | "UNAUTHORIZED"
  | "FORBIDDEN"
  | "NOT_FOUND"
  | "CONFLICT"
  | "VALIDATION_ERROR"
  | "RATE_LIMITED"
  | "SERVICE_UNAVAILABLE"
  | "INTERNAL_ERROR";

export class AppError extends Error {
  constructor(
    public readonly code: ErrorCode,
    public readonly status: number,
    message: string,
    public readonly details?: unknown,
  ) {
    super(message);
    this.name = "AppError";
  }

  static badRequest(message = "Bad request", details?: unknown) {
    return new AppError("BAD_REQUEST", 400, message, details);
  }
  static unauthorized(message = "Authentication required") {
    return new AppError("UNAUTHORIZED", 401, message);
  }
  static forbidden(message = "Access denied") {
    return new AppError("FORBIDDEN", 403, message);
  }
  static notFound(message = "Resource not found") {
    return new AppError("NOT_FOUND", 404, message);
  }
  static conflict(message = "Resource conflict", details?: unknown) {
    return new AppError("CONFLICT", 409, message, details);
  }
  static validation(message = "Validation failed", details?: unknown) {
    return new AppError("VALIDATION_ERROR", 422, message, details);
  }
  static unavailable(message = "Service unavailable") {
    return new AppError("SERVICE_UNAVAILABLE", 503, message);
  }
}