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
 * - encodes the body as JSON
 * - throws an error with the code from the answer
 * - returns the decoded answer
 */
export async function send<T>(
  method: string,
  path: string,
  body?: unknown,
): Promise<T> {
  const response = await fetch(path, {
    method,
    headers: { "content-type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const text = await response.text();
  if (!response.ok) {
    const isJson = response.headers
      .get("content-type")
      ?.includes("application/json");
    throw new ApiError((isJson && JSON.parse(text).error) || "internal");
  }
  return (text ? JSON.parse(text) : null) as T;
}
