# MVP Roadmap — Web App

Scope: deliver a multi-tenant document intelligence platform with org-level administration, retrieval chat, and marketing entry point. Sequencing prioritizes schema/auth foundation before product features.

## Shared Assumptions
- Auth: **better-auth** with Organization plugin; creators become `admin` for the org they register.
- Roles: `admin` manage org metadata, members, documents, and tags; `viewer` consume documents.
- Access: org members see all org-level documents; project members see documents scoped to their projects in addition to org-level ones.
- Data: Implement schema in **drizzle-orm** with org-level functionality first; keep project tables ready but UI/backend feature-gated. Documents always belong to an org and may reference a project.
- Tags: Persist reusable tags plus document-tag joins; ingestion can auto-suggest tags but admins control final labeling.
- Routing: Next.js `(marketing)` route group for public landing; `(app)` route group behind auth for chat + admin surfaces.
- Chat UI: Build with shadcn/ui components and Vercel AI SDK v5 streaming patterns, organizing AI Elements (Conversation, PromptInput, Sources) in `/components/ai-elements`.

---

## Epic A — Foundations (Data Model & Auth)
**Goal:** establish tenant-aware persistence and authentication so subsequent features follow the same contracts.

- **Story A1 — Define core schema in drizzle**
  - Acceptance
    - Tables for `organizations`, `users`, `org_members`, `projects`, `documents`, `document_tags`, `tags`, `chunks` exist with indexes for org/project scope.
    - Foreign keys enforce cascading deletes only where intentional (e.g., dropping an org removes dependent document/tag records).
    - Metadata columns include `created_at`, `updated_at`, role enums, and tag slugs with type-safe TS exports.
- **Story A2 — Implement better-auth flows**
  - Acceptance
    - Users can sign up/sign in via email/password or provider (stub acceptable) and land in `(app)` when authenticated.
    - Creating an org assigns caller as `admin` and records membership row.
    - Session token includes `org_id` + role when context is selected; session refresh keeps claims current.
- **Story A3 — Org context selector**
  - Acceptance
    - Authenticated users with multiple orgs can switch active org; selection persists in session/cookies.
    - Unauthorized org access returns 403 and hides data.

## Epic B — Admin (Org-Level)
**Goal:** allow admins to configure org settings, manage members, and curate the organization’s document library.

- **Story B1 — Org overview dashboard**
  - Acceptance
    - `(app)/orgs/:orgId` shows org metadata, member count, document count, tag breakdown, and quick actions gated by role.
- **Story B2 — Membership management**
  - Acceptance
    - Admins can invite via email, assign role (`admin` or `viewer`), and resend/cancel invites.
    - Non-admins cannot see invite controls; audit log records inviter, invitee, timestamp.
- **Story B3 — Document & tag management**
  - Acceptance
    - Admins can upload or register documents, assign existing tags, and create new tags inline.
    - List view filters by tag, ingestion status, and role-based actions.
    - Project column is present (nullable) but disabled in UI until project functionality ships.
- **Story B4 — Tag governance**
  - Acceptance
    - Admins can rename or merge tags; history records who changed what and when.
    - AI-suggested tags from ingestion surface as pending; admins approve or reject in UI.

## Epic C — Chat Experience
**Goal:** deliver grounded chat within the `(app)` group reusing AI Elements.

- **Story C1 — Chat shell**
  - Acceptance
    - `(app)/chat` layout renders Conversation, Message, Sources using components from `/components/ai-elements`.
    - Scope switcher shows current org; project selector hidden/disabled until project support ships.
- **Story C2 — Retrieval-backed responses**
  - Acceptance
    - Chat route calls server action (Vercel AI SDK v5 `streamText`) wired to MCP client or direct service that performs hybrid search.
    - Responses stream tokens and display inline citations referencing documents with byte offsets and tag context.
    - Retrieval query enforces org/project access before applying tag filters.
- **Story C3 — Session history (MVP)**
  - Acceptance
    - Persist latest N interactions per user/org; users can revisit and continue conversation.
    - Clearing history affects only user’s view; admin actions unaffected.

## Epic D — Ingestion (Manual First)
**Goal:** let admins populate the document library manually, using Inngest for async vector sync.

- **Story D1 — File upload & queueing**
  - Acceptance
    - Admin chooses target org document library entry (or creates new), uploads supported file types (PDF, markdown), and sees queued status.
    - Metadata stored in `documents`; files go to blob storage (Vercel Blob or placeholder); default tags captured from UI.
- **Story D2 — Inngest pipeline**
  - Acceptance
    - Upload triggers Inngest handler that chunks content, generates embeddings, and writes to `chunks`.
    - Handler can suggest tags based on content; suggestions stored as pending tag associations for admin review.
    - Status updates emit (`queued`, `processing`, `ready`, `failed`) recorded on document row.
- **Story D3 — Admin monitoring UI**
  - Acceptance
    - Dashboard shows document list with status filter, tag filter, and retry button.
    - Errors display reason; retries enqueue new Inngest run.

## Epic E — Marketing Landing
**Goal:** provide public entry with “Get Started” CTA leading into auth.

- **Story E1 — Route separation**
  - Acceptance
    - `(marketing)/page.tsx` serves landing content; `(app)/layout.tsx` handles authenticated shell.
    - Default route `/` serves marketing while `/app` (or `/orgs/...`) requires auth.
- **Story E2 — CTA to auth**
  - Acceptance
    - Landing includes hero copy and `Get Started` button.
    - Clicking CTA initiates better-auth sign-in; on success, user is redirected to `(app)` with org selector (create-or-select flow).
- **Story E3 — Basic telemetry hooks (optional)**
  - Acceptance
    - Track CTA clicks and sign-up conversion (stub logging acceptable for MVP).

---

## Suggested Sequence
1. Epic A (schema/auth) — unblock everything else.
2. Epic B (org admin) — minimal org setup and document/tag management.
3. Epic C (chat) — consumption of org documents once data exists.
4. Epic D (ingestion) — populate document corpus with manual uploads and processing.
5. Epic E (marketing) — wrap with entry funnel once app flows are usable.

Each epic should translate into individual GitHub issues (one per story) with feature branches. Ensure backend logic is modular (organized in `/lib`) so the chat, admin UI, MCP routes, and future ChatGPT integration can reuse logic consistently.
