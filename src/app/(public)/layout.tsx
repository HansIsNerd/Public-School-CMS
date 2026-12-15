import type { Metadata } from "next";
import { SiteFooter } from "@/components/public/site-footer";
import { SiteHeader } from "@/components/public/site-header";
import { getSchoolSafe } from "@/modules/public/data";
import { FALLBACK_NAME } from "@/modules/public/site";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const school = await getSchoolSafe();
  const name = school?.name ?? FALLBACK_NAME;
  return {
    title: {
      default: school?.tagline ? `${name} — ${school.tagline}` : name,
      template: `%s | ${name}`,
    },
    description: school?.description?.replace(/\s+/g, " ").slice(0, 160) ?? `Situs resmi ${name}.`,
    openGraph: {
      siteName: name,
      locale: "id_ID",
      type: "website",
      images: school?.hero ? [school.hero.url] : undefined,
    },
  };
}

export default async function PublicLayout({ children }: { children: React.ReactNode }) {
  const school = await getSchoolSafe();
  return (
    <>
      <a href="#konten" className="skip-link">
        Lewati ke konten utama
      </a>
      <SiteHeader name={school?.name ?? FALLBACK_NAME} logoUrl={school?.logo?.url ?? null} />
      <main id="konten">{children}</main>
      <SiteFooter school={school} />
    </>
  );
}