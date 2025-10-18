# MCP Routes

MCP Server functionality is exposed via Next.js route handlers using `@vercel/mcp-handler`.

## Implementation

- **Route location**: `/app/api/mcp/[...path]/route.ts`
- **Handler**: Uses `@vercel/mcp-handler` to expose MCP protocol over HTTP/WebSocket
- **Shared logic**: Tool handlers call into shared modules in `/lib/kb-retrieval` and `/lib/db`

## Tools

- `kb.search({ query, scope, k }) → { candidates: Candidate[] }`
- `kb.open({ docId, chunkId, neighbors }) → { passages: Passage[] }`
- `kb.cite({ docId, startByte, endByte }) → { citation: Citation }`
- `kb.listScopes({ user }) → { orgs: Org[], projects: Project[] }`

## Auth

- Use **better-auth** MCP plugin for machine tokens.
- Enforce org/project gates per request using JWT claims.

## Diagram

```mermaid
flowchart LR
  A[Future ChatGPT App] -->|tool.call| B[MCP Route Handlers]
  B -->|queries| C[(Postgres)]
  B -->|blob refs| D[Vercel Blob]
```
