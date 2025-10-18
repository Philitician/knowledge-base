import { index, integer, pgTable, text, timestamp } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';
import { documentStatusEnum } from './enums';
import { organizations } from './organizations';
import { projects } from './projects';
import { documentTags } from './document-tags';
import { chunks } from './chunks';

export const documents = pgTable(
  'documents',
  {
    id: integer('id').generatedAlwaysAsIdentity().primaryKey(),
    orgId: integer('org_id')
      .notNull()
      .references(() => organizations.id, { onDelete: 'cascade' }),
    projectId: integer('project_id').references(() => projects.id, { onDelete: 'set null' }),
    title: text('title').notNull(),
    description: text('description'),
    sourceUrl: text('source_url'),
    blobPath: text('blob_path'),
    mimeType: text('mime_type'),
    status: documentStatusEnum('status').default('queued').notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true })
      .defaultNow()
      .notNull()
      .$onUpdate(() => new Date()),
  },
  (table) => [
    index('documents_org_id_idx').on(table.orgId),
    index('documents_project_id_idx').on(table.projectId),
    index('documents_org_id_project_id_idx').on(table.orgId, table.projectId),
    index('documents_org_id_status_idx').on(table.orgId, table.status),
  ],
);

export const documentsRelations = relations(documents, ({ one, many }) => ({
  organization: one(organizations, {
    fields: [documents.orgId],
    references: [organizations.id],
  }),
  project: one(projects, {
    fields: [documents.projectId],
    references: [projects.id],
  }),
  tags: many(documentTags),
  chunks: many(chunks),
}));

export type Document = typeof documents.$inferSelect;
export type NewDocument = typeof documents.$inferInsert;
