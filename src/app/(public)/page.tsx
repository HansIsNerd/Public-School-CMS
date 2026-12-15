import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AchievementCard, EventRow, FacilityCard, PostCard, ProgramCard } from "@/components/public/cards";
import { Photo } from "@/components/public/photo";
import { EmptyState, Section, SectionHeading } from "@/components/public/section";
import { getHome, getSchool } from "@/modules/public/data";
import { PPDB_HREF } from "@/modules/public/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default async function HomePage() {
  const [school, home] = await Promise.all([getSchool(), getHome()]);

  if (!school) {
    return (
      <Section>
        <EmptyState
          title="Profil sekolah belum tersedia"
          description="Konten sedang disiapkan oleh pengelola situs."
          action={{ href: "/kontak", label: "Hubungi kami" }}
        />
      </Section>
    );
  }

  const facts: { label: string; value: string }[] = [];
  if (school.accreditation) facts.push({ label: "Akreditasi", value: school.accreditation });
  if (school.foundedYear) facts.push({ label: "Berdiri sejak", value: String(school.foundedYear) });
  if (school.principalName) facts.push({ label: "Kepala Sekolah", value: school.principalName });

  const aboutImage = home.gallery[0] ?? home.facilities.find((f) => f.image)?.image ?? school.hero ?? null;

  return (
    <>
      <section className="dark-zone relative isolate overflow-hidden bg-brand-deep text-white">
        <Photo image={school.hero} priority className="absolute inset-0 -z-20 h-full w-full" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0b2145] via-[#0b2145]/80 to-transparent" />
        <div className="container-page animate-rise flex min-h-[78svh] flex-col justify-center py-24">
          <p className="eyebrow text-gold">{school.name}</p>
          <h1 className="font-display mt-5 max-w-3xl text-4xl font-semibold leading-[1.1] sm:text-6xl lg:text-7xl">
            {school.tagline ?? school.name}
          </h1>
          {school.description ? (
            <p className="mt-6 line-clamp-3 max-w-xl text-lg leading-relaxed text-white/85">{school.description}</p>
          ) : null}
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href={PPDB_HREF} className="btn btn-gold">
              Info PPDB <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link href="/profil" className="btn btn-outline">
              Kenali sekolah kami
            </Link>
          </div>
        </div>
      </section>

      {facts.length > 0 ? (
        <div className="container-page relative z-10 -mt-10">
          <dl className="grid divide-y divide-[var(--sch-line)] rounded-2xl bg-white shadow-xl ring-1 ring-black/5 sm:grid-flow-col sm:auto-cols-fr sm:divide-x sm:divide-y-0">
            {facts.map((f) => (
              <div key={f.label} className="px-6 py-6">
                <dt className="text-xs font-semibold uppercase tracking-widest text-mute">{f.label}</dt>
                <dd className="font-display mt-1 text-2xl font-semibold text-brand">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      ) : null}

      <Section labelledBy="tentang">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="overflow-hidden rounded-3xl">
            <Photo image={aboutImage} className="aspect-[4/3] w-full" />
          </div>
          <div>
            <p className="eyebrow">Tentang Kami</p>
            <h2 id="tentang" className="font-display mt-3 text-3xl font-semibold leading-tight sm:text-4xl">
              Selamat datang di {school.name}
            </h2>
            {school.description ? (
              <p className="mt-5 line-clamp-6 whitespace-pre-line text-lg leading-relaxed text-mute">{school.description}</p>
            ) : null}
            <Link href="/profil" className="btn btn-primary mt-8">
              Selengkapnya <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </Section>

      {home.programs.length > 0 ? (
        <Section tone="soft" labelledBy="program">
          <SectionHeading id="program" eyebrow="Akademik" title="Program Akademik" href="/program-akademik" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {home.programs.map((p, i) => (
              <ProgramCard key={p.id} program={p} index={i} />
            ))}
          </div>
        </Section>
      ) : null}

      <section className="dark-zone bg-gold py-14 text-brand-deep">
        <div className="container-page flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 className="font-display text-3xl font-semibold sm:text-4xl">Penerimaan Peserta Didik Baru</h2>
            <p className="mt-2 max-w-xl text-lg">Pelajari informasi pendaftaran dan hubungi panitia untuk pertanyaan Anda.</p>
          </div>
          <Link href={PPDB_HREF} className="btn btn-primary shrink-0">
            Lihat informasi PPDB <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {home.facilities.length > 0 ? (
        <Section labelledBy="fasilitas">
          <SectionHeading id="fasilitas" eyebrow="Sarana" title="Fasilitas Sekolah" href="/fasilitas" />
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {home.facilities.map((f) => (
              <FacilityCard key={f.id} facility={f} />
            ))}
          </div>
        </Section>
      ) : null}

      {home.posts.length > 0 ? (
        <Section tone="white" labelledBy="berita">
          <SectionHeading id="berita" eyebrow="Kabar Terbaru" title="Berita & Artikel" href="/berita" />
          <div className="grid gap-8 md:grid-cols-3">
            {home.posts.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </Section>
      ) : null}

      {home.events.length > 0 ? (
        <Section labelledBy="agenda">
          <SectionHeading id="agenda" eyebrow="Kalender" title="Agenda Mendatang" href="/agenda" />
          <div className="grid gap-5 lg:grid-cols-3">
            {home.events.map((e) => (
              <EventRow key={e.slug} event={e} />
            ))}
          </div>
        </Section>
      ) : null}

      {home.achievements.length > 0 ? (
        <Section tone="soft" labelledBy="prestasi">
          <SectionHeading id="prestasi" eyebrow="Capaian" title="Prestasi Terbaru" href="/prestasi" />
          <div className="grid gap-6 md:grid-cols-3">
            {home.achievements.map((a) => (
              <AchievementCard key={a.id} item={a} />
            ))}
          </div>
        </Section>
      ) : null}

      {home.gallery.length > 0 ? (
        <Section labelledBy="galeri">
          <SectionHeading id="galeri" eyebrow="Dokumentasi" title="Galeri Kegiatan" href="/galeri" />
          <ul className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {home.gallery.slice(0, 8).map((img) => (
              <li key={img.id} className="overflow-hidden rounded-xl">
                <Link href="/galeri" aria-label={`Lihat galeri: ${img.alt ?? "foto kegiatan"}`}>
                  <Photo image={img} className="aspect-square w-full transition-transform duration-500 hover:scale-105" />
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      <section className="dark-zone bg-brand-deep py-20 text-white">
        <div className="container-page text-center">
          <h2 className="font-display mx-auto max-w-2xl text-3xl font-semibold sm:text-4xl">
            Ada pertanyaan tentang {school.shortName ?? school.name}?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-white/75">Tim kami siap membantu Anda.</p>
          <Link href="/kontak" className="btn btn-gold mt-8">
            Hubungi kami
          </Link>
        </div>
      </section>
    </>
  );
}