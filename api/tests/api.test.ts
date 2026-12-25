/**
 * @see https://bun.sh/docs/test
 * @see https://bun.sh/docs/test/mocks#spies-with-spyon
 * @see https://elysiajs.com/patterns/unit-test.html
 */
import { beforeAll, expect, spyOn, test } from "bun:test";
import { inspect } from "node:util";
import { eq, sql } from "drizzle-orm";
import { migrate } from "drizzle-orm/bun-sql/migrator";

const ORIGIN = "https://znichka.test";

process.env.PUBLIC_URL = ORIGIN;

const { app } = await import("../src/app");
const { db } = await import("../src/db/client");
const { logError } = await import("../src/log-error");
const { notes } = await import("../src/db/schema");
const { deleteExpiredNotes } = await import("../src/routes/notes");

/** Sends a request to the application from an address. */
async function call(
  address: string,
  method: string,
  path: string,
  body?: unknown,
  headers: Record<string, string> = { origin: ORIGIN },
) {
  const response = await app.handle(
    new Request(`${ORIGIN}/api${path}`, {
      method,
      headers: {
        "content-type": "application/json",
        "cf-connecting-ip": address,
        ...headers,
      },
      body: body === undefined ? undefined : JSON.stringify(body),
    }),
  );
  const text = await response.text();
  return { status: response.status, body: text ? JSON.parse(text) : null };
}

beforeAll(() => migrate(db, { migrationsFolder: "drizzle" }));

/** Returns the identifier of a new note. */
function newId() {
  return Buffer.from(crypto.getRandomValues(new Uint8Array(16))).toString(
    "base64url",
  );
}

/** Sends a request of the recipient. */
function send(method: string, path: string, body?: unknown) {
  return call("192.0.2.1", method, path, body, {});
}

/** Creates a note with a file and returns the status of the answer. */
async function createWithFile(address: string, id: string, bytes: Uint8Array) {
  const form = new FormData();
  form.set("id", id);
  form.set("ciphertext", "abc");
  form.set("file", new Blob([new Uint8Array(bytes)]));
  const response = await app.handle(
    new Request(`${ORIGIN}/api/notes`, {
      method: "POST",
      headers: { "cf-connecting-ip": address, origin: ORIGIN },
      body: form,
    }),
  );
  return response.status;
}

test("opens a note only for one browser", async () => {
  const id = newId();
  const created = await call("198.51.100.1", "POST", "/notes", {
    id,
    ciphertext: "abc",
  });
  expect(created.status).toBe(201);
  const found = { ...created.body, hasFile: false };
  expect((await send("GET", `/notes/${id}`)).body).toEqual(found);
  expect((await send("GET", `/notes/${id}`)).status).toBe(200);
  const opened = await Promise.all(
    Array.from({ length: 5 }, () =>
      send("POST", `/notes/${id}/open`, { claim: newId() }),
    ),
  );
  expect(opened.map(({ status }) => status).sort()).toEqual([
    200, 404, 404, 404, 404,
  ]);
  expect(opened.find(({ status }) => status === 200)?.body).toEqual({
    ciphertext: "abc",
    hasFile: false,
  });
  expect((await send("GET", `/notes/${id}`)).status).toBe(404);
});

test("delivers a file again until the browser confirms it", async () => {
  const id = newId();
  const [mine, foreign] = [{ claim: newId() }, { claim: newId() }];
  const bytes = crypto.getRandomValues(new Uint8Array(1000));
  expect(await createWithFile("198.51.100.1", id, bytes)).toBe(201);
  expect((await send("GET", `/notes/${id}`)).body.hasFile).toBe(true);
  expect((await send("POST", `/notes/${id}/file`, mine)).status).toBe(404);

  for (let attempt = 0; attempt < 2; attempt += 1) {
    const opened = await send("POST", `/notes/${id}/open`, mine);
    expect(opened.body).toEqual({ ciphertext: "abc", hasFile: true });
    const response = await app.handle(
      new Request(`${ORIGIN}/api/notes/${id}/file`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(mine),
      }),
    );
    expect(new Uint8Array(await response.arrayBuffer())).toEqual(bytes);
    expect(response.headers.get("cache-control")).toBe("no-store");
  }
  const [row] = await db.select().from(notes).where(eq(notes.id, id));
  expect(row?.expiresAt.getTime()).toBeLessThan(Date.now() + 16 * 60_000);

  expect((await send("POST", `/notes/${id}/open`, foreign)).status).toBe(404);
  expect((await send("POST", `/notes/${id}/file`, foreign)).status).toBe(404);
  await send("POST", `/notes/${id}/received`, foreign);
  expect(await db.$count(notes, eq(notes.id, id))).toBe(1);
  await send("POST", `/notes/${id}/received`, mine);
  expect(await db.$count(notes, eq(notes.id, id))).toBe(0);
  expect((await send("POST", `/notes/${id}/open`, mine)).status).toBe(404);
});

test("limits the size of the files of a note and of all files from one address", async () => {
  const sender = "198.51.100.2";
  const file = new Uint8Array(20 * 1024 * 1024);
  expect(
    await createWithFile(sender, newId(), new Uint8Array(21_200_000)),
  ).toBe(422);
  for (let count = 0; count < 10; count += 1) {
    expect(await createWithFile(sender, newId(), file)).toBe(201);
  }
  expect(await createWithFile(sender, newId(), file)).toBe(429);
});

