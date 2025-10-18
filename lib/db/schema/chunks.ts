import { index, integer, jsonb, pgTable, text, timestamp, vector } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';
import { organizations } from './organizations';
import { projects } from './projects';
import { documents } from './documents';

export const chunks = pgTable(
  'chunks',
  {
    id: integer('id').generatedAlwaysAsIdentity().primaryKey(),
    orgId: integer('org_id')
      .notNull()
      .references(() => organizations.id, { onDelete: 'cascade' }),
    projectId: integer('project_id').references(() => projects.id, { onDelete: 'set null' }),
    documentId: integer('document_id')
      .notNull()
      .references(() => documents.id, { onDelete: 'cascade' }),
    ordinal: integer('ordinal').notNull(),
    content: text('content').notNull(),
    embedding: vector('embedding', { dimensions: 1536 }),
    tokenCount: integer('token_count'),
    metadata: jsonb('metadata'),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true })
      .defaultNow()
      .notNull()
      .$onUpdate(() => new Date()),
  },
  (table) => [
    index('chunks_document_id_idx').on(table.documentId),
    index('chunks_org_id_idx').on(table.orgId),
    index('chunks_document_id_ordinal_idx').on(table.documentId, table.ordinal),
  ],
);

export const chunksRelations = relations(chunks, ({ one }) => ({
  organization: one(organizations, {
    fields: [chunks.orgId],
    references: [organizations.id],
  }),
  project: one(projects, {
    fields: [chunks.projectId],
    references: [projects.id],
  }),
  document: one(documents, {
    fields: [chunks.documentId],
    references: [documents.id],
  }),
}));

export type Chunk = typeof chunks.$inferSelect;
export type NewChunk = typeof chunks.$inferInsert;
