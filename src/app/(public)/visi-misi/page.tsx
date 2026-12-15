import type { Metadata } from "next";
import { EmptyState, PageHero, Section } from "@/components/public/section";
import { getSchool } from "@/modules/public/data";

export const metadata: Metadata = {
  title: "Visi & Misi",
  description: "Visi dan misi sekolah sebagai arah pengembangan pendidikan.",
  alternates: { canonical: "/visi-misi" },
};

const clean = (line: string) => line.replace(/^\s*(?:\d+[.)]|[-*•])\s*/, "").trim();

export default async function VisiMisiPage() {
  const school = await getSchool();
  const missions = (school?.mission ?? "")
    .split(/\r?\n/)
    .map(clean)
    .filter(Boolean);

  return (
    <>
      <PageHero eyebrow="Arah Kami" title="Visi & Misi" />
      <Section>
        {!school?.vision && missions.length === 0 ? (
          <EmptyState title="Visi dan misi belum tersedia" description="Konten sedang disiapkan oleh pengelola situs." />
        ) : (
          <div className="grid gap-16 lg:grid-cols-[1fr_1.2fr]">
            {school?.vision ? (
              <section aria-labelledby="visi">
                <p className="eyebrow">Visi</p>
                <h2 id="visi" className="sr-only">
                  Visi
                </h2>
                <blockquote className="font-display mt-6 text-3xl font-semibold leading-snug sm:text-4xl">
                  “{school.vision.trim()}”
                </blockquote>
              </section>
            ) : null}
            {missions.length > 0 ? (
              <section aria-labelledby="misi">
                <p className="eyebrow">Misi</p>
                <h2 id="misi" className="sr-only">
                  Misi
                </h2>
                <ol className="mt-6 space-y-5">
                  {missions.map((m, i) => (
                    <li key={i} className="flex gap-5 rounded-2xl border border-line bg-white p-6">
                      <span className="font-display text-2xl font-semibold text-gold">{String(i + 1).padStart(2, "0")}</span>
                      <p className="text-lg leading-relaxed">{m}</p>
                    </li>
                  ))}
                </ol>
              </section>
            ) : null}
          </div>
        )}
      </Section>
    </>
  );
}