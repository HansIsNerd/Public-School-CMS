import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { PostCard } from "@/components/public/cards";
import { Photo } from "@/components/public/photo";
import { RichText } from "@/components/public/rich-text";
import { Section, SectionHeading } from "@/components/public/section";
import { getPost, getPosts } from "@/modules/public/data";
import { formatDate } from "@/modules/public/site";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return { title: "Berita tidak ditemukan" };
  return {
    title: post.seoTitle ?? post.title,
    description: post.seoDescription ?? post.excerpt ?? undefined,
    alternates: { canonical: `/berita/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.seoTitle ?? post.title,
      description: post.seoDescription ?? post.excerpt ?? undefined,
      publishedTime: post.date.toISOString(),
      images: post.cover ? [post.cover.url] : undefined,
    },
  };
}

export default async function BeritaDetailPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  const related = (await getPosts(1, 3, post.slug)).items;

  return (
    <>
      <article className="container-page animate-rise max-w-4xl py-14 sm:py-20">
        <Link href="/berita" className="inline-flex items-center gap-2 text-sm font-semibold text-brand hover:underline">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Semua berita
        </Link>
        <header className="mt-8">
          <p className="text-sm text-mute">
            <time dateTime={post.date.toISOString()}>{formatDate(post.date)}</time>
            {post.author ? ` · ${post.author}` : ""}
          </p>
          <h1 className="font-display mt-3 text-4xl font-semibold leading-tight sm:text-5xl">{post.title}</h1>
          {post.excerpt ? <p className="mt-5 text-xl leading-relaxed text-mute">{post.excerpt}</p> : null}
        </header>
        {post.cover ? (
          <div className="mt-10 overflow-hidden rounded-3xl">
            <Photo image={post.cover} alt={post.cover.alt ?? post.title} priority className="aspect-[16/9] w-full" />
          </div>
        ) : null}
        <RichText content={post.content} className="mx-auto mt-12 max-w-3xl" />
      </article>

      {related.length > 0 ? (
        <Section tone="white" labelledBy="lainnya">
          <SectionHeading id="lainnya" eyebrow="Baca Juga" title="Berita Lainnya" href="/berita" />
          <div className="grid gap-8 md:grid-cols-3">
            {related.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </Section>
      ) : null}
    </>
  );
}