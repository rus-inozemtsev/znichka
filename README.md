# Znichka

One-time encrypted notes with small files, available at <https://znichka.plotno.by>. A note opens once and disappears. The Mac app is in [znichka-desktop](https://github.com/rus-inozemtsev/znichka-desktop).

## How a note is protected

1. The browser generates a random secret of 32 bytes. HKDF-SHA-256 derives two values from it: the identifier of the note and the AES-256-GCM key.
2. The API receives the identifier, the encrypted text and the encrypted files as one block. The names of the files are encrypted together with their contents. The secret, the key, the text and the files never leave the device in a readable form. The server knows the sizes and whether there are files.
3. The link is `https://znichka.plotno.by/n#<secret>`. Browsers do not send the part after `#` to the server.
4. The page of the link only checks that the note exists, so link previews do not open it.

## How a note is delivered

1. The button on the page sends `POST /api/notes/:id/open` with a claim: a random text that the browser keeps in the storage of the tab. The API writes the claim to the note in one database operation, so only one browser can get the note.
2. The browser downloads the files with the same claim and decrypts everything in memory. There is no separate link to the files.
3. The browser sends `POST /api/notes/:id/received`, and the API deletes the note with its files.
4. The recipient saves the files from the memory of the page, one by one or as a ZIP archive. The page warns before it is closed until all files are saved.

If the connection is lost before step 3, the same tab can repeat the steps for `DELIVERY_MINUTES`. For everybody else the note does not exist after step 1.

Undelivered notes stop working after `LIFETIME_DAYS` and are deleted by a scheduled cleanup. These limits and the limits of size are at the top of `api/src/routes/notes.ts`.

The encryption code comes from the website, so the sender and the recipient have to trust the server that delivers the pages.

## Services

| Service       | Folder | Purpose                                                                 | Knows only                                                  |
| ------------- | ------ | ----------------------------------------------------------------------- | ----------------------------------------------------------- |
| `znichka-web` | `web`  | Next.js pages: landing, new note, reading. Forwards `/api/*` to the API | `ZNICHKA_API_URL`, `AUTH_URL`, `PUBLIC_URL`                 |
| `znichka-api` | `api`  | Elysia. Stores encrypted notes, applies migrations on startup           | `DATABASE_URL`, `AUTH_API_URL`, `AUTH_ISSUER`, `PUBLIC_URL` |
| `znichka-pg`  | none   | Postgres. Only the API connects to it                                   | nothing                                                     |

Only `znichka-web` has a public domain. The services share no files, so each of them can move to another server: run it there and change the address in the variable.

## Addresses

- `/`, `/be`, `/ru` and the legal pages are rendered during the build and look the same for everybody. A mark in the storage of the browser replaces "Get started" with "Open".
- `/app` is the form of a new note for signed-in users. Its address has no language. The language comes from the account, then from the cookie `language` of `*.plotno.by`, then from the browser.
- The build of `web` also needs `PUBLIC_URL` for the addresses in these static pages.
- Links of the landing page add `lang`, and `web/proxy.ts` moves it to the cookie.
- `/n` opens a note.

## Installed application

`/app` can be installed on phones and computers. `web/app/manifest.ts` describes it, and `web/pwa/sw.js` is the service worker, which controls only `/app`.

- Without a connection the service worker opens `/app/offline/<language>`: the same form without user data. The link is created when the connection is back.
- The cache holds only these forms, the build files and the chosen language. The page of a note, its key, its text and the answers of the API are never cached.
- Every build has a new version of the service worker. Open pages show a button that switches to it.

## Sign-in

A sender needs an account of [plotno-auth](https://github.com/rus-inozemtsev/plotno-auth), a recipient does not.

- The website uses the session cookie of `*.plotno.by`. The API checks it with a request to the auth API.
- Applications send an access token in the `Authorization: Bearer` header. The API checks its signature with the public keys of the auth API.

## API

| Request                        | Sign-in | Action                                                                                                                  |
| ------------------------------ | ------- | ----------------------------------------------------------------------------------------------------------------------- |
| `GET /api/me`                  | yes     | Name, email and language of the user |
| `PATCH /api/me` | yes | Saves `language` in the account: `en`, `be` or `ru` |
| `POST /api/sign-out`           | yes     | Ends the session on all sites of `*.plotno.by`                                                                          |
| `POST /api/notes`              | yes     | Saves a note: `id`, `ciphertext` and an optional `file`, as a form or JSON without a file. Answers 201 with `expiresAt` |
| `GET /api/notes/:id`           | no      | Answers with `expiresAt` and `hasFile`, or 404 if there is no note                                                      |
| `POST /api/notes/:id/open`     | no      | Assigns the note to `claim` and answers with `ciphertext` and `hasFile`, or 404                                         |
| `POST /api/notes/:id/file`     | no      | Answers with the encrypted files of a note opened with `claim`, or 404                                                   |
| `POST /api/notes/:id/received` | no      | Deletes a note opened with `claim`                                                                                      |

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

## License

The code is available under the [Apache License 2.0](LICENSE). You may read, change and distribute it if you keep the license and the [NOTICE](NOTICE) file with the link to the original source.

The interface uses the [Commissioner](https://github.com/kosbarts/Commissioner) font under the SIL Open Font License, see `web/fonts/OFL.txt`.
