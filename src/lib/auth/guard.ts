import "server-only";
import type { Role } from "@prisma/client";
import { auth } from "@/auth";
import { AppError } from "@/lib/api/errors";

export type SessionUser = { id: string; role: Role; email?: string | null; name?: string | null };

export async function requireUser(roles?: readonly Role[]): Promise<SessionUser> {
  const session = await auth();
  const user = session?.user;
  if (!user?.id) throw AppError.unauthorized();
  if (roles && !roles.includes(user.role)) throw AppError.forbidden();
  return user;
}