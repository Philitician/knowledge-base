# Session Management Specification

## ADDED Requirements

### Requirement: Organization-Based Sessions
The system SHALL associate user sessions with organization context.

#### Scenario: Default organization in session
- **WHEN** a user with multiple organizations signs in
- **THEN** the session includes the user's default organization ID

#### Scenario: Organization switching
- **WHEN** a user switches to a different organization
- **THEN** the session is updated to reflect the new active organization without requiring re-authentication

#### Scenario: Organization access validation
- **WHEN** a session is validated for a protected route
- **THEN** the system verifies the user is a member of the session's active organization

### Requirement: Role-Based Access Control
The system SHALL enforce role-based permissions within organization context.

#### Scenario: Admin role permissions
- **WHEN** a user with admin role in an organization attempts an admin action
- **THEN** the system allows the action (document create/update/delete, member management)

#### Scenario: Viewer role restrictions
- **WHEN** a user with viewer role attempts an admin action
- **THEN** the system denies the action with a 403 Forbidden response

#### Scenario: Role verification in API routes
- **WHEN** an API route requires a specific role
- **THEN** the system provides a requireOrgMember helper that validates role before executing the handler

### Requirement: Session Security
The system SHALL implement security best practices for session management.

#### Scenario: Secure cookie attributes
- **WHEN** a session cookie is set
- **THEN** the cookie has HttpOnly=true, Secure=true (in production), and SameSite=lax attributes

#### Scenario: CSRF protection
- **WHEN** a state-changing request is made
- **THEN** the SameSite=lax attribute provides automatic CSRF protection

#### Scenario: Session IP and user agent tracking
- **WHEN** a session is created
- **THEN** the system records the IP address and user agent for security auditing

### Requirement: Multi-Session Support
The system SHALL allow users to maintain multiple concurrent sessions across devices.

#### Scenario: Multiple device sessions
- **WHEN** a user signs in from multiple devices
- **THEN** each device maintains an independent session with separate session IDs

#### Scenario: Session list for user
- **WHEN** a user views their active sessions
- **THEN** the system displays all active sessions with device info and last activity time

#### Scenario: Revoke specific session
- **WHEN** a user revokes a specific session
- **THEN** that session is invalidated while other sessions remain active

### Requirement: Session Expiration and Refresh
The system SHALL manage session lifecycle with automatic expiration and refresh.

#### Scenario: Session absolute expiration
- **WHEN** a session reaches 7 days of age
- **THEN** the session expires and the user must re-authenticate

#### Scenario: Session sliding expiration
- **WHEN** an authenticated user makes a request within the session lifetime
- **THEN** the session expiration is extended by the sliding window period

#### Scenario: Expired session cleanup
- **WHEN** sessions expire
- **THEN** the system automatically removes expired session records from the database

### Requirement: Server-Side Session Access
The system SHALL provide utilities for accessing sessions in server-side code.

#### Scenario: Session access in API route
- **WHEN** an API route handler needs the current session
- **THEN** auth.api.getSession can be called with Next.js headers to retrieve the session

#### Scenario: Session access in Server Action
- **WHEN** a Server Action needs the current session
- **THEN** auth.api.getSession can be called with Next.js headers to retrieve the session

#### Scenario: No session available
- **WHEN** auth.api.getSession is called without a valid session cookie
- **THEN** the method returns null instead of throwing an error

### Requirement: Organization Membership Validation
The system SHALL validate organization membership for all org-scoped operations.

#### Scenario: Verify user is org member
- **WHEN** a user attempts to access org-scoped data
- **THEN** the system verifies the user has a membership record in org_members table

#### Scenario: Multiple organization membership
- **WHEN** a user is a member of multiple organizations
- **THEN** the system allows the user to access data from any organization they belong to

#### Scenario: Removed from organization
- **WHEN** a user is removed from an organization
- **THEN** all subsequent requests scoped to that organization are denied with 403 Forbidden

### Requirement: Session Data in Database
The system SHALL persist session data in Postgres using Drizzle ORM.

#### Scenario: Session record creation
- **WHEN** a user signs in
- **THEN** a session record is created in the session table with user ID, expiration, IP, and user agent

#### Scenario: Session record query
- **WHEN** the system validates a session cookie
- **THEN** the session record is queried from Postgres using the session ID from the cookie

#### Scenario: Session record cleanup
- **WHEN** a user signs out or a session expires
- **THEN** the corresponding session record is deleted from the database
