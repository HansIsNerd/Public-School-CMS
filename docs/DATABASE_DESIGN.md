# DATABASE_DESIGN

PostgreSQL 16, Prisma. IDs are `cuid()` strings. All tables have `createdAt` and `updatedAt` unless noted. Auth.js uses JWT, so no `Account`/`Session`/`VerificationToken` tables.

## Enums

| Enum | Values |
|---|---|
| `Role` | `SUPER_ADMIN`, `ADMIN`, `EDITOR` |
| `ContentStatus` | `DRAFT`, `PUBLISHED`, `ARCHIVED` |
| `MediaKind` | `IMAGE`, `DOCUMENT` |
| `AchievementLevel` | `SCHOOL`, `DISTRICT`, `CITY`, `PROVINCE`, `NATIONAL`, `INTERNATIONAL` |
| `AchievementCategory` | `ACADEMIC`, `NON_ACADEMIC`, `SCHOOL` |
| `PpdbStatus` | `CLOSED`, `UPCOMING`, `OPEN` |
| `MessageStatus` | `NEW`, `READ`, `ARCHIVED` |
| `AuditAction` | `CREATE`, `UPDATE`, `DELETE`, `PUBLISH`, `UNPUBLISH`, `LOGIN`, `LOGIN_FAILED`, `PASSWORD_CHANGE` |

## Entities

### User
| Field | Type | Notes |
|---|---|---|
| id | String PK | |
| email | String | unique, lowercase |
| name | String | |
| passwordHash | String | Argon2id |
| role | Role | default `EDITOR` |
| isActive | Boolean | default true |
| lastLoginAt | DateTime? | |

### SchoolProfile (singleton, `id = "singleton"`)
name, shortName, tagline?, description? (Markdown), npsn?, accreditation?, foundedYear?, address, city, province, postalCode?, phone?, email?, whatsapp?, operatingHours?, latitude?, longitude?, mapEmbedUrl?, instagramUrl?, facebookUrl?, youtubeUrl?, tiktokUrl?, principalName?, seoTitle?, seoDescription?, `logoId?` → Media, `heroImageId?` → Media, `principalPhotoId?` → Media, `ogImageId?` → Media.

### Page
| Field | Type | Notes |
|---|---|---|
| slug | String | unique |
| title | String | |
| excerpt | String? | |
| contentMd | String | |
| coverId | String? | → Media |
| status | ContentStatus | default `DRAFT` |
| publishedAt | DateTime? | |
| isSystem | Boolean | default false; undeletable |
| showInNav | Boolean | default true |
| sortOrder | Int | default 0 |
| seoTitle, seoDescription | String? | |
| authorId | String | → User |

### PostCategory
id, name (unique), slug (unique).

### Post
slug (unique), title, excerpt?, contentMd, coverId? → Media, categoryId? → PostCategory (SetNull), status, publishedAt?, isFeatured (default false), seoTitle?, seoDescription?, authorId → User.

### Event
slug (unique), title, descriptionMd, location?, startsAt, endsAt?, coverId? → Media, status, publishedAt?, authorId → User.

### Album
slug (unique), title, description?, coverId? → Media, status, publishedAt?, authorId → User.

### AlbumItem
albumId → Album (Cascade), mediaId → Media (Restrict), caption?, sortOrder. Unique `(albumId, mediaId)`.

### Achievement
title, descriptionMd?, recipientName (free text; no student table), level, category, year (Int), coverId? → Media, status, publishedAt?, authorId → User.

### Facility
slug (unique), name, descriptionMd, coverId? → Media, sortOrder, status, publishedAt?, authorId → User.

### FacilityMedia
facilityId → Facility (Cascade), mediaId → Media (Restrict), caption?, sortOrder. Unique `(facilityId, mediaId)`.

### Media
| Field | Type | Notes |
|---|---|---|
| key | String | unique S3 object key |
| fileName | String | original name |
| mimeType | String | |
| sizeBytes | Int | |
| kind | MediaKind | |
| width, height | Int? | images only |
| altText | String? | required for images used in content (enforced in service) |
| uploadedById | String | → User |

URL is derived: `NEXT_PUBLIC_MEDIA_BASE_URL + "/" + key`.

### PpdbInfo (singleton, `id = "singleton"`)
academicYear, status (PpdbStatus, default `CLOSED`), headline?, descriptionMd?, requirementsMd?, feeInfoMd?, registrationUrl?, contactNote?, `brochureId?` → Media (DOCUMENT).

### PpdbScheduleItem
ppdbId → PpdbInfo (Cascade), label, startsOn (Date), endsOn (Date?), note?, sortOrder.

### ContactMessage
name, email, phone?, subject, message, status (MessageStatus, default `NEW`), ipHash. No `updatedAt` requirement beyond default.

### AuditLog (append-only, no `updatedAt`)
id, userId? → User (SetNull), action (AuditAction), entityType, entityId?, metadata Json?, ipHash?, createdAt.

### RateLimit (no `updatedAt`)
key (PK, e.g. `login:{emailHash}:{ipHash}`), count Int, resetAt DateTime.

## Relationships

```
User 1─* Page, Post, Event, Album, Achievement, Facility, Media (author/uploader)
User 1─* AuditLog (SetNull)
PostCategory 1─* Post
Album 1─* AlbumItem *─1 Media
Facility 1─* FacilityMedia *─1 Media
PpdbInfo 1─* PpdbScheduleItem
Media 1─* (cover/logo/hero/brochure references from Page, Post, Event, Album, Achievement, Facility, SchoolProfile, PpdbInfo)
```

## Referential rules
- `Media` is referenced with `onDelete: Restrict` everywhere. Delete API checks references first and returns `409`.
- `User` deletion is not supported; deactivate instead (`isActive = false`). Author FKs use `Restrict`.
- Child rows (`AlbumItem`, `FacilityMedia`, `PpdbScheduleItem`) cascade from their parent.

## Indexes
| Table | Index |
|---|---|
| Post | `(status, publishedAt DESC)`, `(categoryId, publishedAt DESC)`, `(isFeatured, publishedAt DESC)` |
| Event | `(status, startsAt)` |
| Album | `(status, publishedAt DESC)` |
| Achievement | `(status, year DESC)`, `(level)`, `(category)` |
| Facility | `(status, sortOrder)` |
| Page | `(status, showInNav, sortOrder)` |
| ContactMessage | `(status, createdAt DESC)` |
| AuditLog | `(createdAt DESC)`, `(entityType, entityId)`, `(userId)` |
| RateLimit | `(resetAt)` |
| Media | `(kind, createdAt DESC)` |

## Visibility rule (all public queries)
`status = PUBLISHED AND publishedAt <= now()`. Setting `PUBLISHED` without `publishedAt` sets it to `now()` in the service.

## Data lifecycle
- `ContactMessage` older than 12 months purged by a scheduled job (`npm run job:purge`, invoked by host cron).
- `RateLimit` rows past `resetAt` purged by the same job.
- `AuditLog` retained 24 months.

## Seed data (idempotent)
`SchoolProfile` singleton with placeholder name from `SEED_SCHOOL_NAME` fallback `"Nama Sekolah"`, `PpdbInfo` singleton, system pages (`sejarah`, `visi-misi`, `sambutan-kepala-sekolah`, `struktur-organisasi`) as `DRAFT` with empty content, first `SUPER_ADMIN`.
