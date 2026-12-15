import { apiHandler } from "@/lib/api/handler";
import { ok } from "@/lib/api/response";
import { getSchoolProfile } from "@/modules/school/school.service";

export const dynamic = "force-dynamic";

export const GET = apiHandler(async () => {
  const profile = await getSchoolProfile();
  return ok(profile);
});