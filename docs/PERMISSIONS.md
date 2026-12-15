# PERMISSIONS

Role-based, three fixed roles. No custom roles, no per-record ownership rules except where noted.

## Roles

| Role | Purpose |
|---|---|
| `SUPER_ADMIN` | Owns the system. Manages users. Full access. |
| `ADMIN` | Manages all content, school profile, PPDB, inbox. Cannot manage users. |
| `EDITOR` | Creates and publishes day-to-day content (news, events, gallery, achievements, facilities). Cannot change site-wide settings, pages, or delete published content. |

## Permission format
`resource:action`. Actions: `read`, `create`, `update`, `publish`, `delete`, `manage` (create+update+delete for small resources).

## Matrix

| Permission | SUPER_ADMIN | ADMIN | EDITOR |
|---|:-:|:-:|:-:|
| `dashboard:read` | ✓ | ✓ | ✓ |
| `posts:read` / `create` / `update` / `publish` | ✓ | ✓ | ✓ |
| `posts:delete` | ✓ | ✓ | own drafts only |
| `post-categories:read` | ✓ | ✓ | ✓ |
| `post-categories:manage` | ✓ | ✓ | – |
| `events:read` / `create` / `update` / `publish` | ✓ | ✓ | ✓ |
| `events:delete` | ✓ | ✓ | own drafts only |
| `albums:read` / `create` / `update` / `publish` | ✓ | ✓ | ✓ |
| `albums:delete` | ✓ | ✓ | own drafts only |
| `achievements:read` / `create` / `update` / `publish` | ✓ | ✓ | ✓ |
| `achievements:delete` | ✓ | ✓ | own drafts only |
| `facilities:read` / `create` / `update` / `publish` | ✓ | ✓ | ✓ |
| `facilities:delete` | ✓ | ✓ | own drafts only |
| `pages:read` | ✓ | ✓ | ✓ |
| `pages:create` / `update` / `publish` / `delete` | ✓ | ✓ | – |
| `ppdb:read` | ✓ | ✓ | ✓ |
| `ppdb:update` | ✓ | ✓ | – |
| `school-profile:read` | ✓ | ✓ | ✓ |
| `school-profile:update` | ✓ | ✓ | – |
| `media:read` / `create` / `update` | ✓ | ✓ | ✓ |
| `media:delete` | ✓ | ✓ | own uploads, unreferenced only |
| `messages:read` / `update` / `delete` | ✓ | ✓ | – |
| `audit:read` | ✓ | ✓ | – |
| `users:read` / `manage` | ✓ | – | – |
| `account:update` (own password, name) | ✓ | ✓ | ✓ |

"Own" means `authorId` (content) or `uploadedById` (media) equals the session user.

## Business rules
1. Every request re-reads the user row; `isActive = false` blocks all access immediately.
2. A user cannot change their own role or deactivate themselves.
3. The last active `SUPER_ADMIN` cannot be demoted or deactivated.
4. System pages (`isSystem = true`) cannot be deleted by anyone; slug is immutable.
5. Media referenced by any record cannot be deleted by anyone (`409`).
6. Only `SUPER_ADMIN` can create or modify `SUPER_ADMIN` users.
7. Admin password reset by `SUPER_ADMIN` does not reveal existing hashes; new password min 12 chars.
8. All mutations and logins write an `AuditLog` row.

## Implementation
- Single source of truth: `src/lib/auth/permissions.ts` exports `PERMISSIONS: Record<Role, ReadonlySet<Permission>>` and `can(user, permission, resource?)`.
- Ownership checks (`own drafts only`, `own uploads`) live in the module `service.ts`, not in the permission table.
- UI hides actions the user lacks, but the server is the only enforcement point.
