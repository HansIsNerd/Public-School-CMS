import type { School } from "./data";

export type NavChild = { label: string; href: string; description?: string };
export type NavItem = { label: string; href: string; children?: NavChild[] };

export const FALLBACK_NAME = "Sekolah Kami";
export const PPDB_HREF = "/ppdb";

export const NAV: NavItem[] = [
  { label: "Beranda", href: "/" },
  {
    label: "Profil",
    href: "/profil",
    children: [
      { label: "Profil Sekolah", href: "/profil", description: "Sejarah, pimpinan, dan tenaga pendidik" },
      { label: "Visi & Misi", href: "/visi-misi", description: "Arah dan tujuan sekolah" },
      { label: "Prestasi", href: "/prestasi", description: "Capaian siswa dan sekolah" },
    ],
  },
  {
    label: "Akademik",
    href: "/program-akademik",
    children: [
      { label: "Program Akademik", href: "/program-akademik", description: "Program dan kurikulum unggulan" },
      { label: "Fasilitas", href: "/fasilitas", description: "Sarana belajar dan penunjang" },
    ],
  },
  {
    label: "Informasi",
    href: "/berita",
    children: [
      { label: "Berita & Artikel", href: "/berita", description: "Kabar terbaru dari sekolah" },
      { label: "Agenda", href: "/agenda", description: "Kegiatan dan acara mendatang" },
      { label: "Galeri", href: "/galeri", description: "Dokumentasi foto kegiatan" },
    ],
  },
  { label: "Kontak", href: "/kontak" },
];

const TZ = "Asia/Jakarta";
const dateFmt = new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "long", year: "numeric", timeZone: TZ });
const timeFmt = new Intl.DateTimeFormat("id-ID", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: TZ });
const dayFmt = new Intl.DateTimeFormat("id-ID", { day: "2-digit", timeZone: TZ });
const monthFmt = new Intl.DateTimeFormat("id-ID", { month: "short", timeZone: TZ });

export const formatDate = (d: Date) => dateFmt.format(d);
export const formatTime = (d: Date) => `${timeFmt.format(d).replace(":", ".")} WIB`;
export const dayOf = (d: Date) => dayFmt.format(d);
export const monthOf = (d: Date) => monthFmt.format(d);

export const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, "")}`;

export const initialsOf = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");

export function formatAddress(s: Pick<School, "address" | "city" | "province" | "postalCode">): string | null {
  const parts = [s.address, s.city, s.province, s.postalCode].filter((p): p is string => Boolean(p));
  return parts.length ? parts.join(", ") : null;
}