# Data Model (High-Level)

Entities:

- **organizations** — tenants; own projects (future) and govern memberships.
- **users** — account identities.
- **projects** *(future-ready)* — optional scoping within an org; keep schema to unblock later releases.
- **documents** — uploaded or synced sources; always belong to an org and may reference a project (for scoped access).
- **document_tags** — join table linking documents to tags (created manually or AI-suggested).
- **tags** — reusable labels for filtering, governance, and ingestion routing.
- **chunks** — passage units with embeddings and search fields.
- **memories** — approved shared facts/decisions (optional).
- **memory_evidence**, **memory_audit** — provenance and changes.

Access model:
- Org membership grants access to all documents where `project_id IS NULL`.
- Project membership extends access to documents tied to that `project_id`.
- Tags support discovery and governance metadata but do not alter access rights.

## ER Sketch

```mermaid
erDiagram
  ORGANIZATIONS ||--o{ PROJECTS : has
  ORGANIZATIONS ||--o{ DOCUMENTS : owns
  PROJECTS ||--o{ DOCUMENTS : scopes
  DOCUMENTS ||--o{ DOCUMENT_TAGS : labeled
  TAGS ||--o{ DOCUMENT_TAGS : used_for
  DOCUMENTS ||--o{ CHUNKS : splits
  ORGANIZATIONS ||--o{ ORG_MEMBERS : has
  PROJECTS ||--o{ PROJECT_MEMBERS : has
  USERS ||--o{ ORG_MEMBERS : joins
  USERS ||--o{ PROJECT_MEMBERS : joins
```
