
# Authentication & Authorization

- **better-auth** with Organization plugin for orgs/memberships (roles: admin, viewer).
- **MCP plugin** for machine tokens invoked by ChatGPT App and internal services.
- JWT includes: `sub`, `org_id`, `project_id?`, `roles[]`, `exp`.
- Access defaults: org members inherit viewer rights on all org-level documents; project memberships further grant access to documents where `project_id` matches and are the hook for future project UI.

**API Guards**

- `requireOrgMember('viewer')` for read endpoints.
- `requireOrgMember('admin')` for ingestion and memory approval.
- MCP tools validate service tokens and scope claims.
