import type { LegalDocument } from "@/lib/legal";

/** Privacy policy in English. */
export const privacyEn: LegalDocument = {
  title: "Privacy Policy",
  description: "What data Znichka receives and what happens to it.",
  body: (
    <>
      <p>Effective from 24 December 2026.</p>
      <p>
        Znichka has no ads and no analytics. Notes are encrypted on your device,
        and we cannot read them.
      </p>
      <h2>Notes and files</h2>
      <ul>
        <li>
          The text, the files and their names are encrypted in your browser or
          in the Mac app before they are sent.
        </li>
        <li>
          The key is only in the part of the link after “#”. Browsers do not
          send this part to the server.
        </li>
        <li>
          We store the encrypted text and files, the identifier of the note, the
          identifier of the sender’s account and the expiry time. We can see the
          size of a note and whether it has files, but not what is inside.
        </li>
        <li>
          <strong>Anyone who has the full link can open the note</strong>, but
          only the first browser that opens it receives it.
        </li>
        <li>
          The note is deleted from the server as soon as the recipient’s browser
          confirms that it has received everything. If the connection breaks,
          the same browser tab can try again for 15 minutes.
        </li>
        <li>
          A note that nobody opens is available for 7 days. Expired notes cannot
          be opened, and a regular cleanup deletes them.
        </li>
        <li>
          The record of a note has no name, email or IP address of the
          recipient.
        </li>
      </ul>
      <p>We cannot restore a deleted note or a lost link.</p>
      <h2>Account</h2>
      <p>
        The recipient does not need an account. The sender signs in with a
        plotno account, which is stored by{" "}
        <a href="https://auth.plotno.by">auth.plotno.by</a>.
      </p>
      <ul>
        <li>
          It keeps your name, your email address and a hash of your password
          instead of the password itself. For each sign-in it also keeps the IP
          address and the browser details.
        </li>
        <li>
          Resend delivers the emails with which you confirm the address and
          reset the password.
        </li>
        <li>
          Znichka receives your name and email address to show them on the page.
          In its own database it stores only the identifier of your account next
          to your undelivered notes.
        </li>
      </ul>
      <h2>Mac app</h2>
      <ul>
        <li>
          The app connects to znichka.plotno.by, auth.plotno.by and GitHub.
        </li>
        <li>
          At launch and at regular intervals it asks GitHub whether there is a
          new version, and downloads it from there if you agree. GitHub receives
          your IP address.
        </li>
        <li>
          It keeps the sign-in key in the macOS keychain and removes it when you
          sign out.
        </li>
        <li>It puts the link to a new note on your clipboard.</li>
      </ul>
      <h2>Cookies and browser storage</h2>
      <ul>
        <li>
          When you sign in, auth.plotno.by sets a cookie that works on all
          plotno.by sites and keeps you signed in. We do not set cookies for ads
          or analytics.
        </li>
        <li>
          The local storage of your browser remembers that you have closed the
          message about cookies.
        </li>
        <li>
          While a note is being opened, the storage of the tab keeps a random
          code, so that you can try again if the connection breaks. It is
          removed after the note is received or the tab is closed.
        </li>
      </ul>
      <p>You can delete all of this in the browser settings.</p>
      <h2>Other services</h2>
      <ul>
        <li>
          The site works through Cloudflare. It receives your IP address and
          browser details to deliver the pages and protect them from attacks,
          and may set its own technical cookies for that. See its{" "}
          <a href="https://www.cloudflare.com/privacypolicy/">privacy policy</a>
          .
        </li>
        <li>
          The Mac app is downloaded from GitHub, which handles your data under
          its{" "}
          <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">
            privacy statement
          </a>
          .
        </li>
      </ul>
      <h2>Contact</h2>
      <p>
        To ask a question or to delete your account, write to us through{" "}
        <a href="https://github.com/rus-inozemtsev/znichka/issues">
          GitHub issues
        </a>
        . Issues are public, so do not put links to notes or personal data
        there: say what you need, and we will agree on how to send the details.
      </p>
      <h2>Changes</h2>
      <p>
        If the way we handle data changes, we will update this page and the date
        at the top.
      </p>
    </>
  ),
};
