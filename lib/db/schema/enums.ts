import { pgEnum } from 'drizzle-orm/pg-core';

export const orgRoleEnum = pgEnum('org_role', ['admin', 'viewer']);

export const documentStatusEnum = pgEnum('document_status', [
  'queued',
  'processing',
  'ready',
  'failed',
]);
