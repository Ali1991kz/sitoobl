import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core';
export const content = sqliteTable('content', { id: integer('id').primaryKey(), data: text('data').notNull() });
