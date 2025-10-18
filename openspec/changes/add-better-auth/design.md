# Better-Auth Integration Design

## Context

The knowledge base application requires authentication and authorization to support:
- Multi-tenant architecture with organization-based data isolation
- Role-based access control (admin can manage content, viewer can only read)
- Session management for web app and API access
- Future extensibility for machine tokens (MCP plugin) and external integrations

**Constraints:**
- Must use Neon Postgres (no Docker)
- Must integrate with existing Drizzle schema without breaking changes
- Should leverage existing organizations/org_members table structure
- Must support Next.js 16 with App Router and React Server Components
- Need to maintain compatibility with future ChatGPT app integration

**Stakeholders:**
- End users (need seamless sign-up/sign-in experience)
- Developers (need clear auth patterns and type safety)
- System integrations (MCP server, Inngest workflows need auth context)

## Goals / Non-Goals

**Goals:**
- ✅ Implement secure, production-ready authentication with better-auth
- ✅ Support organization-based multi-tenancy with RBAC (admin, viewer roles)
- ✅ Integrate seamlessly with existing Drizzle schema
- ✅ Provide type-safe auth client and server utilities
- ✅ Protect all app routes with middleware
- ✅ Enable organization creation during sign-up flow
- ✅ Support multiple organizations per user

