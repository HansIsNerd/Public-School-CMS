import type { Metadata } from "next";
import { EventRow } from "@/components/public/cards";
import { EmptyState, PageHero, Section } from "@/components/public/section";
import { getPastEvents, getUpcomingEvents } from "@/modules/public/data";

export const metadata: Metadata = {
  title: "Agenda",
  description: "Jadwal kegiatan dan acara sekolah.",
  alternates: { canonical: "/agenda" },
};

export default async function AgendaPage() {
  const [upcoming, past] = await Promise.all([getUpcomingEvents(), getPastEvents()]);

  return (
    <>
      <PageHero eyebrow="Kalender" title="Agenda" description="Kegiatan dan acara sekolah yang akan datang maupun yang telah berlangsung." />
      <Section labelledBy="mendatang">
        <h2 id="mendatang" className="font-display mb-8 text-3xl font-semibold">
          Akan Datang
        </h2>
        {upcoming.length === 0 ? (
          <EmptyState title="Belum ada agenda mendatang" description="Agenda terbaru akan tampil di sini." />
        ) : (
          <div className="grid gap-5 lg:grid-cols-2">
            {upcoming.map((e) => (
              <EventRow key={e.slug} event={e} />
            ))}
          </div>
        )}
      </Section>
      {past.length > 0 ? (
        <Section tone="soft" labelledBy="lalu">
          <h2 id="lalu" className="font-display mb-8 text-3xl font-semibold">
            Telah Berlalu
          </h2>
          <div className="grid gap-5 lg:grid-cols-2">
            {past.map((e) => (
              <EventRow key={e.slug} event={e} />
            ))}
          </div>
        </Section>
      ) : null}
    </>
  );
}