/**
 * @see https://orm.drizzle.team/docs/sql-schema-declaration
 * @see https://orm.drizzle.team/docs/indexes-constraints
 * @see https://orm.drizzle.team/docs/custom-types
 */
import {
  customType,
  index,
  pgTable,
  text,
  timestamp,
} from "drizzle-orm/pg-core";

/** Column with binary data. */
const bytea = customType<{ data: Buffer }>({ dataType: () => "bytea" });

/**
 * Encrypted notes that have not been delivered yet. The key of a note is known only to its link.
 * The claim is the random text of the browser that opened the note.
 */
export const notes = pgTable(
  "notes",
  {
    id: text("id").primaryKey(),
    userId: text("user_id").notNull(),
    ciphertext: text("ciphertext").notNull(),
    file: bytea("file"),
    claim: text("claim"),
    expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
  },
  (table) => [
    index("notes_user_id_idx").on(table.userId),
    index("notes_expires_at_idx").on(table.expiresAt),
  ],
);
