import {
  boolean,
  jsonb,
  pgTable,
  text,
  timestamp,
  uuid,
} from 'drizzle-orm/pg-core';

export const figmaEvents = pgTable('figma_events', {
  id: uuid('id').primaryKey().defaultRandom(),
  fileKey: text('file_key').notNull(),
  eventType: text('event_type').notNull(),
  triggeredBy: text('triggered_by'),
  pageName: text('page_name'),
  payload: jsonb('payload'),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow(),
  digestedAt: timestamp('digested_at', { withTimezone: true }),
});

export const fileCannelMap = pgTable('file_channel_map', {
  fileKey: text('file_key').primaryKey(),
  projectName: text('project_name').notNull(),
  active: boolean('active').default(true),
});
