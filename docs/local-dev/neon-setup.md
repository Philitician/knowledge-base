# Neon Setup (Dev & Prod)

We use **Neon** for all environments (no local Docker).

## Steps

1. Create a Neon project and a **dev branch** (e.g., `dev`).
2. Create a **database** in each branch (`appdb`).
3. Set `DATABASE_URL` in `.env` to the dev branch connection string.
4. Configure drizzle kit with a **shadow DB** (Neon supports branching for this).
   - `drizzle.config.ts` reads `DATABASE_URL`, so ensure the values are present in your `.env`.
5. Run migrations:
   ```bash
   pnpm drizzle:generate
   pnpm drizzle:migrate
   ```
6. (Optional) Create a **read replica** for heavier search load.

## Notes

- Branch per environment: `dev`, `staging`, `prod`. Use PR branches for ephemeral testing.
- Ensure the `vector` extension and (optionally) `pg_search` are enabled in each branch.
