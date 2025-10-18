# Getting Started (Local Dev)

Prereqs: Node 20+, pnpm, Vercel CLI (optional).

```bash
pnpm i
pnpm build
pnpm dev
```

- Create `.env` in the project root using the keys listed in `operations/environment.md`.
- Use **Neon** for Postgres locally. See `local-dev/neon-setup.md`.
- Run drizzle migrations against your Neon dev branch.
- Install new dependencies with `pnpm add <package>@latest` to track the latest releases (avoid pinning older versions).
