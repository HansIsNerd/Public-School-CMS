# ARCHITECTURE

## Style
Modular monolith. One Next.js app, one PostgreSQL database, one S3 bucket. No microservices, no queues, no cache server.

```
Browser
  ├─ Public pages (RSC, ISR) ──┐
  └─ Admin UI (client + RSC) ──┤
                               ▼
              Route Handlers (/api/admin, /api/public)
                               ▼
                    modules/<domain>/service.ts   ← validation (zod), authorization, audit
                               ▼
                         Prisma ──► PostgreSQL
                    lib/storage ──► S3 (presigned PUT, direct from browser)
```

## Layers and rules
1. `app/` routes: thin. Parse input, call a service, shape the response.
2. `modules/<domain>/`: business logic. Each module owns `schema.ts` (zod), `service.ts` (admin mutations, authorization, audit), `queries.ts` (read functions used by public pages and admin lists).
3. `lib/`: cross-cutting infrastructure (db, auth, storage, http helpers, rate limit, markdown, seo). Never imports from `modules/`.
4. `components/`: UI only. No Prisma, no `lib/db`.
5. Modules may import `lib/` and `modules/media` types. No other cross-module imports.
6. Public pages call `queries.ts` functions directly. They never call `/api`.
7. All admin mutations go through `service.ts`, which calls `requirePermission()` then writes an `AuditLog` row in the same transaction.

## Modules
`auth`, `users`, `school-profile`, `pages`, `posts`, `events`, `gallery`, `achievements`, `facilities`, `ppdb`, `contact`, `media`, `audit`.

## Authentication and authorization
- Auth.js v5, Credentials provider (email + password), JWT session, 8 h max age, `httpOnly`, `secure`, `sameSite=lax` cookie.
- Password hashing: Argon2id via `@node-rs/argon2`.
- `middleware.ts` (edge) only checks that a session token exists for `/admin/*` and redirects to `/admin/login`. It performs no DB access.
- `requireSession()` and `requirePermission(permission)` run in Route Handlers and admin layouts. They load the user from DB, reject if missing or `isActive = false`, and check the role against the matrix in PERMISSIONS.md. Role or deactivation changes therefore apply immediately despite JWT.
- Login rate limit: 5 failed attempts per email+IP per 15 min, stored in `RateLimit` table.

## Rendering and caching
- Public routes: Server Components, `revalidate = 300`, plus `revalidateTag()` after every publish/update/unpublish/delete. Tags: `posts`, `post:{slug}`, `pages`, `events`, `gallery`, `achievements`, `facilities`, `ppdb`, `school`.
- Home, lists and details use these tags.
- Admin routes: `dynamic = "force-dynamic"`, `noindex`.
- Images: `next/image` with remote pattern for the S3/CDN host.

## Media flow
1. Admin UI → `POST /api/admin/media/presign` with `{fileName, mimeType, sizeBytes}`. Server validates type and size, returns `{uploadUrl, key}`.
2. Browser `PUT`s file to S3 with the presigned URL (5 min expiry, content-type and length locked).
3. Browser → `POST /api/admin/media` with `{key, altText}`. Server `HEAD`s the object to confirm size and type, reads image dimensions, creates `Media` row.
4. Delete: refused with `409` if referenced by any record; otherwise deletes row and object.
- Allowed: `image/jpeg`, `image/png`, `image/webp`, `image/avif` (max 5 MB); `application/pdf` (max 10 MB, PPDB brochure only).
- Object keys: `uploads/{yyyy}/{mm}/{cuid}.{ext}`. Original filename kept in DB only.

## Markdown handling
Content stored as Markdown. Rendered with `react-markdown` + `rehype-sanitize` (default schema, images restricted to the media host). Raw HTML is not allowed.

## Dependencies (beyond default stack)
| Package | Reason |
|---|---|
| `zod` | Input validation shared by API and forms |
| `react-hook-form`, `@hookform/resolvers` | Admin forms (shadcn form pattern) |
| `@node-rs/argon2` | Password hashing |
| `@aws-sdk/client-s3`, `@aws-sdk/s3-request-presigner` | S3-compatible storage |
| `react-markdown`, `rehype-sanitize`, `remark-gfm` | Safe Markdown rendering |
| `slugify` | Slug generation |

No state library, no ORM wrapper, no UI kit besides shadcn/ui, no queue, no Redis.

## Error handling
- Services throw `AppError(code, status, message, details?)`.
- Route Handlers wrap with `handle()` from `lib/http`, converting `AppError`, `ZodError`, and Prisma errors (`P2002` → 409, `P2025` → 404) into the standard error envelope. Unknown errors → 500 with generic message, full error logged.
- Public pages: `notFound()` for missing content; `error.tsx` boundary for failures.

