/**
 * @see https://elysiajs.com/essential/validation.html
 * @see https://orm.drizzle.team/docs/insert#on-conflict-do-nothing
 * @see https://orm.drizzle.team/docs/delete#delete-with-return
 */
import { and, eq, gt, lte, sql } from "drizzle-orm";
import { Elysia, t } from "elysia";
import { db } from "../db/client";
import { notes } from "../db/schema";
import { userPlugin } from "../user";

/** Number of days during which a note can be opened. */
const LIFETIME_DAYS = 7;

/** Largest number of unopened notes of one user. */
const MAX_ACTIVE_NOTES = 200;

/** Largest length of an encrypted note, in characters. */
const MAX_CIPHERTEXT_LENGTH = 64 * 1024;

const idSchema = t.String({ pattern: "^[A-Za-z0-9_-]{22}$" });
const paramsSchema = t.Object({ id: idSchema });

/** Condition that selects a note that has not expired. */
function activeNote(id: string) {
  return and(eq(notes.id, id), gt(notes.expiresAt, sql`now()`));
}

/** Deletes the notes whose lifetime is over. */
export async function deleteExpiredNotes(): Promise<void> {
  await db.delete(notes).where(lte(notes.expiresAt, sql`now()`));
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
      const count = await db.$count(
        notes,
        and(eq(notes.userId, userId), gt(notes.expiresAt, sql`now()`)),
      );
      if (count >= MAX_ACTIVE_NOTES) {
        return status(429, { error: "too_many_notes" });
      }
      const [note] = await db
        .insert(notes)
        .values({
          ...body,
          userId,
          expiresAt: sql`now() + make_interval(days => ${LIFETIME_DAYS}::int)`,
        })
        .onConflictDoNothing()
        .returning({ expiresAt: notes.expiresAt });
      return note ? status(201, note) : status(409, { error: "note_exists" });
    },
    {
      signedIn: true,
      body: t.Object({
        id: idSchema,
        ciphertext: t.String({
          pattern: "^[A-Za-z0-9_-]+$",
          maxLength: MAX_CIPHERTEXT_LENGTH,
        }),
      }),
    },
  )
  .get(
    "/:id",
    async ({ params, status }) => {
      const [note] = await db
        .select({ expiresAt: notes.expiresAt })
        .from(notes)
        .where(activeNote(params.id));
      return note ?? status(404, { error: "note_not_found" });
    },
    { params: paramsSchema },
  )
  .post(
    "/:id/open",
    async ({ params, status }) => {
      const [note] = await db
        .delete(notes)
        .where(activeNote(params.id))
        .returning({ ciphertext: notes.ciphertext });
      return note ?? status(404, { error: "note_not_found" });
    },
    { params: paramsSchema },
  );
