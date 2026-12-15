import { db } from "@/lib/db";
import { apiHandler } from "@/lib/api/handler";
import { AppError } from "@/lib/api/errors";
import { ok } from "@/lib/api/response";

export const dynamic = "force-dynamic";

export const GET = apiHandler(async () => {
  try {
    await db.$queryRaw`SELECT 1`;
  } catch {
    throw AppError.unavailable("Database connection failed");
  }
  return ok({ status: "ok", timestamp: new Date().toISOString() });
});