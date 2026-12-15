import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import type { School } from "@/modules/public/data";
import { FALLBACK_NAME, NAV, PPDB_HREF, formatAddress, telHref } from "@/modules/public/site";

const links = [
  ...NAV.flatMap((i) => (i.children ? i.children.map((c) => ({ label: c.label, href: c.href })) : [{ label: i.label, href: i.href }])),
  { label: "Info PPDB", href: PPDB_HREF },
];

export function SiteFooter({ school }: { school: School | null }) {
  const name = school?.name ?? FALLBACK_NAME;
  const address = school ? formatAddress(school) : null;

  return (
    <footer className="dark-zone bg-brand-deep text-white">
      <div className="container-page grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <p className="font-display text-2xl font-semibold">{name}</p>
          {school?.tagline ? <p className="mt-3 max-w-sm text-white/70">{school.tagline}</p> : null}
          {school && school.socials.length > 0 ? (
            <ul className="mt-6 flex flex-wrap gap-3">
              {school.socials.map((s) => (
                <li key={s.url}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-white/30 px-4 py-2 text-sm hover:bg-white/10"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        <nav aria-label="Tautan cepat">
          <p className="eyebrow text-gold">Tautan Cepat</p>
          <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 text-white/80">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-white hover:underline">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="eyebrow text-gold">Kontak</p>
          <ul className="mt-5 space-y-4 text-white/80">
            {address ? (
              <li className="flex gap-3">
                <MapPin className="mt-1 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{address}</span>
              </li>
            ) : null}
            {school?.phone ? (
              <li className="flex gap-3">
                <Phone className="mt-1 h-4 w-4 shrink-0" aria-hidden="true" />
                <a href={telHref(school.phone)} className="hover:text-white hover:underline">
                  {school.phone}
                </a>
              </li>
            ) : null}
            {school?.email ? (
              <li className="flex gap-3">
                <Mail className="mt-1 h-4 w-4 shrink-0" aria-hidden="true" />
                <a href={`mailto:${school.email}`} className="break-all hover:text-white hover:underline">
                  {school.email}
                </a>
              </li>
            ) : null}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="container-page py-6 text-sm text-white/60">
          © {new Date().getFullYear()} {name}. Seluruh hak cipta dilindungi.
        </p>
      </div>
    </footer>
  );
}