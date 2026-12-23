# znichka

One-time encrypted notes, available at <https://znichka.plotno.by>. A note opens once and disappears. The Mac app is in [znichka-desktop](https://github.com/rus-inozemtsev/znichka-desktop).

## How a note is protected

1. The browser generates a random secret of 32 bytes. HKDF-SHA-256 derives two values from it: the identifier of the note and the AES-256-GCM key.
2. The API receives the identifier and the encrypted text. The secret, the key and the text never leave the device.
3. The link is `https://znichka.plotno.by/n#<secret>`. Browsers do not send the part after `#` to the server.
4. The page of the link only checks that the note exists, so link previews do not open it.
5. The button on the page sends `POST /api/notes/:id/open`. The API deletes the note and returns it in one database operation, so only one request can get it.

A note that nobody opens stops working after `LIFETIME_DAYS` in `api/src/routes/notes.ts` and is deleted by a scheduled cleanup.

The encryption code comes from the website, so the sender and the recipient have to trust the server that delivers the pages.

## Services

| Service       | Folder | Purpose                                                                 | Knows only                                                  |
| ------------- | ------ | ----------------------------------------------------------------------- | ----------------------------------------------------------- |
| `znichka-web` | `web`  | Next.js pages: landing, new note, reading. Forwards `/api/*` to the API | `ZNICHKA_API_URL`, `AUTH_URL`, `PUBLIC_URL`                 |
| `znichka-api` | `api`  | Elysia. Stores encrypted notes, applies migrations on startup           | `DATABASE_URL`, `AUTH_API_URL`, `AUTH_ISSUER`, `PUBLIC_URL` |
| `znichka-pg`  | none   | Postgres. Only the API connects to it                                   | nothing                                                     |

Only `znichka-web` has a public domain. The services share no files, so each of them can move to another server: run it there and change the address in the variable.

## Sign-in

A sender needs an account of [plotno-auth](https://github.com/rus-inozemtsev/plotno-auth), a recipient does not.

- The website uses the session cookie of `*.plotno.by`. The API checks it with a request to the auth API.
- Applications send an access token in the `Authorization: Bearer` header. The API checks its signature with the public keys of the auth API.

## API

| Request                    | Sign-in | Action                                                         |
| -------------------------- | ------- | -------------------------------------------------------------- |
| `GET /api/me`              | yes     | Name and email of the user                                     |
| `POST /api/sign-out`       | yes     | Ends the session on all sites of `*.plotno.by`                 |
| `POST /api/notes`          | yes     | Saves a note: `id`, `ciphertext`. Answers 201 with `expiresAt` |
| `GET /api/notes/:id`       | no      | Answers with `expiresAt`, or 404 if there is no note           |
| `POST /api/notes/:id/open` | no      | Deletes the note and answers with `ciphertext`, or 404         |

## Run locally

1. Copy `.env.example` to `.env`.
2. Start the services and open <http://localhost:3700>:

```bash
docker compose -f docker-compose.yml -f docker-compose.local.yml up --build
```

## Checks

Install the pre-commit hook once. It runs the linter, the formatter and the type checker of Bun in `api` and in `web`:

```bash
bun install
```

Run the same checks by hand:

```bash
bun run check
```

The tests of the website run with `bun test` in `web`. The tests of the API need an empty Postgres database. Run in `api`:

```bash
DATABASE_URL=postgres://user:password@localhost:5432/test bun test
```

## Deployment

Compose `znichka` in Dokploy, project plotno.by, branch `main`. The variables are described in `.env.example`.
