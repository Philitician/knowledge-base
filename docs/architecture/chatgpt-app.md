# ChatGPT App Integration (Future)

Purpose: provide ChatGPT with organization-scoped retrieval tools and a simple Sources UI.

## Implementation Approach (TBD)

Two possible approaches, to be determined when implementing:

1. **Route group within existing Next.js app** — Add a `(chatgpt)` route group for ChatGPT-specific UI/API routes
2. **Separate Next.js app** — Create a standalone app and convert the project to a Turborepo structure

The decision will be made based on:
- Deployment flexibility needs
- Code sharing complexity
- ChatGPT Apps SDK requirements

## Responsibilities

- Authenticate the user (OAuth/OIDC via better-auth).
- Define tools that **proxy** to the MCP routes (calling `/api/mcp/*` endpoints).
- Render a **Sources** panel (citations) and **Scope** switcher (org/project).

## Minimal Flow

```mermaid
sequenceDiagram
  participant U as User (ChatGPT)
  participant APP as ChatGPT App Routes
  participant MCP as MCP Route Handlers

  U->>APP: Question
  APP->>MCP: kb.search + kb.open
  MCP-->>APP: Passages + citations
  APP-->>U: Grounded answer + Sources
```

## Note

This integration is not planned for the immediate roadmap. The core Next.js app with MCP routes will be built first, allowing flexibility in how the ChatGPT integration is later implemented.
