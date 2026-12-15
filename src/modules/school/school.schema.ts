import { z } from "zod";

const optionalText = z.string().trim().max(5000).nullish();
const optionalShort = z.string().trim().max(255).nullish();

export const schoolProfileUpdateSchema = z.object({
  name: z.string().trim().min(1).max(255),
  shortName: optionalShort,
  tagline: optionalShort,
  description: optionalText,
  history: optionalText,
  vision: optionalText,
  mission: optionalText,
  principalName: optionalShort,
  accreditation: optionalShort,
  foundedYear: z.number().int().min(1800).max(2100).nullish(),
  address: optionalShort,
  city: optionalShort,
  province: optionalShort,
  postalCode: z.string().trim().max(20).nullish(),
  phone: z.string().trim().max(50).nullish(),
  email: z.string().trim().email().max(254).nullish(),
  website: z.string().trim().url().max(2048).nullish(),
  mapEmbedUrl: z.string().trim().url().max(2048).nullish(),
});

export type SchoolProfileUpdateInput = z.infer<typeof schoolProfileUpdateSchema>;