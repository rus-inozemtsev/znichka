import type { LegalDocument } from "@/lib/legal";

/** Privacy policy in English. */
export const privacyEn: LegalDocument = {
  title: "Privacy Policy",
  description: "What data Znichka receives and what happens to it.",
  body: (
    <>
      <p>Effective from 30 December 2026.</p>
      <p>
        Znichka has no ads. The Mac app has no analytics either. Notes are
        encrypted on your device, and we cannot read them.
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
          We store the encrypted text and files, the identifier of the note and
          the expiry time. We can see the size of a note and whether it has
          files, but not what is inside.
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
          You do not need an account. The record of a note has no names, emails
          or IP addresses of the sender and the recipient.
        </li>
      </ul>
      <p>We cannot restore a deleted note or a lost link.</p>
      <h2>Protection from abuse</h2>
      <p>
        To limit the number and the size of notes, the server counts them by the
        IP address of the sender. The address and the counter are only in
        memory, never in the database, are not linked to the notes and are
        erased once a day.
      </p>
      <h2>Mac app</h2>
      <ul>
        <li>The app connects to znichka.plotno.by and GitHub.</li>
        <li>
          At launch and at regular intervals it asks GitHub whether there is a
          new version, and downloads it from there if you agree. GitHub receives
          your IP address.
        </li>
        <li>It puts the link to a new note on your clipboard.</li>
      </ul>
      <h2>Cookies and browser storage</h2>
      <ul>
        <li>
          A cookie remembers the language you chose and works on all plotno.by
          sites. We do not set cookies for ads or analytics.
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
          To know how many people visit the site and download the apps, we count
          page visits and clicks on the download buttons. Umami does this on our
          server. It stores the address of the page, the site that you came
          from, your browser, system, device type, screen size, language,
          country, region and city. The location comes from your IP address, and
          the IP address itself is not stored. Umami recognizes repeated visits
          by a code that it computes from the IP address and the data about the
          browser. The code changes once a month. There are no statistics on the
          pages with notes.
        </li>
        <li>
          The website is served through our server in Russia. It passes
          encrypted requests to the main server and sees your IP address, but
          not the contents of the requests.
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
        To ask a question, write to us through{" "}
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
