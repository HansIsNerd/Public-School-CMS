import { cache } from "react";
import type { Prisma } from "@prisma/client";
import { db } from "./db";

export type Img = {
  id: string;
  url: string;
  alt: string | null;
  width: number | null;
  height: number | null;
};

export type SocialLink = { label: string; url: string };

export type School = {
  name: string;
  shortName: string | null;
  tagline: string | null;
  description: string | null;
  history: string | null;
  vision: string | null;
  mission: string | null;
  principalName: string | null;
  accreditation: string | null;
  foundedYear: number | null;
  address: string | null;
  city: string | null;
  province: string | null;
  postalCode: string | null;
  phone: string | null;
  email: string | null;
  website: string | null;
  mapEmbedUrl: string | null;
  socials: SocialLink[];
  logo: Img | null;
  hero: Img | null;
};

export type PostItem = {
  slug: string;
  title: string;
  excerpt: string | null;
  date: Date;
  cover: Img | null;
  author: string | null;
};

export type PostDetail = PostItem & {
  content: string;
  seoTitle: string | null;
  seoDescription: string | null;
};

export type EventItem = {
  slug: string;
  title: string;
  description: string | null;
  location: string | null;
  startsAt: Date;
  endsAt: Date | null;
};

export type ProgramItem = { id: string; slug: string; name: string; description: string | null };
export type FacilityItem = { id: string; name: string; description: string | null; image: Img | null };
export type AchievementItem = {
  id: string;
  title: string;
  description: string | null;
  year: number;
  level: string | null;
  image: Img | null;
};
export type StaffItem = { id: string; name: string; position: string; bio: string | null; photo: Img | null };
export type AlbumItem = { id: string; slug: string; title: string; description: string | null; images: Img[] };
export type CmsPage = { title: string; content: string; seoTitle: string | null; seoDescription: string | null };
export type Paged<T> = { items: T[]; total: number; page: number; pageSize: number; totalPages: number };

export type HomeData = {
  posts: PostItem[];
  events: EventItem[];
  programs: ProgramItem[];
  facilities: FacilityItem[];
  achievements: AchievementItem[];
  gallery: Img[];
};

export type ContactInput = {
  name: string;
  email: string;
  phone: string | null;
  subject: string;
  message: string;
};

const USE_FIXTURES = process.env.NODE_ENV !== "production" && process.env.DEV_FIXTURES === "true";
const fixtures = () => import("./fixtures");

type RawImg = { id: string; url: string; alt: string | null; width: number | null; height: number | null } | null | undefined;

const toImg = (m: RawImg): Img | null =>
  m ? { id: m.id, url: m.url, alt: m.alt, width: m.width, height: m.height } : null;

function safeUrl(value: unknown, httpsOnly = false): string | null {
  if (typeof value !== "string" || !value.trim()) return null;
  const raw = value.trim();
  try {
    const u = new URL(/^[a-z][a-z0-9+.-]*:/i.test(raw) ? raw : `https://${raw}`);
    if (u.protocol === "https:" || (!httpsOnly && u.protocol === "http:")) return u.toString();
    return null;
  } catch {
    return null;
  }
}

function parseSocials(json: unknown): SocialLink[] {
  const out: SocialLink[] = [];
  const push = (label: unknown, url: unknown) => {
    const u = safeUrl(url);
    if (u && typeof label === "string" && label.trim()) {
      const l = label.trim();
      out.push({ label: l.charAt(0).toUpperCase() + l.slice(1), url: u });
    }
  };
  if (Array.isArray(json)) {
    for (const item of json) {
      if (item && typeof item === "object") {
        const o = item as Record<string, unknown>;
        push(o.label ?? o.platform ?? o.name, o.url ?? o.href);
      }
    }
  } else if (json && typeof json === "object") {
    for (const [k, v] of Object.entries(json as Record<string, unknown>)) push(k, v);
  }
  return out;
}

function paginate<T>(all: T[], page: number, pageSize: number): Paged<T> {
  const total = all.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  return { items: all.slice((page - 1) * pageSize, page * pageSize), total, page, pageSize, totalPages };
}

