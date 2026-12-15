# REQUIREMENTS

Standalone official profile website for one school. Public site + private CMS admin.

## Scope

In scope: school profile, pages, news, events, gallery, achievements, facilities, PPDB information, contact form, media library, admin users, audit log.

Out of scope: student/teacher/academic management, PPDB applicant registration or data collection, payments, multi-tenancy, multi-language, comments, user-facing accounts, any SKOLA integration.

Deferred (not in v1): staff/teacher directory, site search, RSS, newsletter.

## Decisions fixed in Phase 0

| Topic | Decision |
|---|---|
| Locale | Indonesian (`id`) only. URLs and UI in Indonesian. |
| Rich text | Markdown stored as text, rendered with sanitization. No WYSIWYG dependency. |
| Roles | `SUPER_ADMIN`, `ADMIN`, `EDITOR`. |
| Auth | Auth.js Credentials, JWT session. Authorization re-checked against DB on every admin request. |
| Mutations | REST Route Handlers under `/api/admin`. No Server Actions. |
| Public reads | Server Components call module services directly. No public read API. |
| Public writes | Only `POST /api/public/contact`. |
| PPDB | Information only. Singleton record, no applicant data. |
| Rendering | ISR with tag revalidation on publish, plus 300 s time fallback for scheduled posts. |
| Media | Browser uploads directly to S3 via presigned URL. DB stores metadata. |
| Deployment | Single Docker container + managed PostgreSQL + S3-compatible bucket. |

## Functional requirements

### Public site
- FR-P1 Home: hero, school highlights, latest news, upcoming events, featured achievements, PPDB banner, contact summary.
- FR-P2 Profile pages (history, vision/mission, principal message, organization) from CMS pages.
- FR-P3 News list (paginated, filter by category) and detail.
- FR-P4 Events list (upcoming/past) and detail.
- FR-P5 Gallery albums list and album detail with lightbox.
- FR-P6 Achievements list, filter by year, level, category.
- FR-P7 Facilities list and detail.
- FR-P8 PPDB page: status, schedule, requirements, fee info, brochure download, registration link (external).
- FR-P9 Contact page: address, phone, email, hours, map embed, message form.
- FR-P10 SEO: per-page metadata, Open Graph, `sitemap.xml`, `robots.txt`, JSON-LD (`School`, `Article`, `Event`).
- FR-P11 Only `PUBLISHED` content with `publishedAt <= now` is visible.

### Admin
- FR-A1 Login/logout, session expiry, password change.
- FR-A2 CRUD with draft/publish/archive for pages, posts, events, achievements, facilities, albums.
- FR-A3 Edit school profile, site settings, PPDB info and schedule.
- FR-A4 Media library: upload, list, edit alt text, delete (blocked if referenced).
- FR-A5 Contact inbox: list, mark read, archive, delete.
- FR-A6 User management (super admin): create, change role, deactivate, reset password.
- FR-A7 Audit log of create/update/delete/publish/login events.
- FR-A8 Markdown editor with live preview and image insertion from media library.

## Non-functional requirements

| ID | Requirement |
|---|---|
| NFR-1 Performance | Public pages LCP < 2.5 s on 4G; Lighthouse Performance ≥ 90 mobile. Images served as WebP/AVIF via `next/image`. |
| NFR-2 SEO | Server-rendered HTML, canonical URLs, valid sitemap. Lighthouse SEO ≥ 95. |
| NFR-3 Accessibility | WCAG 2.1 AA: keyboard navigation, contrast, alt text required for content images. |
| NFR-4 Responsive | 360 px to 1920 px. Mobile first. |
| NFR-5 Security | OWASP ASVS L1 baseline. See ARCHITECTURE.md security section. |
| NFR-6 Availability | 99.5% monthly. Public pages remain served from ISR cache if DB is briefly down. |
| NFR-7 Maintainability | TypeScript strict, ESLint, Prettier, module boundaries enforced by folder convention. |
| NFR-8 Data safety | Daily DB backup, 14-day retention. Media bucket versioning on. |
| NFR-9 Privacy | Contact messages retained 12 months then purged. IPs stored hashed only. |
| NFR-10 Observability | Structured JSON logs, `/api/health`, error tracking hook via env (optional). |
| NFR-11 Browser support | Last 2 versions of Chrome, Edge, Safari, Firefox. |

## Constraints
- Next.js App Router, TypeScript strict, Tailwind, shadcn/ui, PostgreSQL, Prisma, Auth.js, S3-compatible storage.
- No mock data in production paths. Seed script creates only the singleton rows, system pages, and the first super admin.
