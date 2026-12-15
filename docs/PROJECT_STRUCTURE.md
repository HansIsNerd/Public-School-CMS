# PROJECT_STRUCTURE

```
.
├── docs/                         # Phase 0 documents
├── prisma/
│   ├── schema.prisma
│   ├── migrations/
│   └── seed.ts
├── public/                       # static assets (favicon, fonts)
├── scripts/
│   └── purge.ts                  # npm run job:purge
├── src/
│   ├── app/
│   │   ├── (public)/
│   │   │   ├── layout.tsx        # header, footer, JSON-LD School
│   │   │   ├── page.tsx          # /
│   │   │   ├── profil/
│   │   │   │   ├── page.tsx
│   │   │   │   └── [slug]/page.tsx
│   │   │   ├── berita/
│   │   │   │   ├── page.tsx
│   │   │   │   └── [slug]/page.tsx
│   │   │   ├── agenda/
│   │   │   │   ├── page.tsx
│   │   │   │   └── [slug]/page.tsx
│   │   │   ├── galeri/
│   │   │   │   ├── page.tsx
│   │   │   │   └── [slug]/page.tsx
│   │   │   ├── prestasi/page.tsx
│   │   │   ├── fasilitas/
│   │   │   │   ├── page.tsx
│   │   │   │   └── [slug]/page.tsx
│   │   │   ├── ppdb/page.tsx
│   │   │   └── kontak/page.tsx
│   │   ├── admin/
│   │   │   ├── login/page.tsx
│   │   │   └── (protected)/
│   │   │       ├── layout.tsx    # session + sidebar
│   │   │       ├── page.tsx      # dashboard
│   │   │       ├── berita/
│   │   │       ├── kategori-berita/
│   │   │       ├── halaman/
│   │   │       ├── agenda/
│   │   │       ├── galeri/
│   │   │       ├── prestasi/
│   │   │       ├── fasilitas/
│   │   │       ├── ppdb/
│   │   │       ├── media/
│   │   │       ├── pesan/
│   │   │       ├── profil-sekolah/
│   │   │       ├── pengguna/
│   │   │       ├── audit/
│   │   │       └── akun/
│   │   ├── api/
│   │   │   ├── auth/[...nextauth]/route.ts
│   │   │   ├── health/route.ts
│   │   │   ├── public/contact/route.ts
│   │   │   └── admin/
│   │   │       ├── posts/ pages/ events/ albums/ achievements/ facilities/
│   │   │       ├── post-categories/
│   │   │       ├── school-profile/route.ts
│   │   │       ├── ppdb/route.ts
│   │   │       ├── media/ (route.ts, presign/route.ts, [id]/route.ts)
│   │   │       ├── messages/
│   │   │       ├── users/
│   │   │       ├── audit/route.ts
│   │   │       ├── dashboard/route.ts
│   │   │       └── account/password/route.ts
│   │   ├── sitemap.ts
│   │   ├── robots.ts
│   │   ├── not-found.tsx
│   │   ├── error.tsx
│   │   ├── globals.css
│   │   └── layout.tsx            # root layout, fonts, base metadata
│   ├── modules/
│   │   ├── auth/                 # credentials authorize, password helpers
│   │   ├── users/                # schema.ts service.ts queries.ts
│   │   ├── school-profile/
│   │   ├── pages/
│   │   ├── posts/                # includes categories
│   │   ├── events/
│   │   ├── gallery/
│   │   ├── achievements/
│   │   ├── facilities/
│   │   ├── ppdb/
│   │   ├── contact/
│   │   ├── media/
│   │   └── audit/
│   ├── components/
│   │   ├── ui/                   # shadcn/ui generated
│   │   ├── public/               # Header, Footer, Hero, NewsCard, EventCard, Lightbox, PpdbBanner, ...
│   │   ├── admin/                # Sidebar, DataTable, StatusBadge, MarkdownEditor, MediaPicker, forms
│   │   └── shared/               # Markdown renderer, Pagination, Seo/JsonLd helpers
│   ├── lib/
│   │   ├── auth/                 # auth.ts (Auth.js config), session.ts, permissions.ts
│   │   ├── db.ts                 # Prisma singleton
│   │   ├── env.ts                # zod-validated env
│   │   ├── http.ts               # handle(), envelope helpers, origin check, AppError
│   │   ├── storage.ts            # S3 client, presign, head, delete
│   │   ├── rate-limit.ts         # Postgres-backed limiter
│   │   ├── markdown.ts           # sanitize schema
│   │   ├── slug.ts
│   │   ├── seo.ts                # metadata builders, JSON-LD
│   │   └── utils.ts              # cn(), formatters (date id-ID)
│   ├── types/
│   │   └── next-auth.d.ts
│   └── middleware.ts             # admin session-presence redirect
├── .env.example
├── .eslintrc / eslint.config.mjs
├── components.json               # shadcn/ui
├── Dockerfile
├── next.config.ts                # standalone output, headers, image remotePatterns
├── package.json
├── postcss.config.mjs
├── tailwind.config.ts
└── tsconfig.json                 # "strict": true, "noUncheckedIndexedAccess": true
```

## Module layout (every `src/modules/<name>/`)
```
schema.ts     zod schemas + inferred types for input
service.ts    admin mutations: permission check, ownership rules, transaction, audit, revalidateTag
queries.ts    reads for public pages and admin lists (public functions filter by visibility rule)
```
No repository layer, no DI container.

## Conventions
- Path alias `@/*` → `src/*`.
- File names: `kebab-case` for files, `PascalCase` for components, `camelCase` for functions.
- Server-only modules import `"server-only"`.
- Route Handlers export only HTTP verbs; logic lives in services.
- Every Route Handler is wrapped: `export const POST = handle(async (req) => { ... })`.
- Prisma access only in `modules/*` and `lib/auth`, `lib/rate-limit`, `lib/db`, `prisma/seed.ts`.
- Scripts in `package.json`: `dev`, `build`, `start`, `lint`, `typecheck`, `db:migrate`, `db:deploy`, `db:seed`, `job:purge`.
- `.env.example` mirrors the variable table in ARCHITECTURE.md; real `.env*` files git-ignored.
