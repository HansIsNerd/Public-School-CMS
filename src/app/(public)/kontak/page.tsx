import type { Metadata } from "next";
import { Globe, Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/public/contact-form";
import { PageHero, Section } from "@/components/public/section";
import { getSchool } from "@/modules/public/data";
import { formatAddress, telHref } from "@/modules/public/site";

export const metadata: Metadata = {
  title: "Kontak",
  description: "Hubungi sekolah: alamat, telepon, surel, dan formulir pesan.",
  alternates: { canonical: "/kontak" },
};

export default async function KontakPage() {
  const school = await getSchool();
  const address = school ? formatAddress(school) : null;

  const items: { icon: typeof MapPin; label: string; value: string; href?: string }[] = [];
  if (address) items.push({ icon: MapPin, label: "Alamat", value: address });
  if (school?.phone) items.push({ icon: Phone, label: "Telepon", value: school.phone, href: telHref(school.phone) });
  if (school?.email) items.push({ icon: Mail, label: "Surel", value: school.email, href: `mailto:${school.email}` });
  if (school?.website) items.push({ icon: Globe, label: "Situs web", value: school.website.replace(/^https?:\/\//, "").replace(/\/$/, ""), href: school.website });

  return (
    <>
      <PageHero eyebrow="Hubungi Kami" title="Kontak" description="Kami senang mendengar pertanyaan, saran, dan masukan Anda." />
      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
          <div className="space-y-8">
            {items.length > 0 ? (
              <ul className="space-y-4">
                {items.map(({ icon: Icon, label, value, href }) => (
                  <li key={label} className="flex gap-4 rounded-2xl border border-line bg-white p-5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-soft text-brand">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold uppercase tracking-widest text-mute">{label}</p>
                      {href ? (
                        <a
                          href={href}
                          {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                          className="mt-1 block break-words font-semibold hover:text-brand hover:underline"
                        >
                          {value}
                        </a>
                      ) : (
                        <p className="mt-1 font-semibold">{value}</p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="rounded-2xl border border-dashed border-line bg-white p-6 text-mute">
                Informasi kontak belum tersedia. Silakan gunakan formulir pesan.
              </p>
            )}
            {school?.mapEmbedUrl ? (
              <div className="overflow-hidden rounded-3xl border border-line">
                <iframe
                  src={school.mapEmbedUrl}
                  title={`Peta lokasi ${school.name}`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="aspect-[4/3] w-full"
                />
              </div>
            ) : null}
          </div>
          <div>
            <h2 className="font-display mb-6 text-3xl font-semibold">Kirim Pesan</h2>
            <ContactForm />
          </div>
        </div>
      </Section>
    </>
  );
}