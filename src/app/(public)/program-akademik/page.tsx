import type { Metadata } from "next";
import { ProgramCard } from "@/components/public/cards";
import { EmptyState, PageHero, Section } from "@/components/public/section";
import { getPrograms } from "@/modules/public/data";

export const metadata: Metadata = {
  title: "Program Akademik",
  description: "Program akademik dan kurikulum yang diselenggarakan sekolah.",
  alternates: { canonical: "/program-akademik" },
};

export default async function ProgramAkademikPage() {
  const programs = await getPrograms();
  return (
    <>
      <PageHero
        eyebrow="Akademik"
        title="Program Akademik"
        description="Program pembelajaran yang dirancang untuk mengembangkan potensi setiap peserta didik."
      />
      <Section>
        {programs.length === 0 ? (
          <EmptyState title="Program akademik belum tersedia" description="Informasi program akan segera dipublikasikan." />
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {programs.map((p, i) => (
              <ProgramCard key={p.id} program={p} index={i} />
            ))}
          </div>
        )}
      </Section>
    </>
  );
}