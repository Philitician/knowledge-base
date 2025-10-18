# Implementation Tasks

## 1. Dependencies and Configuration
- [ ] 1.1 Install better-auth and @better-auth/cli packages
- [ ] 1.2 Install @daveyplate/better-auth-ui@latest for pre-built UI components
- [ ] 1.3 Configure Tailwind CSS v4 for better-auth-ui (add @import to global CSS)
- [ ] 1.4 Verify database schema compatibility with better-auth requirements
- [ ] 1.5 Configure better-auth with Drizzle adapter for Postgres

## 2. Database Schema Updates
- [ ] 2.1 Generate better-auth schema using CLI (`npx @better-auth/cli generate`)
- [ ] 2.2 Review generated schema and merge with existing tables
- [ ] 2.3 Update user table to include better-auth required fields (emailVerified, image, etc.)
- [ ] 2.4 Ensure organizations and org_members tables are compatible with organization plugin
- [ ] 2.5 Create and run Drizzle migration for schema changes
- [ ] 2.6 Verify schema in Neon database using `pnpm db:studio`

## 3. Server-Side Auth Implementation
- [ ] 3.1 Create `lib/auth/index.ts` with betterAuth configuration
- [ ] 3.2 Configure organization plugin with role definitions (admin, viewer)
- [ ] 3.3 Set up email/password authentication provider
- [ ] 3.4 Configure session management settings
- [ ] 3.5 Create auth API route handler at `app/api/auth/[...all]/route.ts`

## 4. Client-Side Auth Setup
- [ ] 4.1 Create `lib/auth/client.ts` with createAuthClient configuration
- [ ] 4.2 Add organization client plugin for org management
- [ ] 4.3 Create auth hooks for React components (`useSession`, `useAuth`)
- [ ] 4.4 Add auth utilities for protected components

## 5. Middleware and Route Protection
- [ ] 5.1 Create `middleware.ts` for Next.js route protection
- [ ] 5.2 Configure protected routes (app routes require auth, marketing routes public)
- [ ] 5.3 Add session verification using auth.api.getSession
- [ ] 5.4 Implement redirect logic for unauthenticated users
- [ ] 5.5 Test middleware with both authenticated and unauthenticated requests

## 6. Authentication UI Components
- [ ] 6.1 Create sign-in page using SignInCard from @daveyplate/better-auth-ui at `app/(marketing)/sign-in/page.tsx`
- [ ] 6.2 Create sign-up page using SignUpCard from @daveyplate/better-auth-ui at `app/(marketing)/sign-up/page.tsx`
- [ ] 6.3 Customize SignInCard and SignUpCard styling with classNames prop to match project theme
- [ ] 6.4 Integrate organization creation flow in sign-up (may need custom extension)
- [ ] 6.5 Add form validation and error handling using better-auth-ui's built-in features
- [ ] 6.6 Create user menu using UserButton component from @daveyplate/better-auth-ui
- [ ] 6.7 Add SessionsCard component for viewing/managing active sessions
- [ ] 6.8 Implement ChangePasswordCard and ChangeEmailCard for account settings
- [ ] 6.9 Add UpdateAvatarCard and UpdateUsernameCard for profile management

## 7. Organization Management
- [ ] 7.1 Create organization creation flow during sign-up
- [ ] 7.2 Implement organization member invitation system
- [ ] 7.3 Build organization settings page with member management
- [ ] 7.4 Add role-based access control guards (requireOrgMember helpers)
- [ ] 7.5 Implement organization context provider for org-scoped data

## 8. Session Management
- [ ] 8.1 Configure session cookie settings (name, security, expiration)
- [ ] 8.2 Implement session refresh logic
- [ ] 8.3 Add server-side session helpers for API routes
- [ ] 8.4 Test session persistence across page refreshes
- [ ] 8.5 Verify session cleanup on sign-out

## 9. Integration with Existing Features
- [ ] 9.1 Update document ingestion to use authenticated user context
- [ ] 9.2 Add org_id scoping to all database queries
- [ ] 9.3 Update MCP routes to support authenticated requests
- [ ] 9.4 Ensure retrieval pipeline respects organization boundaries
- [ ] 9.5 Add user/org metadata to Inngest workflow context

## 10. Testing and Validation
- [ ] 10.1 Test complete sign-up flow (create user + organization)
- [ ] 10.2 Test sign-in with valid and invalid credentials
- [ ] 10.3 Verify organization role enforcement (admin vs viewer)
- [ ] 10.4 Test session persistence and refresh
- [ ] 10.5 Verify middleware protects all app routes
- [ ] 10.6 Test organization member invitations
- [ ] 10.7 Validate multi-organization support (user in multiple orgs)
- [ ] 10.8 Run typecheck to ensure no TypeScript errors
- [ ] 10.9 Test in both development and production builds

## 11. Documentation
- [ ] 11.1 Update README with auth setup instructions
- [ ] 11.2 Document environment variables required (.env.example)
- [ ] 11.3 Add migration guide to docs/operations/auth-authorization.md
- [ ] 11.4 Document role-based access patterns for developers
