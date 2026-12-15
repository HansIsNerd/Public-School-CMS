# API_SPEC

REST over JSON, Next.js Route Handlers. Base path `/api`. Public pages do not use this API for reads (see ARCHITECTURE.md).

## Conventions

- Content type: `application/json` for all bodies except presigned S3 uploads.
- Auth: session cookie from Auth.js. All `/api/admin/*` require a session and the permission listed.
- Mutations (`POST`, `PUT`, `PATCH`, `DELETE`) require `Origin` equal to `NEXT_PUBLIC_SITE_URL`.
- IDs in paths are record ids. Slugs are never used as identifiers in the admin API.
- Dates: ISO 8601 UTC. Dates-only fields: `YYYY-MM-DD`.

### Success envelope
```json
{ "data": {}, "meta": { "page": 1, "pageSize": 20, "total": 134 } }
```
`meta` only on lists.

### Error envelope
```json
{ "error": { "code": "VALIDATION_ERROR", "message": "Input tidak valid", "details": { "title": ["Wajib diisi"] } } }
```

| HTTP | code |
|---|---|
| 400 | `VALIDATION_ERROR`, `BAD_REQUEST` |
| 401 | `UNAUTHENTICATED` |
| 403 | `FORBIDDEN`, `CSRF_REJECTED` |
| 404 | `NOT_FOUND` |
| 409 | `CONFLICT` (duplicate slug, media in use) |
| 413 | `PAYLOAD_TOO_LARGE` |
| 415 | `UNSUPPORTED_MEDIA_TYPE` |
| 429 | `RATE_LIMITED` (with `Retry-After`) |
| 500 | `INTERNAL_ERROR` |

### List query parameters
`page` (default 1), `pageSize` (default 20, max 50), `q` (title search, case-insensitive), `status`, `sort` (`field` or `-field`; allowed fields per resource).

## Auth

| Method | Path | Notes |
|---|---|---|
| `*` | `/api/auth/[...nextauth]` | Auth.js handlers (login, logout, session) |
| `PATCH` | `/api/admin/account/password` | Body `{currentPassword, newPassword}` (min 12 chars). Any role. |

## Public

| Method | Path | Body | Response |
|---|---|---|---|
| `POST` | `/api/public/contact` | `{name, email, phone?, subject, message, website?, turnstileToken?}` | `201 {data:{id}}`. `website` is the honeypot; if non-empty return `201` without storing. Rate limit 3/h per IP hash. |
| `GET` | `/api/health` | none | `200 {data:{status:"ok", db:"up"}}` or `503` |

Limits: name ≤ 100, email ≤ 254, phone ≤ 30, subject ≤ 150, message ≤ 3000.

## Admin resources

Content resources share the same shape. `{res}` ∈ `posts`, `pages`, `events`, `albums`, `achievements`, `facilities`.

| Method | Path | Permission | Notes |
|---|---|---|---|
| `GET` | `/api/admin/{res}` | `{res}:read` | List with query params above |
| `POST` | `/api/admin/{res}` | `{res}:create` | Creates as `DRAFT` unless `status` allowed by `publish` permission |
| `GET` | `/api/admin/{res}/{id}` | `{res}:read` | |
| `PUT` | `/api/admin/{res}/{id}` | `{res}:update` | Full replace of editable fields |
| `POST` | `/api/admin/{res}/{id}/publish` | `{res}:publish` | Sets `PUBLISHED`, `publishedAt` (optional body `{publishedAt}` for scheduling) |
| `POST` | `/api/admin/{res}/{id}/unpublish` | `{res}:publish` | Sets `DRAFT` |
| `POST` | `/api/admin/{res}/{id}/archive` | `{res}:publish` | Sets `ARCHIVED` |
| `DELETE` | `/api/admin/{res}/{id}` | `{res}:delete` | `409` for system pages |

Mutating any content resource calls `revalidateTag` for the affected tags.

### Field schemas (request bodies)

