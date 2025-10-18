# Add Better-Auth Integration

## Why

The application currently lacks authentication and authorization infrastructure. We need a robust, framework-agnostic auth solution that supports:
- Organization-based multi-tenancy with role-based access control (admin, viewer)
- Session management for both web and API access
- Integration with the existing Drizzle schema and Neon Postgres database
- Future extensibility for machine tokens (MCP plugin) and social auth

Better-auth provides a TypeScript-first auth framework with native Drizzle adapter support, an organization plugin that aligns with our existing schema, and a plugin ecosystem for future requirements.

## What Changes

- **Add better-auth dependencies**: Install `better-auth` and configure with Drizzle adapter for Postgres
- **Extend database schema**: Add auth tables (session, account, verification) and extend existing user/organization tables with better-auth fields
- **Implement auth server**: Create `/lib/auth/index.ts` with better-auth configuration including organization plugin
- **Create auth API routes**: Add `/api/auth/[...all]/route.ts` for auth endpoints (sign-in, sign-up, session management)
- **Add auth client**: Create client-side auth utilities for session management and protected routes
- **Implement middleware**: Add Next.js middleware for route protection and session verification
- **Create auth UI components**: Use @daveyplate/better-auth-ui pre-built components for sign-in, sign-up, and account management (customized with shadcn/ui styling)
- **Update existing schema**: Modify users, organizations, and org_members tables to work with better-auth's organization plugin

## Impact

**Affected specs:**
- `user-auth` (new capability)
- `session-management` (new capability)

**Affected code:**
- `lib/db/schema/` - All schema files will be extended with better-auth fields
- `app/api/` - New auth routes
- `lib/auth/` - New auth configuration and utilities
- `middleware.ts` - New file for route protection
- `app/(app)/` - Protected routes will require session
- `app/(marketing)/` - New sign-in/sign-up pages
- `components/` - New auth-related UI components

**Breaking changes:** None (this is a new feature, but all existing routes will require authentication once implemented)

**Database migrations:** Required - better-auth will add new tables and extend existing ones

**Dependencies:**
- `better-auth` - Core auth framework
- `@better-auth/cli` - CLI for schema generation
- `@daveyplate/better-auth-ui@latest` - Pre-built shadcn/ui auth components
- Existing: `drizzle-orm`, `@neondatabase/serverless` (already installed)
