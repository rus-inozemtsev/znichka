/**
 * @see https://orm.drizzle.team/docs/sql-schema-declaration
 * @see https://orm.drizzle.team/docs/indexes-constraints
 */
import { index, pgTable, text, timestamp } from "drizzle-orm/pg-core";

/** Encrypted notes that have not been opened yet. The key of a note is known only to its link. */
export const notes = pgTable(
  "notes",
  {
    id: text("id").primaryKey(),
    userId: text("user_id").notNull(),
    ciphertext: text("ciphertext").notNull(),
    expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
  },
  (table) => [
    index("notes_user_id_idx").on(table.userId),
    index("notes_expires_at_idx").on(table.expiresAt),
  ],
);
