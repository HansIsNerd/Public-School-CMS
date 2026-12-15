import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PostCard } from "@/components/public/cards";
import { Pagination } from "@/components/public/pagination";
import { EmptyState, PageHero, Section } from "@/components/public/section";
import { getPosts } from "@/modules/public/data";

export const metadata: Metadata = {
  title: "Berita & Artikel",
  description: "Kabar terbaru, pengumuman, dan artikel dari sekolah.",
  alternates: { canonical: "/berita" },
};

type Props = { searchParams: Promise<{ page?: string }> };

export default async function BeritaPage({ searchParams }: Props) {
  const { page: rawPage } = await searchParams;
  const page = Math.max(1, Number.parseInt(rawPage ?? "1", 10) || 1);
  const data = await getPosts(page, 9);

  if (data.total > 0 && page > data.totalPages) notFound();

  return (
    <>
      <PageHero eyebrow="Informasi" title="Berita & Artikel" description="Ikuti perkembangan terbaru dari lingkungan sekolah kami." />
      <Section>
        {data.items.length === 0 ? (
          <EmptyState title="Belum ada berita" description="Berita dan artikel akan tampil di sini setelah dipublikasikan." />
        ) : (
          <>
            <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
              {data.items.map((p) => (
                <PostCard key={p.slug} post={p} />
              ))}
            </div>
            <Pagination page={data.page} totalPages={data.totalPages} basePath="/berita" />
          </>
        )}
      </Section>
    </>
  );
}