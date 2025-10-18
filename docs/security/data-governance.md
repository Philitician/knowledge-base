# Data Governance

- **PII/Secrets**: redact at ingestion; never store in memories.
- **Provenance**: keep checksum, source URL, and byte offsets per chunk.
- **Retention**: define TTLs for transient data and logs.
- **Egress**: keep ChatGPT/App tool calls minimal; return only necessary spans.