**posts**: `{ title, slug?, excerpt?, contentMd, coverId?, categoryId?, isFeatured?, seoTitle?, seoDescription? }`
**pages**: `{ title, slug?, excerpt?, contentMd, coverId?, showInNav?, sortOrder?, seoTitle?, seoDescription? }`
**events**: `{ title, slug?, descriptionMd, location?, startsAt, endsAt?, coverId? }`
**albums**: `{ title, slug?, description?, coverId?, items: [{ mediaId, caption?, sortOrder }] }`
**achievements**: `{ title, descriptionMd?, recipientName, level, category, year, coverId? }`
**facilities**: `{ name, slug?, descriptionMd, coverId?, sortOrder?, media: [{ mediaId, caption?, sortOrder }] }`

Rules: `title` 1–200; `slug` regex `^[a-z0-9]+(?:-[a-z0-9]+)*$` ≤ 120, auto-generated when omitted, rejected on change after first publish; `contentMd` ≤ 100 000 chars; `year` 1900–current+1; `endsAt ≥ startsAt`.

### Post categories (`ADMIN`)

| Method | Path | Permission |
|---|---|---|
| `GET` | `/api/admin/post-categories` | `post-categories:read` |
| `POST` | `/api/admin/post-categories` | `post-categories:manage` |
| `PUT` | `/api/admin/post-categories/{id}` | `post-categories:manage` |
| `DELETE` | `/api/admin/post-categories/{id}` | `post-categories:manage` |

Body `{ name, slug? }`. Deleting sets `Post.categoryId` to null.

### Singletons

| Method | Path | Permission | Body |
|---|---|---|---|
| `GET` | `/api/admin/school-profile` | `school-profile:read` | |
| `PUT` | `/api/admin/school-profile` | `school-profile:update` | all `SchoolProfile` fields; `mapEmbedUrl` host allow-listed |
| `GET` | `/api/admin/ppdb` | `ppdb:read` | |
| `PUT` | `/api/admin/ppdb` | `ppdb:update` | `PpdbInfo` fields + `schedule: [{label, startsOn, endsOn?, note?, sortOrder}]` (replaces all schedule items) |

### Media

| Method | Path | Permission | Notes |
|---|---|---|---|
| `GET` | `/api/admin/media` | `media:read` | Query `kind`, `q` |
| `POST` | `/api/admin/media/presign` | `media:create` | Body `{fileName, mimeType, sizeBytes}` → `{data:{uploadUrl, key, expiresIn}}` |
| `POST` | `/api/admin/media` | `media:create` | Body `{key, altText?}` → creates row after S3 `HEAD` check |
| `PATCH` | `/api/admin/media/{id}` | `media:update` | Body `{altText}` |
| `DELETE` | `/api/admin/media/{id}` | `media:delete` | `409 CONFLICT` with `details.references` if in use |

### Contact messages

| Method | Path | Permission | Notes |
|---|---|---|---|
| `GET` | `/api/admin/messages` | `messages:read` | Query `status` |
| `GET` | `/api/admin/messages/{id}` | `messages:read` | Marks `NEW` → `READ` |
| `PATCH` | `/api/admin/messages/{id}` | `messages:update` | Body `{status}` |
| `DELETE` | `/api/admin/messages/{id}` | `messages:delete` | |

### Users (`SUPER_ADMIN`)

| Method | Path | Permission | Body |
|---|---|---|---|
| `GET` | `/api/admin/users` | `users:read` | |
| `POST` | `/api/admin/users` | `users:manage` | `{email, name, role, password}` |
| `PATCH` | `/api/admin/users/{id}` | `users:manage` | `{name?, role?, isActive?}` |
| `POST` | `/api/admin/users/{id}/reset-password` | `users:manage` | `{newPassword}` |

Guards: cannot deactivate or demote self; cannot remove the last active `SUPER_ADMIN`. No user delete endpoint.

### Audit and dashboard

| Method | Path | Permission | Notes |
|---|---|---|---|
| `GET` | `/api/admin/audit` | `audit:read` | Query `action`, `entityType`, `userId`, `from`, `to` |
| `GET` | `/api/admin/dashboard` | `dashboard:read` | Counts of drafts per type, unread messages, recent activity |

## Rate limits

| Endpoint | Limit |
|---|---|
| Login | 5 failures / 15 min per email+IP |
| `POST /api/public/contact` | 3 / hour per IP |
| `POST /api/admin/media/presign` | 60 / hour per user |
| Other admin mutations | 300 / hour per user |