const livePost = (): Prisma.PostWhereInput => ({
  status: "PUBLISHED",
  OR: [{ publishedAt: null }, { publishedAt: { lte: new Date() } }],
});

const postInclude = { cover: true, author: { select: { name: true } } } satisfies Prisma.PostInclude;
type RawPost = Prisma.PostGetPayload<{ include: typeof postInclude }>;

const toPost = (p: RawPost): PostItem => ({
  slug: p.slug,
  title: p.title,
  excerpt: p.excerpt,
  date: p.publishedAt ?? p.createdAt,
  cover: toImg(p.cover),
  author: p.author?.name ?? null,
});

export const getSchool = cache(async (): Promise<School | null> => {
  if (USE_FIXTURES) return (await fixtures()).school;
  const r = await db.schoolProfile.findUnique({
    where: { id: "singleton" },
    include: { logo: true, heroImage: true },
  });
  if (!r) return null;
  return {
    name: r.name,
    shortName: r.shortName,
    tagline: r.tagline,
    description: r.description,
    history: r.history,
    vision: r.vision,
    mission: r.mission,
    principalName: r.principalName,
    accreditation: r.accreditation,
    foundedYear: r.foundedYear,
    address: r.address,
    city: r.city,
    province: r.province,
    postalCode: r.postalCode,
    phone: r.phone,
    email: r.email,
    website: safeUrl(r.website),
    mapEmbedUrl: safeUrl(r.mapEmbedUrl, true),
    socials: parseSocials(r.socials),
    logo: toImg(r.logo),
    hero: toImg(r.heroImage),
  };
});

export async function getSchoolSafe(): Promise<School | null> {
  try {
    return await getSchool();
  } catch (error) {
    console.error("[public] gagal memuat profil sekolah", error);
    return null;
  }
}

export async function getPrograms(): Promise<ProgramItem[]> {
  if (USE_FIXTURES) return (await fixtures()).programs;
  const rows = await db.program.findMany({
    where: { status: "PUBLISHED" },
    orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
  });
  return rows.map((r) => ({ id: r.id, slug: r.slug, name: r.name, description: r.description }));
}

export async function getFacilities(limit?: number): Promise<FacilityItem[]> {
  if (USE_FIXTURES) return (await fixtures()).facilities.slice(0, limit);
  const rows = await db.facility.findMany({
    orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
    include: { image: true },
    take: limit,
  });
  return rows.map((r) => ({ id: r.id, name: r.name, description: r.description, image: toImg(r.image) }));
}

export async function getAchievements(limit?: number): Promise<AchievementItem[]> {
  if (USE_FIXTURES) return (await fixtures()).achievements.slice(0, limit);
  const rows = await db.achievement.findMany({
    orderBy: [{ year: "desc" }, { createdAt: "desc" }],
    include: { image: true },
    take: limit,
  });
  return rows.map((r) => ({
    id: r.id,
    title: r.title,
    description: r.description,
    year: r.year,
    level: r.level,
    image: toImg(r.image),
  }));
}

export async function getStaff(): Promise<StaffItem[]> {
  if (USE_FIXTURES) return (await fixtures()).staff;
  const rows = await db.staffMember.findMany({
    where: { isActive: true },
    orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
    include: { photo: true },
  });
  return rows.map((r) => ({ id: r.id, name: r.name, position: r.position, bio: r.bio, photo: toImg(r.photo) }));
}

export async function getPosts(page = 1, pageSize = 9, excludeSlug?: string): Promise<Paged<PostItem>> {
  if (USE_FIXTURES) {
    const all = (await fixtures()).posts.filter((p) => p.slug !== excludeSlug);
    return paginate(all, page, pageSize);
  }
  const where: Prisma.PostWhereInput = {
    AND: [livePost(), excludeSlug ? { slug: { not: excludeSlug } } : {}],
  };
  const [total, rows] = await Promise.all([
    db.post.count({ where }),
    db.post.findMany({
      where,
      orderBy: [{ publishedAt: "desc" }, { createdAt: "desc" }],
      include: postInclude,
      skip: (page - 1) * pageSize,
      take: pageSize,
    }),
  ]);
  return {
    items: rows.map(toPost),
    total,
    page,
    pageSize,
    totalPages: Math.max(1, Math.ceil(total / pageSize)),
  };
}

