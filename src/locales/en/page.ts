import { ADVISORY, MAIL } from "../../links.ts";
import type { Page } from "../text.ts";

export const PAGE: Page = {
  copy: ["Copy", "Copied"],
  title: "PlayDQMJ1 security",
  description:
    "Report a PlayDQMJ1 vulnerability privately and check a release: OpenPGP keys, fingerprints and signed security.txt.",
  lead: "Report vulnerabilities in any PlayDQMJ1 repository or service privately, on GitHub or by an encrypted email.",
  labels: {
    identity: "Identity",
    fingerprint: "Fingerprint",
    algorithms: "Algorithms",
    expires: "Expires",
    files: "Files",
  },
  reportKey: "Security key",
  report: {
    title: "Report",
    steps: [
      `1. Open a <a href="${ADVISORY}">private GitHub report</a>. Without a GitHub account, fetch the key. The fingerprint that gpg shows must be the one above: compare them, and stop if gpg says that the key is revoked or expired.`,
      "2. Encrypt the report. Attach your own public key to get an encrypted reply:",
      `3. Send the encrypted file to <a href="mailto:${MAIL}">${MAIL}</a>.`,
    ],
    file: "report.txt",
  },
  releaseKey: "Release key",
  verify: {
    title: "Check a release",
    intro:
      "The checksums of every release are signed by the release key. Put SHA256SUMS and SHA256SUMS.asc, listed on GitHub with the files of the release, beside the file you downloaded, then run in that folder:",
    outro:
      "The fingerprint that gpg shows must be the one above: compare them, and stop if gpg says that the key is revoked or expired. The last command must accept the signature, then print OK after the name of your file. If it stops before, the file does not come from PlayDQMJ1: do not open it.",
    origin:
      "GitHub also attests that it built each file from the public code. Its gh tool checks that origin, here for the Debian package of the client:",
  },
  packagesKey: {
    title: "Package repositories key",
    use: "Signs the APT, DNF, Zypper and pacman repositories of packages.dqmj1.wiki, a page that shows the same fingerprint.",
  },
  scope: {
    title: "Scope",
    terms: [
      [
        "Covered",
        "The latest release and the main branch of every PlayDQMJ1 repository, the home page dqmj1.wiki, the game page and its portal, the map of the ROM reverse.dqmj1.wiki, the music workshop music.dqmj1.wiki, the package repositories packages.dqmj1.wiki, the PvP server, the public API, this site and the release workflows.",
      ],
      [
        "Not covered",
        "Denial of service tests, access to the data of other players, social engineering, and flaws of the original game or console.",
      ],
      [
        "Goals",
        "Acknowledgment within 7 days, first assessment within 30 days, disclosure with the fix within 90 days.",
      ],
    ],
    policy: "Full policy:",
  },
  history: {
    title: "History",
    events: [["2026-12-22", "Site and keys put into service."]],
  },
};
