# Chat UI (AI Elements)

The in-house chat experience is built with **Vercel AI Elements** layered on top of shadcn/ui. All chat surfaces should import UI primitives from `/components` so that styling, behavior, and accessibility stay consistent.

## Goals
- Deliver a streaming, citation-aware chat that matches the org-scoped document retrieval contract.
- Re-use the same component primitives across different surfaces (desktop, mobile, admin previews).
- Keep AI-specific rendering logic decoupled from transport (MCP / REST) so we can swap providers.

## Component Stack
- `/components/ai-elements/*` wraps AI Elements registry components (via `components.json`) with project defaults (tailwind theme, typography, spacing).
- `Conversation`, `Message`, `Sources`, `PromptInput`, and `Controls` compose the main chat panel.
- `InlineCitation`, `Artifact`, `Tool`, and `Task` components surface structured tool output or MCP metadata.
- `use-stick-to-bottom` keeps the transcript anchored while streaming new tokens.
- shadcn/ui primitives (buttons, dropdowns, tooltips) remain the shell for chat chrome and scaffolding.

## Data Flow
1. The app pulls conversation state from the retrieval client (calling `/lib/kb-retrieval` or MCP routes).
2. Server actions stream responses; the UI renders partial output through the `Response` and `Reasoning` elements.
3. Citations hydrate `Sources` and `InlineCitation` components using offsets returned by `kb.open`.
4. Composer shortcuts (slash commands, scope picker) wrap `PromptInput` and dispatch through the same action pipeline.
- Retrieval augments queries with tag signals automatically (LLM or heuristic expansion); surface suggested tags for transparency but do not require manual selection.

## Implementation Notes
- Import from `/components/ai-elements/...` rather than directly from the registry so that updates flow through our components.
- Keep message shape aligned with the `ai` SDK `Message` interface (`{ id, role, content, annotations? }`); adapters live in `/lib`.
- Extend `PromptInput` mode-switching through shadcn dropdowns—do not fork the AI Element.
- Present tag suggestions as contextual hints (chip list) without making the user pick them; access checks rely solely on active org/project context.
- When adding new rich response blocks, colocate them under `/components/ai-elements/` and export via the barrel file to stay consistent.
