# Phase 2 — the client portal

**Do not build any of this now.** §13 is explicit: if you are building auth,
dashboards or file management in this pass, you have drifted. The v1 win is a
hero that hooks, a site that proves, one WhatsApp tap, and one excellent form.

This document exists so that when the portal is justified, it drops in without a
rewrite.

## What it will be

Magic-link login, a project timeline, versioned deliverable downloads,
review-and-comment on cuts, and invoices.

## What v1 already did to make that possible

- **Stable ids.** `briefs.id` is a UUID, not a sequence, so it can be exposed in
  a URL without leaking volume.
- **A status column.** `briefs.status` is already the state machine's home
  (`new` → `scoping` → `proposed` → `won` / `lost`).
- **Contact identity separated from the brief.** `whatsappNumber` and `email`
  are on the row rather than embedded in free text, so a future `clients` table
  can key against them without parsing.
- **Files already out of the database.** Attachments are object-storage keys in
  `fileUrls`, behind signed URLs. Deliverables use the same storage and the same
  signing helper (`src/lib/storage.ts`).
- **Routes kept clear.** `/admin/*` is disallowed in `robots.txt` and noindexed.
  A portal at `/client/*` inherits that pattern without touching the public site.

## The shape when it comes

```
clients          id, name, whatsappNumber, email, createdAt
projects         id, clientId, briefId?, name, status, canonLockedAt
deliverables     id, projectId, version, storageKey, kind, publishedAt
comments         id, deliverableId, authorType, body, timecodeSeconds, createdAt
invoices         id, projectId, amount, currency, issuedAt, paidAt
magic_links      token, clientId, expiresAt, usedAt
```

Auth: signed, single-use, short-expiry magic links delivered **on WhatsApp**,
not email — the channel rule holds for clients too.

## What would justify building it

Not a feature request. Two signals together:

1. More than a handful of concurrent projects, where "which cut is current" is
   costing real time on WhatsApp.
2. A client asking for it, rather than us assuming they want it.

Until then, a shared link and a WhatsApp thread beat a portal nobody logs into.
