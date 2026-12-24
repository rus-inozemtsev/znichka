/**
 * @see https://nextjs.org/docs/app/guides/preventing-flash-before-hydration
 * @see https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/dataset
 */

/** Key of the local storage record about the closed cookie notice. */
export const COOKIE_NOTICE_KEY = "cookie-notice";

/** Value that marks the cookie notice as closed. */
export const COOKIE_NOTICE_CLOSED = "closed";

/** Key of the local storage record about a visitor who has opened the application. */
export const SIGNED_IN_KEY = "signed-in";

/** Inline script that copies the records of the local storage to the attributes of the document. */
export const DOCUMENT_MARKS_SCRIPT = `(() => {
  try {
    const { dataset } = document.documentElement;
    const notice = localStorage.getItem("${COOKIE_NOTICE_KEY}");
    if (notice) {
      dataset.cookieNotice = notice;
    }
    if (localStorage.getItem("${SIGNED_IN_KEY}")) {
      dataset.signedIn = "";
    }
  } catch {}
})()`;

/** Inline script that remembers that the visitor is signed in. */
export const SIGNED_IN_SCRIPT = `(() => {
  try {
    localStorage.setItem("${SIGNED_IN_KEY}", "yes");
  } catch {}
})()`;
