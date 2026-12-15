import { NextResponse } from "next/server";
import type { ErrorCode } from "./errors";

export type ApiSuccess<T> = {
  success: true;
  data: T;
  meta?: Record<string, unknown>;
};

export type ApiFailure = {
  success: false;
  error: {
    code: ErrorCode;
    message: string;
    details?: unknown;
  };
};

export type ApiResponse<T> = ApiSuccess<T> | ApiFailure;

export function ok<T>(data: T, options: { status?: number; meta?: Record<string, unknown> } = {}) {
  const body: ApiSuccess<T> = { success: true, data };
  if (options.meta) body.meta = options.meta;
  return NextResponse.json(body, { status: options.status ?? 200 });
}

export function fail(code: ErrorCode, status: number, message: string, details?: unknown) {
  const body: ApiFailure = { success: false, error: { code, message } };
  if (details !== undefined) body.error.details = details;
  return NextResponse.json(body, { status });
}