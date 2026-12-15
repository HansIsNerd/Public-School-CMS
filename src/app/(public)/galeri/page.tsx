import type { Metadata } from "next";
import { GalleryGrid } from "@/components/public/gallery-grid";
import { EmptyState, PageHero, Section } from "@/components/public/section";
import { getAlbums } from "@/modules/public/data";

export const metadata: Metadata = {
  title: "Galeri",
  description: "Dokumentasi foto kegiatan sekolah.",
  alternates: { canonical: "/galeri" },
};

export default async function GaleriPage() {
  const albums = await getAlbums();

  return (
    <>
      <PageHero eyebrow="Dokumentasi" title="Galeri" description="Momen-momen berkesan dari kegiatan sekolah." />
      <Section>
        {albums.length === 0 ? (
          <EmptyState title="Galeri belum tersedia" description="Foto kegiatan akan tampil di sini setelah diunggah." />
        ) : (
          <div className="space-y-20">
            {albums.map((a) => (
              <section key={a.id} aria-labelledby={`album-${a.slug}`}>
                <h2 id={`album-${a.slug}`} className="font-display text-3xl font-semibold">
                  {a.title}
                </h2>
                {a.description ? <p className="mt-2 max-w-2xl text-mute">{a.description}</p> : null}
                <div className="mt-8">
                  <GalleryGrid images={a.images} label={a.title} />
                </div>
              </section>
            ))}
          </div>
        )}
      </Section>
    </>
  );
}