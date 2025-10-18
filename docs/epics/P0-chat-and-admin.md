# Epic P0 — Chat & Admin (MVP)

> **Note:** This high-level outline is superseded by the detailed roadmap in `docs/epics/MVP-roadmap.md`. Keep both in sync as stories evolve.

## Goals
- Students can ask questions and receive grounded answers with citations.
- Admins can ingest and manage documents (with tags) at the organization level; project scope is enforced in data model but hidden in UI for MVP.

## User Stories
- As a **student**, I can open a chat in `/orgs/:orgId/chat` (project scoping TBD) and ask questions filtered by tags.
- As a **student**, I see **exact-span citations** and can open the source.
- As an **admin**, I can upload documents, assign tags, and see ingestion status.
- As an **admin**, I can invite members and assign roles.
- As a **system**, I prevent cross-org/project access.

## Acceptance Criteria
- Search latency p95 < 1s; citations include title, section/page, offsets, and applied tags.
- Org members see all org-level documents; project-restricted documents remain hidden until project access ships in the UI.
- Ingestion retries automatically; failures are visible in Admin UI.
- RBAC enforced on all routes and tools.
- Chat UI uses the AI Elements primitives from `/components/ai-elements` and supports streaming responses with inline citations.
