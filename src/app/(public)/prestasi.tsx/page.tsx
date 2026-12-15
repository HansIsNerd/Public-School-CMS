import type { Metadata } from "next";
import { AchievementCard } from "@/components/public/cards";
import { EmptyState, PageHero, Section } from "@/components/public/section";
import { getAchievements, type AchievementItem } from "@/modules/public/data";

export const metadata: Metadata = {
  title: "Prestasi",
  description: "Capaian dan penghargaan yang diraih peserta didik dan sekolah.",
  alternates: { canonical: "/prestasi" },
};

export default async function PrestasiPage() {
  const items = await getAchievements();
  const byYear = new Map<number, AchievementItem[]>();
  for (const a of items) byYear.set(a.year, [...(byYear.get(a.year) ?? []), a]);
  const years = [...byYear.keys()].sort((a, b) => b - a);

  return (
    <>
      <PageHero
        eyebrow="Capaian"
        title="Prestasi"
        description="Buah kerja keras peserta didik, guru, dan seluruh warga sekolah."
      />
      <Section>
        {years.length === 0 ? (
          <EmptyState title="Prestasi belum tersedia" description="Daftar prestasi akan segera dipublikasikan." />
        ) : (
          <div className="space-y-16">
            {years.map((year) => (
              <section key={year} aria-labelledby={`tahun-${year}`}>
                <h2 id={`tahun-${year}`} className="font-display mb-6 border-b border-line pb-3 text-3xl font-semibold">
                  {year}
                </h2>
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {byYear.get(year)!.map((a) => (
                    <AchievementCard key={a.id} item={a} />
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}
      </Section>
    </>
  );
}