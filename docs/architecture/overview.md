# Architecture Overview

The system is a single Next.js application with a modular structure:

- **Next.js App** — Admin UI, Custom Chat, and Inngest endpoints in a unified application.
- **MCP Routes** — MCP Server exposing `kb.*` tools via Next.js route handlers (using `@vercel/mcp-handler`).
- **ChatGPT Integration** — Future ChatGPT App integration (to be determined: either as route group within this app or separate app if needed, at which point this may become a Turborepo).
- **Shared Code** — Modular code organization: database schema (drizzle), auth (better-auth), retrieval pipeline, ingestion, UI components, etc.
- **Chat UI** — Built with Vercel AI Elements and shadcn/ui primitives. See `architecture/chat-ui.md`.

## Project Structure

```text
app/
  (marketing)/        # Public landing pages
  (app)/              # Authenticated application
  api/
    mcp/              # MCP route handlers
    inngest/          # Inngest webhook endpoints
lib/
  auth/               # better-auth configuration
  db/                 # Database schema (drizzle)
  kb-retrieval/       # Retrieval pipeline
  embeddings/         # Embedding generation
  ingestion/          # Document ingestion
  workflows/          # Inngest workflows
components/
  ui/                 # shadcn/ui components
  ai-elements/        # Vercel AI SDK components
```

## Data Flow (Read Path)

```mermaid
sequenceDiagram
  participant User
  participant App as Next.js App
  participant MCP as MCP Routes (/api/mcp/*)
  participant DB as Postgres (pgvector + pg_search)

  User->>App: Ask a question
  alt In-house chat
    App->>DB: Direct retrieval pipeline → candidates
    App->>DB: Fetch passages with offsets
  else Future ChatGPT App integration
    App->>MCP: kb.search / kb.open
    MCP->>DB: hybrid retrieval + fetch spans
    DB-->>MCP: passages
    MCP-->>App: passages + citations
  end
  App-->>User: Answer with exact-span citations
```

## Storage

- **Vercel Blob** — Canonical source files (PDF, HTML, etc.).
- **Postgres (Neon)** — Documents, chunks, embeddings, and metadata. **No Docker** is required; use Neon for both dev and prod.
