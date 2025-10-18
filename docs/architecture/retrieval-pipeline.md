# Retrieval Pipeline

Objective: **coding-agent crispness** with precise, auditable citations.

## Steps

1. **Prefilter** by scope (org_id, optional project_id, locale, version).
2. **Hybrid candidates**:
   - **Sparse**: `pg_search` (BM25/phrases/typo-tolerance) top-N.
   - **Dense**: `pgvector` (HNSW cosine) top-M.
   - **Fuse**: Reciprocal Rank Fusion (RRF) or weighted sum.
3. **(Optional) Re-rank** with a small cross-encoder; reduce to K=5–10.
4. **Open**: fetch top chunk and neighbors; return text + byte offsets + heading + page.
5. **Compose**: LLM answers **only** from passages; include citations.

## Diagram

```mermaid
flowchart LR
  Q[Query + Scope] --> F[Prefilter]
  F --> S[Sparse Search
pg_search]
  F --> V[Vector Search
pgvector HNSW]
  S --> U[Union + Fusion]
  V --> U
  U --> O[Open Passages
+ neighbors]
  O --> A[Answer + Citations]
```

## Indexing Notes

- **Chunks**: ~600–1200 tokens aligned to headings.
- Include the **heading** in the embedded text.
- Store tag arrays alongside chunk metadata. Tags do not grant access; use them to boost scoring or provide transparency chips to the UI rather than hard filter results unless explicitly requested by admins.
- **HNSW**: tune `m` (16–32) and `ef_search` for latency.
- **pg_search**: enable phrase/proximity and highlighting as needed.
