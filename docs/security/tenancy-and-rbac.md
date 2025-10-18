# Tenancy & RBAC

- All requests include `org_id` (and optional `project_id`) claims.
- SQL must filter **before** retrieval: `FROM documents WHERE org_id = $1 AND (project_id IS NULL OR project_id = $2)`.
- Tag filters refine results but **never** bypass scope checks; tags are metadata only.
- Roles: `admin > viewer`.
- Access: org members can see all org-level documents; project members see project-restricted documents plus org-level ones.
- MCP: service tokens map to limited scopes (read-only by default).
