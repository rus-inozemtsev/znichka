/**
 * @see https://elysiajs.com/essential/plugin.html
 * @see https://elysiajs.com/blog/elysia-20#error-handling
 */
import { sql } from "drizzle-orm";
import {
  Elysia,
  ElysiaStatus,
  NotFound,
  ParseError,
  ValidationError,
} from "elysia";
import { autoHead } from "elysia/auto-head";
import { db } from "./db/client";
import { logError } from "./log-error";
import { noteRoutes } from "./routes/notes";

/** Status of a request whose content type the service does not read. */
const UNSUPPORTED_MEDIA_TYPE = 415;

/**
 * Tells whether an error means that the request has a wrong format.
 *
 * - recognizes a body that does not match the schema or cannot be read
 * - recognizes a content type that the service does not read
 */
function isInvalidRequest(error: unknown): boolean {
  return (
    error instanceof ValidationError ||
    error instanceof ParseError ||
    (error instanceof ElysiaStatus && error.status === UNSUPPORTED_MEDIA_TYPE)
  );
}

/** HTTP application of the service. */
export const app = new Elysia()
  .use(autoHead())
  .onError(({ error, status }) => {
    if (isInvalidRequest(error)) {
      return status(422, { error: "invalid_request" });
    }
    if (error instanceof NotFound) {
      return status(404, { error: "not_found" });
    }
    logError(error);
    return status(500, { error: "internal" });
  })
  .get("/health", async () => {
    await db.execute(sql`select 1`);
    return { status: "ok" };
  })
  .group("/api", (api) => api.use(noteRoutes));
