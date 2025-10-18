# Monitoring & Evaluation

- **App**: request latency, error rates, auth failures.
- **Search**: retrieval latency p50/p95, candidate counts, fuse scores.
- **Ingestion**: job success/failure, throughput, backlog depth.
- **Evaluation**: nDCG@10, Hit@1, citation correctness on a golden set.
- **Cost**: DB CPU/IO, egress, model usage.

Emit structured logs (JSON) and wire dashboards accordingly.
