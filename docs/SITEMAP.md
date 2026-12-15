# SITEMAP

## Public routes

| Route | Page | Source |
|---|---|---|
| `/` | Beranda | SchoolProfile, Post, Event, Achievement, PpdbInfo |
| `/profil` | Profil index (links to profile pages) | Page (`showInNav`) |
| `/profil/[slug]` | Sejarah, Visi & Misi, Sambutan Kepala Sekolah, Struktur Organisasi, custom | Page |
| `/berita` | News list. Query: `?kategori=slug&halaman=n` | Post |
| `/berita/[slug]` | News detail | Post |
| `/agenda` | Events list. Query: `?tampil=mendatang\|lalu&halaman=n` | Event |
| `/agenda/[slug]` | Event detail | Event |
| `/galeri` | Album list | Album |
| `/galeri/[slug]` | Album detail | Album, AlbumItem |
| `/prestasi` | Achievements. Query: `?tahun=&tingkat=&kategori=` | Achievement |
| `/fasilitas` | Facilities list | Facility |
| `/fasilitas/[slug]` | Facility detail | Facility, FacilityMedia |
| `/ppdb` | PPDB information | PpdbInfo, PpdbScheduleItem |
| `/kontak` | Contact info + form | SchoolProfile, ContactMessage |
| `/sitemap.xml` | Generated | all published slugs |
| `/robots.txt` | Generated | disallows `/admin`, `/api` |
| `not-found` | 404 | static |
| `error` | 500 | static |

### Primary navigation
Beranda · Profil (dropdown from `Page.showInNav`) · Berita · Agenda · Galeri · Prestasi · Fasilitas · PPDB · Kontak

### Footer
School name, address, phone, email, social links, quick links, copyright.

## Admin routes (noindex, auth required except login)

| Route | Screen | Min role |
|---|---|---|
| `/admin/login` | Login | public |
| `/admin` | Dashboard (counts, drafts, unread messages) | EDITOR |
| `/admin/berita` | Posts list | EDITOR |
| `/admin/berita/baru` | Create post | EDITOR |
| `/admin/berita/[id]` | Edit post | EDITOR |
| `/admin/kategori-berita` | Post categories | ADMIN |
| `/admin/halaman` (+ `/baru`, `/[id]`) | Pages | ADMIN |
| `/admin/agenda` (+ `/baru`, `/[id]`) | Events | EDITOR |
| `/admin/galeri` (+ `/baru`, `/[id]`) | Albums | EDITOR |
| `/admin/prestasi` (+ `/baru`, `/[id]`) | Achievements | EDITOR |
| `/admin/fasilitas` (+ `/baru`, `/[id]`) | Facilities | EDITOR |
| `/admin/ppdb` | PPDB info + schedule | ADMIN |
| `/admin/media` | Media library | EDITOR |
| `/admin/pesan` | Contact inbox | ADMIN |
| `/admin/profil-sekolah` | School profile + SEO defaults | ADMIN |
| `/admin/pengguna` | Users | SUPER_ADMIN |
| `/admin/audit` | Audit log | ADMIN |
| `/admin/akun` | Own account, change password | EDITOR |

## URL rules
- Slugs: lowercase `a-z0-9-`, unique per content type, max 120 chars, generated from title, editable until first publish, then locked.
- System pages (`isSystem = true`) cannot be deleted and their slug cannot change.
- Trailing slashes removed. Canonical URL uses `NEXT_PUBLIC_SITE_URL`.
- Draft/archived content returns 404 publicly.
