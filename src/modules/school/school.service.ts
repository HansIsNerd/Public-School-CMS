import "server-only";
import { db } from "@/lib/db";
import { AppError } from "@/lib/api/errors";
import type { SchoolProfileUpdateInput } from "./school.schema";

const SCHOOL_ID = "singleton";

export async function getSchoolProfile() {
  const profile = await db.schoolProfile.findUnique({
    where: { id: SCHOOL_ID },
    include: { logo: true, heroImage: true },
  });
  if (!profile) throw AppError.notFound("School profile not configured");
  return profile;
}

export function updateSchoolProfile(input: SchoolProfileUpdateInput) {
  return db.schoolProfile.upsert({
    where: { id: SCHOOL_ID },
    update: input,
    create: { id: SCHOOL_ID, ...input },
  });
}