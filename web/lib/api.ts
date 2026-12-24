/**
 * @see https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch
 */

/** Error answer of the API. */
export class ApiError extends Error {
  /** Code of the error. */
  readonly code: string;

  constructor(code: string) {
    super(code);
    this.code = code;
  }
}

/**
 * Sends a request to the API on the origin of the page.
 *
 * - sends a form as it is and any other body as JSON
 * - throws an error with the code from the answer
 * - returns the answer
 */
async function request(
  method: string,
  path: string,
  body?: unknown,
): Promise<Response> {
  const isForm = body instanceof FormData;
  const response = await fetch(path, {
    method,
    headers: isForm ? undefined : { "content-type": "application/json" },
    body: isForm || body === undefined ? body : JSON.stringify(body),
  });
  if (!response.ok) {
    const isJson = response.headers
      .get("content-type")
      ?.includes("application/json");
    throw new ApiError((isJson && (await response.json()).error) || "internal");
  }
  return response;
}

/** Sends a request and returns the decoded JSON of the answer. */
export async function send<T>(
  method: string,
  path: string,
  body?: unknown,
): Promise<T> {
  const text = await (await request(method, path, body)).text();
  return (text ? JSON.parse(text) : null) as T;
}

/** Sends a request and returns the bytes of the answer. */
export async function sendForBytes(
  method: string,
  path: string,
  body?: unknown,
): Promise<ArrayBuffer> {
  return (await request(method, path, body)).arrayBuffer();
}

/** Signs the visitor out and loads the page again. */
export async function signOut(): Promise<void> {
  await send("POST", "/api/sign-out");
  window.location.reload();
}
