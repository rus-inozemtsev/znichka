import type { LegalDocument } from "@/lib/legal";

/** Terms of use in English. */
export const termsEn: LegalDocument = {
  title: "Terms of Use",
  description:
    "The rules for using the Znichka site, the Mac app and one-time notes.",
  body: (
    <>
      <p>Effective from 24 December 2026.</p>
      <p>
        These terms cover the Znichka site, the Mac app and the server that
        stores encrypted notes. By using them, you agree to these terms.
      </p>
      <h2>The service</h2>
      <p>
        Znichka is free. It delivers a short text and small files to one
        recipient by a link that opens once. The source code of{" "}
        <a href="https://github.com/rus-inozemtsev/znichka">the service</a> and
        of{" "}
        <a href="https://github.com/rus-inozemtsev/znichka-desktop">
          the Mac app
        </a>{" "}
        is open under the{" "}
        <a href="https://polyformproject.org/licenses/strict/1.0.0">
          PolyForm Strict 1.0.0 license
        </a>{" "}
        with{" "}
        <a href="https://github.com/rus-inozemtsev/znichka/blob/main/ADDITIONAL-PERMISSIONS.md">
          additional permissions
        </a>
        .
      </p>
      <h2>Your notes</h2>
      <ul>
        <li>
          The rights to the text and the files stay with you. You allow us to
          store them in encrypted form and to hand them over to whoever opens
          the link first.
        </li>
        <li>
          You are responsible for whom you give the link to. We do not check who
          opens it.
        </li>
        <li>
          Do not use Znichka to send malware, illegal content or other people’s
          data without the right to do so.
        </li>
        <li>
          We may limit the number and the size of notes and delete notes that
          break these rules.
        </li>
        <li>
          Znichka is not a storage. Keep your own copy of what matters to you: a
          note that is opened, expired or lost cannot be restored.
        </li>
      </ul>
      <p>
        What data we store is described in the{" "}
        <a href="/legal/privacy">Privacy Policy</a>.
      </p>
      <h2>No warranty</h2>
      <p>
        The site, the app and the server are provided “as is”. We do not
        guarantee that they will work without errors and interruptions or that
        every note will be delivered. To the extent permitted by law, we are not
        liable for losses caused by using them.
      </p>
      <h2>Changes</h2>
      <p>
        We may change the site, the app and these terms, or stop the service. We
        will publish new terms on this page and update the date at the top.
      </p>
      <h2>Contact</h2>
      <p>
        Write to us through{" "}
        <a href="https://github.com/rus-inozemtsev/znichka/issues">
          GitHub issues
        </a>
        . Issues are public, so do not put personal data or links to notes
        there.
      </p>
    </>
  ),
};
