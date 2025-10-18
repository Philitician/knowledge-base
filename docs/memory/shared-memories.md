# Shared Memories (Proposed → Approved)

**Goal**: let chat suggest useful facts, but require **evidence** and/or **review** before inclusion in shared retrieval.

## Tables

- `memories` — statement, scope, status (`proposed|approved|rejected|deprecated`), confidence, emb/ts
- `memory_evidence` — links to doc spans, URLs, tickets, or chat messages
- `memory_audit` — actor, action, payload, timestamp

## Policy

- Retrieval includes **approved** memories only.
- Proposals must include at least one evidence item; otherwise remain excluded.
- TTLs on project-scoped memories to prevent drift.
