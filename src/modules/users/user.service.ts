import "server-only";
import type { Role } from "@prisma/client";
import { db } from "@/lib/db";
import { hashPassword, verifyPassword } from "@/lib/auth/password";

export type AuthenticatedUser = {
  id: string;
  email: string;
  name: string;
  role: Role;
};

let dummyHash: Promise<string> | undefined;

function getDummyHash(): Promise<string> {
  dummyHash ??= hashPassword("timing-guard-placeholder");
  return dummyHash;
}

export async function verifyCredentials(
  email: string,
  password: string,
): Promise<AuthenticatedUser | null> {
  const user = await db.user.findUnique({ where: { email: email.toLowerCase() } });
  const valid = await verifyPassword(password, user?.passwordHash ?? (await getDummyHash()));

  if (!user || !user.isActive || !valid) return null;

  return { id: user.id, email: user.email, name: user.name, role: user.role };
}