## Security requirements
- HTTPS only, HSTS (`max-age=31536000; includeSubDomains`).
- Headers via `next.config.ts`: CSP (self + media host; `frame-src` for the configured map embed host only), `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` restrictive.
- CSRF: mutations require JSON `Content-Type`, `sameSite=lax` cookie, and `Origin` header equal to `NEXT_PUBLIC_SITE_URL` (checked in `lib/http`).
- Input validation with zod on every handler. Output encoded by React; Markdown sanitized.
- Contact form: honeypot field, rate limit 3 per hour per IP hash, max lengths, optional Cloudflare Turnstile via env.
- Map embed URL must match an allow-listed host (`www.google.com/maps/embed`, `www.openstreetmap.org`).
- Secrets only in env. No secrets in client bundle (`NEXT_PUBLIC_` prefix only for non-secrets).
- S3 bucket private for writes; objects readable publicly through bucket policy or CDN. No directory listing.
- Dependency audit in CI (`npm audit --omit=dev`), Dependabot enabled.
- Audit log is append-only at application level (no update/delete endpoint).

## Deployment requirements
- Node.js 22 LTS, `output: "standalone"`, Docker multi-stage image, non-root user.
- PostgreSQL 16, managed or containerized with persistent volume. `prisma migrate deploy` runs at release, not at app start.
- Reverse proxy (Caddy/Nginx/Cloud load balancer) terminating TLS, gzip/brotli, forwarding `X-Forwarded-For`.
- S3-compatible bucket (AWS S3, Cloudflare R2, MinIO) with CORS allowing `PUT` from `NEXT_PUBLIC_SITE_URL`.
- Backups: daily `pg_dump`, 14-day retention, restore test quarterly. Bucket versioning on.
- CI: typecheck, lint, `prisma validate`, build. CD: build image, run migrations, roll out, hit `/api/health`.
- Environments: `development`, `production` (staging optional, same config shape).
- Seed (`prisma db seed`): singleton rows (`SchoolProfile`, `PpdbInfo`), system pages, first `SUPER_ADMIN` from `SEED_ADMIN_EMAIL` / `SEED_ADMIN_PASSWORD`. Idempotent.

## Environment variables

| Name | Scope | Required | Description |
|---|---|---|---|
| `NODE_ENV` | server | yes | `development` / `production` |
| `NEXT_PUBLIC_SITE_URL` | public | yes | Canonical origin, no trailing slash |
| `DATABASE_URL` | server | yes | PostgreSQL connection string |
| `AUTH_SECRET` | server | yes | Auth.js secret, ≥ 32 random bytes |
| `AUTH_URL` | server | prod | Same as site URL |
| `AUTH_TRUST_HOST` | server | behind proxy | `true` |
| `S3_ENDPOINT` | server | non-AWS | S3-compatible endpoint URL |
| `S3_REGION` | server | yes | Region (`auto` for R2) |
| `S3_BUCKET` | server | yes | Bucket name |
| `S3_ACCESS_KEY_ID` | server | yes | Access key |
| `S3_SECRET_ACCESS_KEY` | server | yes | Secret key |
| `S3_FORCE_PATH_STYLE` | server | MinIO | `true` / `false` |
| `NEXT_PUBLIC_MEDIA_BASE_URL` | public | yes | Public base URL for media (CDN or bucket) |
| `TURNSTILE_SECRET_KEY` | server | no | Enables captcha on contact form |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | public | no | Turnstile site key |
| `RATE_LIMIT_SALT` | server | yes | Salt for hashing IPs |
| `SEED_ADMIN_EMAIL` | server | seed only | First super admin email |
| `SEED_ADMIN_PASSWORD` | server | seed only | First super admin password (≥ 12 chars) |
| `SEED_SCHOOL_NAME` | server | seed only | Initial school name (default `Nama Sekolah`) |
| `SENTRY_DSN` | server | no | Error tracking |

Validated at boot in `src/lib/env.ts` with zod; app fails fast on missing required values.

## Conflict resolutions
| Conflict | Resolution |
|---|---|
| JWT session vs instant role revocation | JWT carries only user id; role and `isActive` always read from DB in `requirePermission`. |
| Edge middleware vs Prisma | Middleware checks token presence only; full checks in handlers/layouts. |
| API-first vs RSC direct reads | Public reads are direct service calls; REST is admin + one public write. |
| Rich-text editor vs minimal dependencies | Markdown + sanitization. |
| Scheduled publishing vs static caching | `publishedAt` filter in queries + 300 s revalidate. |
| Per-instance rate limiting | Postgres `RateLimit` table, works with multiple instances. |
| Slug stability vs SEO | Slug locked after first publish. |
| Editors deleting content | Editors cannot delete published content; only admins. |
