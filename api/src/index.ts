/**
 * @see https://orm.drizzle.team/docs/migrations
 * @see https://elysiajs.com/patterns/deploy.html
 * @see https://bun.sh/docs/runtime/cron
 */
import { migrate } from "drizzle-orm/bun-sql/migrator";
import { app } from "./app";
import { db } from "./db/client";
import { env } from "./env";
import { logError } from "./log-error";
import { deleteExpiredNotes } from "./routes/notes";
import { forgetSenders } from "./sender-limits";

/** Cron expression on which Bun.cron invokes the cleanup. */
const CLEANUP_SCHEDULE = "*/10 * * * *";

try {
  await migrate(db, { migrationsFolder: "drizzle" });
} catch (error) {
  logError(error);
  process.exit(1);
}

Bun.cron(CLEANUP_SCHEDULE, async () => {
  forgetSenders();
  try {
    await deleteExpiredNotes();
  } catch (error) {
    logError(error);
  }
});

app.listen(env.port);

console.log(`Znichka API is listening on port ${env.port}`);
