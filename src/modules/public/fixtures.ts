import type {
  AchievementItem,
  AlbumItem,
  CmsPage,
  EventItem,
  FacilityItem,
  PostDetail,
  PostItem,
  ProgramItem,
  School,
  StaffItem,
} from "./data";

// DEV ONLY — dimuat dinamis hanya jika NODE_ENV !== "production" dan DEV_FIXTURES=true.

const DAY = 86_400_000;
const at = (offsetDays: number, hour = 8) => {
  const d = new Date(Date.now() + offsetDays * DAY);
  d.setHours(hour, 0, 0, 0);
  return d;
};

export const school: School = {
  name: "Sekolah Contoh [DEV]",
  shortName: "Sekolah Contoh",
  tagline: "Membangun Generasi Cerdas, Berkarakter, dan Berprestasi",
  description:
    "Ini adalah data contoh untuk pengembangan antarmuka. Ganti dengan konten asli melalui basis data.\n\nSekolah berkomitmen menyediakan lingkungan belajar yang aman, inspiratif, dan berorientasi pada pengembangan potensi setiap peserta didik.",
  history: "## Awal Berdiri\n\nTeks sejarah contoh untuk keperluan pengembangan.\n\n## Perkembangan\n\nTeks perkembangan sekolah contoh.",
  vision: "Menjadi sekolah unggul yang melahirkan lulusan berkarakter dan berdaya saing.",
  mission:
    "1. Menyelenggarakan pembelajaran yang bermutu dan menyenangkan.\n2. Menumbuhkan karakter dan budi pekerti luhur.\n3. Mengembangkan prestasi akademik dan non-akademik.\n4. Menjalin kemitraan dengan orang tua dan masyarakat.",
  principalName: "Nama Kepala Sekolah",
  accreditation: "A",
  foundedYear: 1985,
  address: "Jl. Contoh No. 1",
  city: "Kota Contoh",
  province: "Provinsi Contoh",
  postalCode: "12345",
  phone: "(021) 000-0000",
  email: "info@sekolah-contoh.test",
  website: "https://sekolah-contoh.test/",
  mapEmbedUrl: null,
  socials: [],
  logo: null,
  hero: null,
};

export const programs: ProgramItem[] = [
  { id: "p1", slug: "ipa", name: "Program IPA", description: "Penguatan sains, matematika, dan riset sederhana." },
  { id: "p2", slug: "ips", name: "Program IPS", description: "Kajian sosial, ekonomi, dan kewarganegaraan." },
  { id: "p3", slug: "bahasa", name: "Program Bahasa", description: "Kemampuan bahasa dan budaya lintas negara." },
];

export const facilities: FacilityItem[] = [
  { id: "f1", name: "Laboratorium Sains", description: "Peralatan praktik untuk fisika, kimia, dan biologi.", image: null },
  { id: "f2", name: "Perpustakaan", description: "Koleksi buku dan ruang baca yang nyaman.", image: null },
  { id: "f3", name: "Laboratorium Komputer", description: "Perangkat komputer untuk pembelajaran digital.", image: null },
  { id: "f4", name: "Lapangan Olahraga", description: "Area olahraga untuk kegiatan jasmani dan ekstrakurikuler.", image: null },
];

export const achievements: AchievementItem[] = [
  { id: "a1", title: "Juara 1 Olimpiade Sains", description: "Tingkat kabupaten/kota.", year: 2025, level: "Kabupaten/Kota", image: null },
  { id: "a2", title: "Juara 2 Lomba Debat Bahasa", description: null, year: 2025, level: "Provinsi", image: null },
  { id: "a3", title: "Sekolah Adiwiyata", description: "Penghargaan lingkungan sekolah.", year: 2024, level: "Nasional", image: null },
];

export const staff: StaffItem[] = [
  { id: "s1", name: "Nama Kepala Sekolah", position: "Kepala Sekolah", bio: null, photo: null },
  { id: "s2", name: "Nama Wakil Kurikulum", position: "Wakil Kepala Sekolah Bidang Kurikulum", bio: null, photo: null },
  { id: "s3", name: "Nama Wakil Kesiswaan", position: "Wakil Kepala Sekolah Bidang Kesiswaan", bio: null, photo: null },
];

const base = (i: number): PostItem => ({
  slug: `berita-contoh-${i}`,
  title: `Berita Contoh ${i}: Kegiatan Sekolah Pekan Ini`,
  excerpt: "Ringkasan singkat berita contoh untuk keperluan pengembangan tampilan.",
  date: at(-i * 3),
  cover: null,
  author: "Redaksi Sekolah",
});

export const posts: PostItem[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(base);

export const postDetails: PostDetail[] = posts.map((p) => ({
  ...p,
  content:
    "Paragraf pembuka berita contoh. Konten ini hanya tersedia pada mode pengembangan.\n\n## Subjudul Contoh\n\nIsi berita contoh dengan beberapa kalimat untuk menguji tipografi dan tata letak artikel.\n\n- Poin pertama\n- Poin kedua\n- Poin ketiga",
  seoTitle: null,
  seoDescription: null,
}));

export const upcomingEvents: EventItem[] = [
  { slug: "rapat-orang-tua", title: "Pertemuan Orang Tua dan Wali", description: "Pembahasan program semester.", location: "Aula Sekolah", startsAt: at(5, 9), endsAt: at(5, 12) },
  { slug: "pentas-seni", title: "Pentas Seni Tahunan", description: null, location: "Lapangan Utama", startsAt: at(14, 13), endsAt: null },
  { slug: "pekan-olahraga", title: "Pekan Olahraga Sekolah", description: "Pertandingan antarkelas.", location: "Lapangan Olahraga", startsAt: at(30, 7), endsAt: at(32, 15) },
];

export const pastEvents: EventItem[] = [
  { slug: "upacara-hut", title: "Upacara Peringatan Hari Besar", description: null, location: "Lapangan Utama", startsAt: at(-20, 7), endsAt: null },
];

export const albums: AlbumItem[] = [];

export const ppdbPage: CmsPage = {
  title: "Informasi PPDB",
  content:
    "## Informasi Pendaftaran\n\nKonten contoh halaman PPDB (mode pengembangan). Isi dengan jadwal, syarat, dan alur pendaftaran melalui halaman dengan slug ppdb.\n\n- Syarat contoh pertama\n- Syarat contoh kedua",
  seoTitle: null,
  seoDescription: null,
};