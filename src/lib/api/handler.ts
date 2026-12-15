import "server-only";
import { Prisma } from "@prisma/client";
import { ZodError } from "zod";
import { AppError } from "./errors";
import { fail } from "./response";

export function toErrorResponse(error: unknown) {
  if (error instanceof AppError) {
    return fail(error.code, error.status, error.message, error.details);
  }

  if (error instanceof ZodError) {
    return fail("VALIDATION_ERROR", 422, "Validation failed", error.flatten());
  }

  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    if (error.code === "P2002") return fail("CONFLICT", 409, "Resource already exists");
    if (error.code === "P2025") return fail("NOT_FOUND", 404, "Resource not found");
  }

  if (error instanceof Prisma.PrismaClientInitializationError) {
    console.error("[api] database unavailable", error);
    return fail("SERVICE_UNAVAILABLE", 503, "Service unavailable");
  }

  console.error("[api] unhandled error", error);
  return fail("INTERNAL_ERROR", 500, "Internal server error");
}

export function apiHandler<TContext = unknown>(
  fn: (request: Request, context: TContext) => Promise<Response>,
) {
  return async (request: Request, context: TContext): Promise<Response> => {
    try {
      return await fn(request, context);
    } catch (error) {
      return toErrorResponse(error);
    }
  };
}

export async function parseJson<T>(
  request: Request,
  schema: { parse: (input: unknown) => T },
): Promise<T> {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    throw AppError.badRequest("Invalid JSON body");
  }
  return schema.parse(body);
}