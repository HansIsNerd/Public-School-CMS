import type { Metadata } from "next";
import { Photo } from "@/components/public/photo";
import { RichText } from "@/components/public/rich-text";
import { EmptyState, PageHero, Section, SectionHeading } from "@/components/public/section";
import { getSchool, getStaff } from "@/modules/public/data";
import { formatAddress } from "@/modules/public/site";

export const metadata: Metadata = {
  title: "Profil Sekolah",
  description: "Sejarah, pimpinan, dan tenaga pendidik sekolah.",
  alternates: { canonical: "/profil" },
};

export default async function ProfilPage() {
  const [school, staff] = await Promise.all([getSchool(), getStaff()]);

  if (!school) {
    return (
      <>
        <PageHero title="Profil Sekolah" />
        <Section>
          <EmptyState title="Profil sekolah belum tersedia" description="Konten sedang disiapkan oleh pengelola situs." />
        </Section>
      </>
    );
  }

  const facts: { label: string; value: string }[] = [];
  if (school.principalName) facts.push({ label: "Kepala Sekolah", value: school.principalName });
  if (school.accreditation) facts.push({ label: "Akreditasi", value: school.accreditation });
  if (school.foundedYear) facts.push({ label: "Berdiri sejak", value: String(school.foundedYear) });
  const address = formatAddress(school);
  if (address) facts.push({ label: "Alamat", value: address });

  return (
    <>
      <PageHero eyebrow="Tentang Kami" title="Profil Sekolah" description={school.tagline} image={school.hero} />

      <Section>
        <div className="grid gap-14 lg:grid-cols-[1fr_20rem]">
          <div className="space-y-10">
            {school.description ? <RichText content={school.description} className="text-xl" /> : null}
            {school.history ? (
              <div>
                <h2 className="font-display mb-5 text-3xl font-semibold">Sejarah</h2>
                <RichText content={school.history} />
              </div>
            ) : null}
            {!school.description && !school.history ? (
              <EmptyState title="Uraian profil belum tersedia" />
            ) : null}
          </div>
          {facts.length > 0 ? (
            <aside aria-label="Data singkat sekolah" className="h-fit rounded-3xl border border-line bg-white p-7">
              <dl className="space-y-5">
                {facts.map((f) => (
                  <div key={f.label}>
                    <dt className="text-xs font-semibold uppercase tracking-widest text-mute">{f.label}</dt>
                    <dd className="mt-1 text-lg font-semibold">{f.value}</dd>
                  </div>
                ))}
              </dl>
            </aside>
          ) : null}
        </div>
      </Section>

      {staff.length > 0 ? (
        <Section tone="soft" labelledBy="staf">
          <SectionHeading id="staf" eyebrow="Sumber Daya Manusia" title="Pimpinan & Tenaga Pendidik" />
          <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {staff.map((s) => (
              <li key={s.id}>
                <div className="overflow-hidden rounded-2xl">
                  <Photo image={s.photo} alt={s.name} className="aspect-[3/4] w-full" />
                </div>
                <h3 className="font-display mt-4 text-lg font-semibold leading-snug">{s.name}</h3>
                <p className="text-sm font-semibold text-brand">{s.position}</p>
                {s.bio ? <p className="mt-2 line-clamp-3 text-sm text-mute">{s.bio}</p> : null}
              </li>
            ))}
          </ul>
        </Section>
      ) : null}
    </>
  );
}