test("does not open a note with a GET request", async () => {
  const id = newId();
  await call("198.51.100.1", "POST", "/notes", { id, ciphertext: "abc" });
  expect((await send("GET", `/notes/${id}/open`)).status).toBe(404);
  expect((await send("GET", `/notes/${id}`)).status).toBe(200);
});

test("hides and deletes expired notes", async () => {
  const [expired, active] = [newId(), newId()];
  for (const id of [expired, active]) {
    await call("198.51.100.1", "POST", "/notes", { id, ciphertext: "abc" });
  }
  await db
    .update(notes)
    .set({ expiresAt: new Date(0) })
    .where(eq(notes.id, expired));
  const claim = newId();
  expect((await send("GET", `/notes/${expired}`)).status).toBe(404);
  expect((await send("POST", `/notes/${expired}/open`, { claim })).status).toBe(
    404,
  );
  await deleteExpiredNotes();
  expect(await db.$count(notes, eq(notes.id, expired))).toBe(0);
  expect(await db.$count(notes, eq(notes.id, active))).toBe(1);
});

test("does not replace a note and rejects invalid ones", async () => {
  const id = newId();
  const create = async (body: unknown) =>
    (await call("198.51.100.1", "POST", "/notes", body)).status;
  expect(await create({ id, ciphertext: "abc" })).toBe(201);
  expect(await create({ id, ciphertext: "xyz" })).toBe(409);
  expect(await create({ id: "short", ciphertext: "abc" })).toBe(422);
  expect(await create({ id: newId(), ciphertext: "" })).toBe(422);
  expect(await create({ id: newId(), ciphertext: "a".repeat(70_000) })).toBe(
    422,
  );
});

test("limits the number of notes from one network", async () => {
  const create = async (address: string) =>
    (await call(address, "POST", "/notes", { id: newId(), ciphertext: "abc" }))
      .status;
  for (let count = 0; count < 200; count += 1) {
    expect(await create(`2001:db8:0:1::${count.toString(16)}`)).toBe(201);
  }
  expect(await create("2001:db8::1:ffff:0:0:1")).toBe(429);
  expect(await create("2001:db8:0:2::1")).toBe(201);
  expect(await create("198.51.100.3")).toBe(201);
});

test("accepts notes of old applications and rejects pages of other websites", async () => {
  const create = async (headers: Record<string, string>) =>
    (
      await call(
        "198.51.100.4",
        "POST",
        "/notes",
        { id: newId(), ciphertext: "abc" },
        headers,
      )
    ).status;
  expect(await create({ authorization: "Bearer token" })).toBe(201);
  expect(await create({ origin: "https://other.test" })).toBe(403);
});

test("answers with the format of its errors to requests that it does not read", async () => {
  const create = (type: string, body: string) =>
    app.handle(
      new Request(`${ORIGIN}/api/notes`, {
        method: "POST",
        headers: { "content-type": type, "cf-connecting-ip": "198.51.100.5" },
        body,
      }),
    );
  const note = JSON.stringify({ id: newId(), ciphertext: "abc" });
  for (const [type, body] of [
    ["text/plain", note],
    ["text/plain; j=1", note],
    ["application/octet-stream", note],
    ["application/json", "{"],
    ["multipart/form-data; boundary=x", "abc"],
  ] as const) {
    const response = await create(type, body);
    expect(response.status).toBe(422);
    expect(await response.json()).toEqual({ error: "invalid_request" });
  }
  const unknown = await send("GET", "/unknown");
  expect(unknown).toEqual({ status: 404, body: { error: "not_found" } });
});

test("answers to a HEAD request like to a GET request without a body", async () => {
  const id = newId();
  await call("198.51.100.1", "POST", "/notes", { id, ciphertext: "abc" });
  expect(await send("HEAD", `/notes/${id}`)).toEqual({
    status: 200,
    body: null,
  });
  expect((await send("HEAD", `/notes/${newId()}`)).status).toBe(404);
});

test("does not write a note to the log when the database fails", async () => {
  const [id, ciphertext] = [newId(), "secret-ciphertext"];
  const log = spyOn(console, "error").mockImplementation(() => {});
  await db.execute(
    sql.raw(
      `alter table notes add constraint broken check (ciphertext <> '${ciphertext}')`,
    ),
  );
  try {
    expect(
      await call("198.51.100.1", "POST", "/notes", { id, ciphertext }),
    ).toEqual({ status: 500, body: { error: "internal" } });
    const written = inspect(log.mock.calls, { depth: null });
    expect(written).toContain("23514");
    expect(written).toContain("insert into");
    expect(written).not.toContain(id);
    expect(written).not.toContain(ciphertext);
  } finally {
    await db.execute(sql`alter table notes drop constraint broken`);
    log.mockRestore();
  }
});

test("does not write the values from an error of the database without a query", async () => {
  const log = spyOn(console, "error").mockImplementation(() => {});
  const failure = db.$client.unsafe("select 'secret-value'::int");
  const error = await failure.then(
    () => null,
    (reason: unknown) => reason,
  );
  try {
    expect(inspect(error)).toContain("secret-value");
    logError(error);
    const written = inspect(log.mock.calls, { depth: null });
    expect(written).toContain("22P02");
    expect(written).not.toContain("secret-value");
  } finally {
    log.mockRestore();
  }
});
