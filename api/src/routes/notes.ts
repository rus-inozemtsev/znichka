/**
 * @see https://elysiajs.com/essential/validation.html#file
 * @see https://orm.drizzle.team/docs/insert#on-conflict-do-nothing
 * @see https://orm.drizzle.team/docs/update#update-with-returning
 * @see https://www.postgresql.org/docs/current/functions-binarystring.html
 */
import { and, eq, gt, isNull, lte, or, sql } from "drizzle-orm";
import { Elysia, t } from "elysia";
import { db } from "../db/client";
import { notes } from "../db/schema";
import { userPlugin } from "../user";

/** Number of days during which a note can be opened. */
const LIFETIME_DAYS = 7;

/** Number of minutes that a browser has to receive a note after it was opened. */
const DELIVERY_MINUTES = 15;

/** Largest number of undelivered notes of one user. */
const MAX_ACTIVE_NOTES = 200;

/** Largest total size of the files in undelivered notes of one user, in bytes. */
const MAX_TOTAL_FILE_SIZE = 100 * 1024 * 1024;

/** Largest length of an encrypted text, in characters. */
const MAX_CIPHERTEXT_LENGTH = 64 * 1024;

/** Largest size of the encrypted files of a note with their names, in bytes. */
const MAX_FILE_SIZE = 20 * 1024 * 1024 + 128 * 1024;

/** Random text of 16 bytes in Base64 that is safe in addresses. */
const tokenSchema = t.String({ pattern: "^[A-Za-z0-9_-]{22}$" });
const paramsSchema = t.Object({ id: tokenSchema });
const claimSchema = t.Object({ claim: tokenSchema });

/** Condition that selects notes that have not expired. */
const isActive = gt(notes.expiresAt, sql`now()`);

/** Condition that selects an active note opened by the browser with the given claim. */
function claimedNote(id: string, claim: string) {
  return and(eq(notes.id, id), eq(notes.claim, claim), isActive);
}

/** Deletes the notes whose lifetime is over. */
export async function deleteExpiredNotes(): Promise<void> {
  await db.delete(notes).where(lte(notes.expiresAt, sql`now()`));
}

/**
 * Checks whether a user can save one more note.
 *
 * - counts the active notes of the user and the size of their files
 * - compares both with the limits
 */
async function hasSpace(userId: string, fileSize: number): Promise<boolean> {
  const [used] = await db
    .select({
      count: sql<number>`count(*)::int`,
      size: sql<number>`coalesce(sum(octet_length(${notes.file})), 0)::int`,
    })
    .from(notes)
    .where(and(eq(notes.userId, userId), isActive));
  return (
    used !== undefined &&
    used.count < MAX_ACTIVE_NOTES &&
    used.size + fileSize <= MAX_TOTAL_FILE_SIZE
  );
}

/** Routes of the notes. */
export const noteRoutes = new Elysia({ prefix: "/notes" })
  .use(userPlugin)
  .onAfterHandle(({ set }) => {
    set.headers["cache-control"] = "no-store";
  })
  .post(
    "/",
    async ({ userId, body, status }) => {
      const { id, ciphertext, file } = body;
      if (!(await hasSpace(userId, file?.size ?? 0))) {
        return status(429, { error: "too_many_notes" });
      }
      const [note] = await db
        .insert(notes)
        .values({
          id,
          userId,
          ciphertext,
          file: file && Buffer.from(await file.arrayBuffer()),
          expiresAt: sql`now() + make_interval(days => ${LIFETIME_DAYS}::int)`,
        })
        .onConflictDoNothing()
        .returning({ expiresAt: notes.expiresAt });
      return note ? status(201, note) : status(409, { error: "note_exists" });
    },
    {
      signedIn: true,
      body: t.Object({
        id: tokenSchema,
        ciphertext: t.String({
          pattern: "^[A-Za-z0-9_-]+$",
          maxLength: MAX_CIPHERTEXT_LENGTH,
        }),
        file: t.Optional(t.File({ maxSize: MAX_FILE_SIZE })),
      }),
    },
  )
  .get(
    "/:id",
    async ({ params, status }) => {
      const [note] = await db
        .select({
          expiresAt: notes.expiresAt,
          hasFile: sql<boolean>`${notes.file} is not null`,
        })
        .from(notes)
        .where(and(eq(notes.id, params.id), isNull(notes.claim), isActive));
      return note ?? status(404, { error: "note_not_found" });
    },
    { params: paramsSchema },
  )
  .post(
    "/:id/open",
    async ({ params, body, status }) => {
      const [note] = await db
        .update(notes)
        .set({
          claim: body.claim,
          expiresAt: sql`case when ${notes.claim} is null
            then least(${notes.expiresAt}, now() + make_interval(mins => ${DELIVERY_MINUTES}::int))
            else ${notes.expiresAt} end`,
        })
        .where(
          and(
            eq(notes.id, params.id),
            or(isNull(notes.claim), eq(notes.claim, body.claim)),
            isActive,
          ),
        )
        .returning({
          ciphertext: notes.ciphertext,
          hasFile: sql<boolean>`${notes.file} is not null`,
        });
      return note ?? status(404, { error: "note_not_found" });
    },
    { params: paramsSchema, body: claimSchema },
  )
  .post(
    "/:id/file",
    async ({ params, body, status }) => {
      const [note] = await db
        .select({ file: notes.file })
        .from(notes)
        .where(claimedNote(params.id, body.claim));
      return note?.file
        ? new Response(new Uint8Array(note.file), {
            headers: {
              "content-type": "application/octet-stream",
              "cache-control": "no-store",
            },
          })
        : status(404, { error: "note_not_found" });
    },
    { params: paramsSchema, body: claimSchema },
  )
  .post(
    "/:id/received",
    async ({ params, body, status }) => {
      await db.delete(notes).where(claimedNote(params.id, body.claim));
      return status(204);
    },
    { params: paramsSchema, body: claimSchema },
  );
