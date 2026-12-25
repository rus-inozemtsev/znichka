/**
 * @see https://github.com/drizzle-team/drizzle-orm/releases/tag/0.44.0
 * @see https://bun.sh/docs/runtime/sql#error-handling
 * @see https://www.postgresql.org/docs/current/errcodes-appendix.html
 */
import { SQL } from "bun";
import { DrizzleQueryError } from "drizzle-orm";

/**
 * Writes an error to the log without the values of a database query.
 *
 * - writes the text of a failed query with placeholders and the codes of its error
 * - writes any other error as it is
 */
export function logError(error: unknown): void {
  if (!(error instanceof DrizzleQueryError)) {
    console.error(error);
    return;
  }
  const { query, cause } = error;
  const { code, errno, table, constraint } =
    cause instanceof SQL.PostgresError ? cause : {};
  console.error("Failed query:", {
    query,
    cause: cause?.name,
    code,
    errno,
    table,
    constraint,
  });
}
