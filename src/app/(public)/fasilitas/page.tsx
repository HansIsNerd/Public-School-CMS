import type { Metadata } from "next";
import { FacilityCard } from "@/components/public/cards";
import { EmptyState, PageHero, Section } from "@/components/public/section";
import { getFacilities } from "@/modules/public/data";

export const metadata: Metadata = {
  title: "Fasilitas",
  description: "Sarana dan prasarana penunjang kegiatan belajar di sekolah.",
  alternates: { canonical: "/fasilitas" },
};

export default async function FasilitasPage() {
  const facilities = await getFacilities();
  return (
    <>
      <PageHero
        eyebrow="Sarana"
        title="Fasilitas"
        description="Lingkungan belajar yang mendukung kenyamanan dan kreativitas peserta didik."
      />
      <Section>
        {facilities.length === 0 ? (
          <EmptyState title="Fasilitas belum tersedia" description="Informasi fasilitas akan segera dipublikasikan." />
        ) : (
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {facilities.map((f) => (
              <FacilityCard key={f.id} facility={f} />
            ))}
          </div>
        )}
      </Section>
    </>
  );
}