# Epic P4 — Advanced

## Goals
- Cross-encoder re-ranker; write-path via Apps; versioning and TTLs.

## User Stories
- As a **student**, I get better top-1 quality on ambiguous queries.
- As an **admin**, I can approve proposed memories in ChatGPT.
- As an **admin**, I can set TTLs and version filters that affect retrieval.

## Acceptance Criteria
- Re-ranker improves Hit@1 by >= 5 points on the golden set.
- Write-path is RBAC-gated and audited.