export const getPost = cache(async (slug: string): Promise<PostDetail | null> => {
  if (USE_FIXTURES) return (await fixtures()).postDetails.find((p) => p.slug === slug) ?? null;
  const r = await db.post.findFirst({
    where: { AND: [livePost(), { slug }] },
    include: postInclude,
  });
  if (!r) return null;
  return { ...toPost(r), content: r.content, seoTitle: r.seoTitle, seoDescription: r.seoDescription };
});

const toEvent = (r: {
  slug: string;
  title: string;
  description: string | null;
  location: string | null;
  startsAt: Date;
  endsAt: Date | null;
}): EventItem => ({
  slug: r.slug,
  title: r.title,
  description: r.description,
  location: r.location,
  startsAt: r.startsAt,
  endsAt: r.endsAt,
});

export async function getUpcomingEvents(limit?: number): Promise<EventItem[]> {
  if (USE_FIXTURES) return (await fixtures()).upcomingEvents.slice(0, limit);
  const now = new Date();
  const rows = await db.event.findMany({
    where: { status: "PUBLISHED", OR: [{ startsAt: { gte: now } }, { endsAt: { gte: now } }] },
    orderBy: { startsAt: "asc" },
    take: limit ?? 30,
  });
  return rows.map(toEvent);
}

export async function getPastEvents(limit = 12): Promise<EventItem[]> {
  if (USE_FIXTURES) return (await fixtures()).pastEvents.slice(0, limit);
  const now = new Date();
  const rows = await db.event.findMany({
    where: {
      status: "PUBLISHED",
      startsAt: { lt: now },
      OR: [{ endsAt: null }, { endsAt: { lt: now } }],
    },
    orderBy: { startsAt: "desc" },
    take: limit,
  });
  return rows.map(toEvent);
}

export async function getAlbums(): Promise<AlbumItem[]> {
  if (USE_FIXTURES) return (await fixtures()).albums;
  const rows = await db.album.findMany({
    orderBy: { createdAt: "desc" },
    include: { media: { where: { kind: "IMAGE" }, orderBy: { createdAt: "desc" }, take: 60 } },
  });
  return rows
    .map((a) => ({
      id: a.id,
      slug: a.slug,
      title: a.title,
      description: a.description,
      images: a.media.map((m) => toImg(m)).filter((m): m is Img => m !== null),
    }))
    .filter((a) => a.images.length > 0);
}

export async function getGalleryImages(limit = 8): Promise<Img[]> {
  if (USE_FIXTURES) return [];
  const rows = await db.mediaAsset.findMany({
    where: { kind: "IMAGE", albumId: { not: null } },
    orderBy: { createdAt: "desc" },
    take: limit,
  });
  return rows.map((m) => toImg(m)).filter((m): m is Img => m !== null);
}

export const getCmsPage = cache(async (slug: string): Promise<CmsPage | null> => {
  if (USE_FIXTURES) return slug === "ppdb" ? (await fixtures()).ppdbPage : null;
  const r = await db.page.findFirst({
    where: { slug, status: "PUBLISHED", OR: [{ publishedAt: null }, { publishedAt: { lte: new Date() } }] },
  });
  if (!r) return null;
  return { title: r.title, content: r.content, seoTitle: r.seoTitle, seoDescription: r.seoDescription };
});

export async function getHome(): Promise<HomeData> {
  const [posts, events, programs, facilities, achievements, gallery] = await Promise.all([
    getPosts(1, 3),
    getUpcomingEvents(3),
    getPrograms(),
    getFacilities(6),
    getAchievements(3),
    getGalleryImages(8),
  ]);
  return { posts: posts.items, events, programs: programs.slice(0, 6), facilities, achievements, gallery };
}

export async function createContactMessage(input: ContactInput): Promise<void> {
  if (USE_FIXTURES) return;
  await db.contactMessage.create({ data: input });
}