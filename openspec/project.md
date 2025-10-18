# Project Context

## Purpose
Enterprise knowledge base system that ingests documents, generates embeddings, and provides AI-powered retrieval with exact-span citations. Serves both an admin UI, custom chat interface, and MCP server integration for external AI assistants.

## Tech Stack
- **Framework**: Next.js 16 (Canary) with Turbopack
- **Language**: TypeScript 5.9
- **Database**: Postgres (Neon) with pgvector and pg_search extensions
- **ORM**: Drizzle ORM
- **Storage**: Vercel Blob (for source documents)
- **Authentication**: better-auth (to be integrated)
- **UI**: React 19, shadcn/ui, Tailwind CSS 4
- **AI/ML**: Vercel AI SDK, embeddings pipeline
- **Background Jobs**: Inngest workflows
- **MCP Integration**: @vercel/mcp-handler

## Project Conventions

### Code Style
- Use TypeScript strict mode
- Prefer functional components and hooks
- Use `clsx` and `tailwind-merge` for className composition
- Follow ESLint rules (Next.js config)
- Run `npm run typecheck` before commits

### Architecture Patterns
- **Modular monolith**: Single Next.js app with clear module boundaries
- **Route groups**: `(marketing)` for public, `(app)` for authenticated
- **API organization**: `/api/mcp/*` for MCP routes, `/api/inngest` for webhooks
- **Library structure**: Organized by domain in `lib/` (auth, db, kb-retrieval, embeddings, ingestion, workflows)
- **Component layers**: `components/ui/` (shadcn primitives), `components/ai-elements/` (Vercel AI components)
- **No Docker required**: Use Neon for both dev and prod databases

### Testing Strategy
[To be defined - placeholder for testing conventions when established]

### Git Workflow
- Main branch: `main`
- Use conventional commits
- Create feature branches for new work
- Separate PRs for proposals vs implementations

## Domain Context

### Knowledge Base Concepts
- **Documents**: Source files (PDF, HTML, etc.) stored in Vercel Blob
- **Chunks**: Processed document segments with embeddings
- **Retrieval Pipeline**: Hybrid search (pgvector + pg_search) → candidate ranking → passage extraction
- **Citations**: Exact-span citations with character offsets
- **Shared Memories**: Proposed → Approved knowledge flow (see docs/memory/)

### User Flows
- **Read Path**: User query → retrieval pipeline → hybrid search → ranked passages → citations
- **Write Path**: Document upload → Inngest workflow → chunking → embedding generation → storage
- **MCP Path**: External AI → MCP routes (`kb.search`, `kb.open`) → retrieval → passages

## Important Constraints
- **No Docker**: All development uses Neon cloud databases
- **Single application**: Not a Turborepo (yet); may split if ChatGPT app requires separation
- **Multi-tenancy**: Must support organization-level data isolation and RBAC
- **Citation accuracy**: Must provide exact character-level spans, not approximate

## External Dependencies
- **Neon**: Postgres database (dev + prod)
- **Vercel Blob**: Document storage
- **Inngest**: Workflow orchestration for async jobs
- **Vercel AI SDK**: AI/ML primitives and chat components
- **better-auth**: (Planned) Authentication with Organizations plugin
