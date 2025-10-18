# Quick Start: Better-Auth Integration

This change proposal adds authentication and authorization to the knowledge base using better-auth.

## Installation Command

```bash
pnpm add better-auth @better-auth/cli @daveyplate/better-auth-ui@latest
```

## Tailwind CSS v4 Configuration

Add this to your global CSS file (e.g., `app/globals.css`):

```css
@import "@daveyplate/better-auth-ui/css";
```

## Key Features

### Core Auth
- **Email/password authentication** with better-auth
- **Organization-based multi-tenancy** with RBAC (admin, viewer roles)
- **Session management** using secure HTTP-only cookies
- **Drizzle ORM integration** with Postgres/Neon

### UI Components (from @daveyplate/better-auth-ui)
- `SignInCard` - Complete sign-in form
- `SignUpCard` - Complete sign-up form  
- `UserButton` - User menu dropdown
- `SessionsCard` - Manage active sessions
- `ChangePasswordCard` - Change password
- `ChangeEmailCard` - Change email
- `UpdateAvatarCard` - Update avatar
- `UpdateUsernameCard` - Update username

All components are fully customizable via `classNames` prop with Tailwind CSS.

## Implementation Steps

1. **Install dependencies** (see command above)
2. **Configure Tailwind CSS** (add @import statement)
3. **Run schema generation**: `npx @better-auth/cli generate`
4. **Review and apply migration**: `pnpm db:generate && pnpm db:migrate`
5. **Configure auth server** in `lib/auth/index.ts`
6. **Add API routes** at `app/api/auth/[...all]/route.ts`
7. **Create auth client** in `lib/auth/client.ts`
8. **Add middleware** in `middleware.ts`
9. **Build sign-in/sign-up pages** using better-auth-ui components
10. **Integrate UserButton** in navigation

## Documentation

- Full proposal: `proposal.md`
- Implementation tasks: `tasks.md` (50+ tasks organized in 11 sections)
- Technical design: `design.md` (decisions, architecture, risks, migration plan)
- Spec deltas: `specs/user-auth/spec.md` and `specs/session-management/spec.md`

## Validation

✅ Proposal validated with: `openspec validate add-better-auth --strict`

## Next Steps

1. Review all proposal files
2. Get stakeholder approval
3. Run `/openspec:apply add-better-auth` to start implementation
