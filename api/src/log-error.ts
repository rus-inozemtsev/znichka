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
 * - writes the text of a failed query with placeholders
 * - writes the codes and the names from an error of the database
 * - writes any other error as it is
 */
export function logError(error: unknown): void {
  const isQueryError = error instanceof DrizzleQueryError;
  const cause = isQueryError ? error.cause : error;
  if (!isQueryError && !(cause instanceof SQL.PostgresError)) {
    console.error(error);
    return;
  }
  const { code, errno, table, column, constraint, routine } =
    cause instanceof SQL.PostgresError ? cause : {};
  console.error("Database query failed:", {
    query: isQueryError ? error.query : undefined,
    cause: cause instanceof Error ? cause.name : undefined,
    code,
    errno,
    table,
    column,
    constraint,
    routine,
  });
}
