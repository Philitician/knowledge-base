# Deployment

## Datastore

- Use **Neon** for Postgres in both **dev** and **prod**. No local Docker required.
- Recommended:
  - **Branch per environment** (`main`, ephemeral branches for PRs).

## Apps

- Deploy each app (`web`, `mcp-app`, `chatgpt-app`) to Vercel.
- Set env vars per environment.
- Protect `mcp-app` with IP allowlists and auth checks.

## Migrations

- Use drizzle kit; run migrations against Neon branch.
- Run ingestion jobs (Inngest) after migrations to backfill indexes.
