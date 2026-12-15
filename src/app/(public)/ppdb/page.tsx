import type { Metadata } from "next";
import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { RichText } from "@/components/public/rich-text";
import { EmptyState, PageHero, Section } from "@/components/public/section";
import { getCmsPage, getSchool } from "@/modules/public/data";
import { telHref } from "@/modules/public/site";

export async function generateMetadata(): Promise<Metadata> {
  const page = await getCmsPage("ppdb");
  return {
    title: page?.seoTitle ?? "Informasi PPDB",
    description: page?.seoDescription ?? "Informasi penerimaan peserta didik baru.",
    alternates: { canonical: "/ppdb" },
  };
}

export default async function PpdbPage() {
  const [page, school] = await Promise.all([getCmsPage("ppdb"), getSchool()]);

  return (
    <>
      <PageHero
        eyebrow="Penerimaan Peserta Didik Baru"
        title={page?.title ?? "Informasi PPDB"}
        description="Informasi resmi pendaftaran peserta didik baru."
      />
      <Section>
        {!page ? (
          <EmptyState
            title="Informasi PPDB belum dipublikasikan"
            description="Silakan hubungi sekolah untuk informasi pendaftaran terbaru."
            action={{ href: "/kontak", label: "Hubungi sekolah" }}
          />
        ) : (
          <div className="grid gap-14 lg:grid-cols-[1fr_20rem]">
            <RichText content={page.content} />
            <aside aria-labelledby="bantuan" className="h-fit rounded-3xl bg-brand-deep p-7 text-white lg:sticky lg:top-28">
              <h2 id="bantuan" className="font-display text-2xl font-semibold">
                Butuh bantuan?
              </h2>
              <p className="mt-3 text-white/75">Hubungi panitia untuk pertanyaan seputar pendaftaran.</p>
              <ul className="mt-6 space-y-3 text-sm">
                {school?.phone ? (
                  <li className="flex items-center gap-3">
                    <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <a href={telHref(school.phone)} className="hover:underline">
                      {school.phone}
                    </a>
                  </li>
                ) : null}
                {school?.email ? (
                  <li className="flex items-center gap-3">
                    <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <a href={`mailto:${school.email}`} className="break-all hover:underline">
                      {school.email}
                    </a>
                  </li>
                ) : null}
              </ul>
              <Link href="/kontak" className="btn btn-gold mt-7 w-full">
                Kirim pertanyaan
              </Link>
            </aside>
          </div>
        )}
      </Section>
    </>
  );
}