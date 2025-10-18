# Epic P1 — ChatGPT App & Parity

## Goals
- ChatGPT App provides the same retrieval quality as in-house chat.
- Scoped tool calls via MCP with OAuth.

## User Stories
- As a **ChatGPT user**, I can authenticate and select my org/project.
- As a **ChatGPT user**, I receive answers with citations via the Sources panel.
- As a **dev**, I can reuse the same MCP tools from other agents.

## Acceptance Criteria
- Tool calls are authorized; logs include request scope and latency.
- Fallback to web chat for unsupported regions.