**Non-Goals:**
- ❌ Social authentication (Google, GitHub) - can be added later via plugins
- ❌ Two-factor authentication - future enhancement
- ❌ Password reset flow - Phase 2 (will use better-auth's built-in support)
- ❌ Email verification - Phase 2
- ❌ Machine tokens for MCP - separate change proposal
- ❌ API key authentication - future requirement

## Decisions

### 1. Auth Framework: Better-Auth vs Next-Auth vs Clerk

**Decision:** Use better-auth with @daveyplate/better-auth-ui for UI components

**Rationale:**
- **Native Drizzle support**: Better-auth has first-class Drizzle adapter, avoiding impedance mismatch
- **Organization plugin**: Built-in organization and team support that maps directly to our existing schema
- **TypeScript-first**: Full type safety across client and server
- **Framework-agnostic**: Can be used in future ChatGPT app if needed
- **No vendor lock-in**: Open-source, database-first approach
- **Plugin ecosystem**: Extensible for future needs (MCP plugin, passkeys, 2FA)
- **Pre-built UI components**: @daveyplate/better-auth-ui provides production-ready shadcn/ui components (SignInCard, SignUpCard, UserButton, etc.)
- **Customizable styling**: Components accept classNames prop for Tailwind CSS customization
- **Faster development**: Avoid building auth forms from scratch while maintaining full control

**Alternatives considered:**
- **Next-Auth (Auth.js)**: More mature but weaker TypeScript support, less aligned with Drizzle
- **Clerk**: SaaS solution, vendor lock-in, higher cost at scale, less control over data
- **Custom auth**: Too much effort, security risks, better-auth provides primitives we'd build anyway

### 2. UI Component Library: better-auth-ui

**Decision:** Use @daveyplate/better-auth-ui for auth-related UI components

**Rationale:**
- **Pre-built shadcn/ui components**: Production-ready SignInCard, SignUpCard, UserButton, SessionsCard, ChangePasswordCard, etc.
- **Tailwind CSS v4 compatible**: Works with our existing Tailwind CSS v4 setup
- **Customizable**: All components accept `classNames` prop for styling customization
- **Consistent with design system**: Built on shadcn/ui, matches our component library
- **Time-saving**: Avoid building complex auth forms from scratch
- **Type-safe**: Full TypeScript support with better-auth integration
- **Maintained**: Active development, part of better-auth ecosystem

**Configuration required:**
```css
/* app/globals.css */
@import "@daveyplate/better-auth-ui/css";
```

**Installation:**
```bash
pnpm add @daveyplate/better-auth-ui@latest
```

**Available components:**
- `SignInCard` - Complete sign-in form with email/password
- `SignUpCard` - Complete sign-up form with validation
- `UserButton` - User menu dropdown with session info
- `SessionsCard` - View and manage active sessions
- `ChangePasswordCard` - Password change form
- `ChangeEmailCard` - Email change form
- `UpdateAvatarCard` - Avatar upload component
- `UpdateUsernameCard` - Username update form
- `TwoFactorCard` - 2FA setup (future use)
- `RedirectToSignIn` - Client-side redirect helper
- `useAuthenticate` - Hook for protected routes

**Why not build custom:**
- Auth UIs have many edge cases (loading states, validation, error handling)
- Security-sensitive forms benefit from battle-tested components
- Faster iteration and consistent UX
- We can always extend or replace specific components if needed

### 3. Database Schema Strategy

**Decision:** Extend existing tables to align with better-auth requirements

**Approach:**
- Use better-auth CLI to generate base schema
- Merge better-auth's user fields into existing `users` table
- Keep existing `organizations` and `org_members` tables, validate compatibility with organization plugin
- Add new tables: `session`, `account`, `verification`
- Use Drizzle migrations to apply changes

**Migration strategy:**
```
Current:
- users (id, email, displayName, avatarUrl, createdAt, updatedAt)
- organizations (id, name, slug, metadata, createdAt, updatedAt)
- org_members (id, orgId, userId, role, createdAt, updatedAt)

After better-auth:
- users (EXTENDED with: emailVerified, image, better-auth metadata)
- organizations (unchanged, already compatible)
- org_members (unchanged, already compatible)
- session (NEW: id, userId, expiresAt, ipAddress, userAgent)
- account (NEW: id, userId, accountId, providerId, accessToken, refreshToken)
- verification (NEW: id, identifier, value, expiresAt)
```

**Why this approach:**
- Preserves existing relationships and data model
- Aligns with better-auth conventions for seamless plugin integration
- Enables future social auth via `account` table
- Supports email verification and password reset via `verification` table

### 4. Organization Plugin Configuration

**Decision:** Use better-auth's organization plugin with custom role mapping

**Configuration:**
```typescript
import { betterAuth } from "better-auth"
import { organization } from "better-auth/plugins"

export const auth = betterAuth({
  database: drizzleAdapter(db, { provider: "pg" }),
  plugins: [
    organization({
      roles: {
        admin: {
          permissions: ["document:create", "document:update", "document:delete", "member:invite", "member:remove"]
        },
        viewer: {
          permissions: ["document:read"]
        }
      }
    })
  ]
})
```

**Role mapping:**
- `admin` - Full control over organization documents and members
- `viewer` - Read-only access to organization documents
- Default role on org creation: `admin` (creator)
- Default role on invitation: `viewer`

### 5. Session Management

**Decision:** Use cookie-based sessions with Next.js middleware

**Session configuration:**
- Cookie name: `better-auth.session`
- HttpOnly: true
- Secure: true (production)
- SameSite: lax
- Max age: 7 days
- Refresh strategy: Automatic on API calls

**Middleware pattern (Next.js 15.2.0+):**
```typescript
export async function middleware(request: NextRequest) {
  const session = await auth.api.getSession({
    headers: await headers()
  })

  if (!session) {
    return NextResponse.redirect(new URL("/sign-in", request.url))
  }

  return NextResponse.next()
}

export const config = {
  runtime: "nodejs",
  matcher: ["/(app)/:path*"] // Protect all app routes
}
```

**Why cookie-based:**
- Works with React Server Components
- No client-side token management complexity
- Automatic CSRF protection with SameSite
- Better performance (no client-side hydration delays)

### 6. Route Organization

**Decision:** Separate authenticated and public routes using Next.js route groups

**Structure:**
```
app/
  (marketing)/          # Public routes (no auth required)
    sign-in/
    sign-up/
    page.tsx            # Landing page
  (app)/                # Protected routes (auth required)
    dashboard/
    documents/
    settings/
    layout.tsx          # Requires session, provides org context
  api/
    auth/
      [...all]/         # better-auth handlers
        route.ts
    mcp/                # Protected with session or machine token
    inngest/            # Protected with webhook signature
```

**Middleware config:**
```typescript
export const config = {
  matcher: [
    "/(app)/:path*",     // All authenticated routes
    "/api/mcp/:path*"    // MCP routes (will support session OR machine token)
  ]
}
```

### 7. Client-Side Auth Patterns

**Decision:** Use React Context + hooks for client auth state with better-auth-ui components

**Implementation:**
```typescript
// lib/auth/client.ts
import { createAuthClient } from "better-auth/client"
import { organizationClient } from "better-auth/client/plugins"

export const authClient = createAuthClient({
  plugins: [organizationClient()]
})

// components/providers/auth-provider.tsx
export function AuthProvider({ children, session }) {
  return (
    <AuthContext.Provider value={{ session }}>
      {children}
    </AuthContext.Provider>
  )
}

// Usage with better-auth-ui components
import { SignInCard, UserButton } from "@daveyplate/better-auth-ui"

function SignInPage() {
  return (
    <SignInCard
      classNames={{
        base: "border shadow-sm",
        header: "bg-background",
        title: "text-2xl font-semibold",
      }}
    />
  )
}

function NavBar() {
  return <UserButton />
}
```

**Server components access:**
```typescript
// Direct access in Server Components
import { auth } from "@/lib/auth"
import { headers } from "next/headers"

export default async function Page() {
  const session = await auth.api.getSession({
    headers: await headers()
  })
  // Use session data
}
```

## Risks / Trade-offs

### Risk: Better-auth is less mature than Next-Auth
- **Mitigation:** Better-auth has strong TypeScript support and active development. The plugin architecture is more flexible for our needs.
- **Trade-off:** Smaller community, but better alignment with our stack (Drizzle, TypeScript)

### Risk: Schema migration could conflict with existing data
- **Mitigation:** Use Drizzle migrations with careful review. Test on development database first. Backup production before migration.
- **Rollback plan:** Keep old schema in migration, can revert if issues arise

### Risk: Middleware performance overhead
- **Mitigation:** Use cookie-based session check (fast), avoid full session fetch in middleware
- **Monitoring:** Track middleware response times, optimize if needed

### Risk: Organization plugin may not support all future requirements
- **Mitigation:** Better-auth is plugin-based, we can create custom plugins if needed
- **Escape hatch:** Direct Drizzle queries for complex organization logic

## Migration Plan

### Phase 1: Setup (Week 1)
1. Install dependencies
2. Generate and review schema
3. Create auth configuration files
4. Set up API routes

### Phase 2: Core Auth (Week 1-2)
1. Run schema migration
2. Configure Tailwind CSS v4 for better-auth-ui (@import statement)
3. Implement sign-up/sign-in pages using SignInCard and SignUpCard
4. Add middleware protection
5. Integrate UserButton component in navigation

### Phase 3: Organization Features (Week 2)
1. Organization creation during sign-up
2. Member invitation system
3. Role-based access guards
4. Organization settings UI using better-auth-ui components (SessionsCard, UpdateAvatarCard, etc.)

### Phase 4: Integration (Week 3)
1. Update document queries with org scoping
2. Add auth context to MCP routes
3. Update Inngest workflows
4. Integration testing

### Phase 5: Hardening (Week 3-4)
1. Add error handling and edge cases
2. Performance optimization
3. Security audit
4. Documentation

### Rollback Strategy
- Keep schema migration reversible
- Use feature flags for gradual rollout
- Maintain backward compatibility for API routes during transition
- Database backup before production deployment

## Open Questions

1. **Email provider for verification/password reset?**
   - Options: Resend, AWS SES, SendGrid
   - Decision deferred to Phase 2 (password reset implementation)

2. **Should we support magic link authentication?**
   - Pros: Better UX, no password to manage
   - Cons: Requires email provider setup
   - **Decision:** Add in Phase 2 via better-auth plugin

3. **How to handle organization deletion?**
   - Need to define: soft delete vs hard delete
   - Need to define: what happens to org documents/members
   - **Decision:** Soft delete with 30-day retention (separate proposal)

4. **Should MCP routes support both session auth AND machine tokens?**
   - **Decision:** Yes, but machine token support in separate proposal (add-mcp-auth-tokens)
