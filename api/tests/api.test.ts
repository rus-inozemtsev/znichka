/**
 * @see https://bun.sh/docs/test
 * @see https://elysiajs.com/patterns/unit-test.html
 * @see https://github.com/panva/jose/blob/main/docs/jwt/sign/classes/SignJWT.md
 */
import { afterAll, beforeAll, expect, test } from "bun:test";
import { eq } from "drizzle-orm";
import { migrate } from "drizzle-orm/bun-sql/migrator";
import { exportJWK, generateKeyPair, SignJWT } from "jose";

const ORIGIN = "https://znichka.test";
const ISSUER = "https://auth.test/api/auth";

const { publicKey, privateKey } = await generateKeyPair("EdDSA");

/** Auth API that knows one session and one public key. */
const authServer = Bun.serve({
  port: 0,
  routes: {
    "/api/auth/jwks": async () =>
      Response.json({
        keys: [{ ...(await exportJWK(publicKey)), kid: "k", alg: "EdDSA" }],
      }),
    "/api/auth/get-session": (request) => {
      const user = request.headers.get("cookie")?.match(/session=(\w+)/)?.[1];
      return Response.json(
        user ? { user: { id: user, name: "Ann", email: "a@a.test" } } : null,
      );
    },
    "/api/auth/sign-out": (request) =>
      new Response("{}", {
        status: request.headers.get("origin") === ORIGIN ? 200 : 403,
        headers: [
          ["set-cookie", "session=; Max-Age=0"],
          ["set-cookie", "data=; Max-Age=0"],
        ],
      }),
  },
});

process.env.AUTH_API_URL = authServer.url.href;
process.env.AUTH_ISSUER = ISSUER;
process.env.PUBLIC_URL = ORIGIN;

const { app } = await import("../src/app");
const { db } = await import("../src/db/client");
const { notes } = await import("../src/db/schema");
const { deleteExpiredNotes } = await import("../src/routes/notes");

/** Sends a request to the application on behalf of a user of the website. */
async function call(
  user: string,
  method: string,
  path: string,
  body?: unknown,
  headers: Record<string, string> = {
    cookie: `session=${user}`,
    origin: ORIGIN,
  },
) {
  const response = await app.handle(
    new Request(`${ORIGIN}/api${path}`, {
      method,
      headers: { "content-type": "application/json", ...headers },
      body: body === undefined ? undefined : JSON.stringify(body),
    }),
  );
  const text = await response.text();
  return { status: response.status, body: text ? JSON.parse(text) : null };
}

/** Signs an access token. */
function signToken(audience: string, typ = "at+jwt") {
  return new SignJWT({ azp: "znichka-desktop" })
    .setProtectedHeader({ alg: "EdDSA", kid: "k", typ })
    .setSubject("tokenuser")
    .setIssuer(ISSUER)
    .setAudience(audience)
    .setExpirationTime("5m")
    .sign(privateKey);
}

beforeAll(() => migrate(db, { migrationsFolder: "drizzle" }));
afterAll(() => authServer.stop(true));

test("rejects requests without a user", async () => {
  expect((await call("", "GET", "/me", undefined, {})).status).toBe(401);
});

test("rejects a cookie on a change from another origin", async () => {
  const headers = { cookie: "session=a", origin: "https://other.test" };
  const body = { id: newId(), ciphertext: "abc" };
  expect((await call("a", "POST", "/notes", body, headers)).status).toBe(401);
});

test("accepts only access tokens issued for this service", async () => {
  const send = async (token: string) =>
    (
      await call("", "GET", "/me", undefined, {
        authorization: `Bearer ${token}`,
      })
    ).status;
  expect(await send(await signToken(ORIGIN))).toBe(200);
  expect(await send(await signToken("https://other.test"))).toBe(401);
  expect(await send(await signToken(ORIGIN, "JWT"))).toBe(401);
  expect(await send("garbage")).toBe(401);
});

/** Returns the identifier of a new note. */
function newId() {
  return Buffer.from(crypto.getRandomValues(new Uint8Array(16))).toString(
    "base64url",
  );
}

test("opens a note once and without a user", async () => {
  const id = newId();
  const created = await call("a", "POST", "/notes", { id, ciphertext: "abc" });
  expect(created.status).toBe(201);
  const send = (method: string, path: string) =>
    call("", method, path, undefined, {});
  expect((await send("GET", `/notes/${id}`)).body).toEqual(created.body);
  expect((await send("GET", `/notes/${id}`)).status).toBe(200);
  const opened = await Promise.all(
    Array.from({ length: 5 }, () => send("POST", `/notes/${id}/open`)),
  );
  expect(opened.map(({ status }) => status).sort()).toEqual([
    200, 404, 404, 404, 404,
  ]);
  expect(opened.find(({ status }) => status === 200)?.body).toEqual({
    ciphertext: "abc",
  });
  expect((await send("GET", `/notes/${id}`)).status).toBe(404);
});

test("does not open a note with a GET request", async () => {
  const id = newId();
  await call("a", "POST", "/notes", { id, ciphertext: "abc" });
  expect((await call("a", "GET", `/notes/${id}/open`)).status).toBe(404);
  expect((await call("a", "GET", `/notes/${id}`)).status).toBe(200);
});

test("hides and deletes expired notes", async () => {
  const [expired, active] = [newId(), newId()];
  for (const id of [expired, active]) {
    await call("a", "POST", "/notes", { id, ciphertext: "abc" });
  }
  await db
    .update(notes)
    .set({ expiresAt: new Date(0) })
    .where(eq(notes.id, expired));
  expect((await call("a", "GET", `/notes/${expired}`)).status).toBe(404);
  expect((await call("a", "POST", `/notes/${expired}/open`)).status).toBe(404);
  await deleteExpiredNotes();
  expect(await db.$count(notes, eq(notes.id, expired))).toBe(0);
  expect(await db.$count(notes, eq(notes.id, active))).toBe(1);
});

test("does not replace a note and rejects invalid ones", async () => {
  const id = newId();
  const create = async (body: unknown) =>
    (await call("a", "POST", "/notes", body)).status;
  expect(await create({ id, ciphertext: "abc" })).toBe(201);
  expect(await create({ id, ciphertext: "xyz" })).toBe(409);
  expect(await create({ id: "short", ciphertext: "abc" })).toBe(422);
  expect(await create({ id: newId(), ciphertext: "" })).toBe(422);
  expect(await create({ id: newId(), ciphertext: "a".repeat(70_000) })).toBe(
    422,
  );
});

test("limits the number of unopened notes of a user", async () => {
  const userId = `l${Date.now()}`;
  await db.insert(notes).values(
    Array.from({ length: 200 }, () => ({
      id: newId(),
      userId,
      ciphertext: "abc",
      expiresAt: new Date(Date.now() + 60_000),
    })),
  );
  const { status } = await call(userId, "POST", "/notes", {
    id: newId(),
    ciphertext: "abc",
  });
  expect(status).toBe(429);
});

test("returns the user and passes on the cookies of the sign-out", async () => {
  const me = await call("a", "GET", "/me");
  expect(me.body).toEqual({ name: "Ann", email: "a@a.test" });
  const response = await app.handle(
    new Request(`${ORIGIN}/api/sign-out`, {
      method: "POST",
      headers: { cookie: "session=a", origin: ORIGIN },
    }),
  );
  expect(response.status).toBe(204);
  expect(response.headers.getSetCookie()).toHaveLength(2);
  const foreign = await call("a", "POST", "/sign-out", undefined, {
    cookie: "session=a",
    origin: "https://other.test",
  });
  expect(foreign.status).toBe(401);
});
