# Ingestion Pipeline

**Goal**: Convert source files into searchable **chunks** with embeddings and metadata.

## Steps

1. Upload or sync source to Vercel Blob.
2. Parse text (PDF/HTML/DOCX), normalize, keep headings.
3. Chunk into ~600–1200 token passages (semantic boundaries).
4. Compute embeddings in batches; write to Postgres (pgvector).
5. Build/update sparse index (pg_search or FTS).
6. Emit ingestion events for UI and auditing.

```mermaid
flowchart LR
 U[Upload/Sync] --> P[Parse + Normalize]
  P --> C[Chunk]
  C --> E[Embed]
  E --> W[Write to Postgres]
  W --> I[Index Sparse Fields]
  C --> T[Suggest Tags]
  T --> W

## Tagging

- Upload forms accept explicit tags from admins.
- The ingestion worker can suggest additional tags (`ai_suggested_tags` column) for review.
- Approved tags are persisted via `document_tags`; suggestions remain pending until accepted.
```
