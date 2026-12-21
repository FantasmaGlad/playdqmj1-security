import { ADVISORY, MAIL, SITE } from "./links.ts";

export type Term = readonly [string, string];

export type Text = {
  lang: "en" | "fr";
  path: "/" | "/fr/";
  copy: readonly [string, string];
  title: string;
  description: string;
  lead: string;
  labels: { identity: string; fingerprint: string; algorithms: string; expires: string; files: string };
  reportKey: string;
  report: { title: string; steps: readonly [string, string, string]; file: string };
  releaseKey: string;
  verify: { title: string; intro: string; outro: string };
  scope: { title: string; terms: readonly Term[]; policy: string };
  history: { title: string; events: readonly Term[] };
  other: { href: string; lang: string; label: string };
};

export const EN: Text = {
  lang: "en",
  path: "/",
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
      `1. Open a <a href="${ADVISORY}">private GitHub report</a>. Without a GitHub account, fetch the key and check its fingerprint against the one above:`,
      "2. Encrypt the report. Attach your own public key to get an encrypted reply:",
      `3. Send the encrypted file to <a href="mailto:${MAIL}">${MAIL}</a>.`,
    ],
    file: "report.txt",
  },
  releaseKey: "Release key",
  verify: {
    title: "Check a release",
    intro: "The checksums of every release are signed by the release key. In the folder of the download:",
    outro: "The signature must name the fingerprint above. A release without a valid signature is not ours.",
  },
  scope: {
    title: "Scope",
    terms: [
      [
        "Covered",
        "The latest release and the main branch of every PlayDQMJ1 repository, the game page, the PvP server, the public API and the release workflows.",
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
  other: { href: "/fr/", lang: "fr", label: "Français" },
};

export const FR: Text = {
  lang: "fr",
  path: "/fr/",
  copy: ["Copier", "Copié"],
  title: "Sécurité de PlayDQMJ1",
  description:
    "Signaler en privé une faille de PlayDQMJ1 et vérifier une version : clés OpenPGP, empreintes et security.txt signé.",
  lead: "Signalez en privé les failles de tout dépôt ou service de PlayDQMJ1, sur GitHub ou par un courriel chiffré.",
  labels: {
    identity: "Identité",
    fingerprint: "Empreinte",
    algorithms: "Algorithmes",
    expires: "Expiration",
    files: "Fichiers",
  },
  reportKey: "Clé de sécurité",
  report: {
    title: "Signaler",
    steps: [
      `1. Ouvrez un <a href="${ADVISORY}">signalement privé sur GitHub</a>. Sans compte GitHub, récupérez la clé et comparez son empreinte avec celle ci-dessus :`,
      "2. Chiffrez le rapport. Joignez votre propre clé publique pour recevoir une réponse chiffrée :",
      `3. Envoyez le fichier chiffré à <a href="mailto:${MAIL}">${MAIL}</a>.`,
    ],
    file: "rapport.txt",
  },
  releaseKey: "Clé des versions",
  verify: {
    title: "Vérifier une version",
    intro: "Les sommes de chaque version sont signées par la clé des versions. Dans le dossier du téléchargement :",
    outro: "La signature doit citer l'empreinte ci-dessus. Une version sans signature valide ne vient pas de nous.",
  },
  scope: {
    title: "Périmètre",
    terms: [
      [
        "Couvert",
        "La dernière version et la branche principale de chaque dépôt PlayDQMJ1, la page de jeu, le serveur PvP, l'API publique et les workflows de publication.",
      ],
      [
        "Hors périmètre",
        "Les essais de déni de service, l'accès aux données d'autres joueurs, l'ingénierie sociale et les défauts du jeu ou de la console d'origine.",
      ],
      [
        "Objectifs",
        "Accusé de réception sous 7 jours, première analyse sous 30 jours, divulgation avec le correctif sous 90 jours.",
      ],
    ],
    policy: "Politique complète :",
  },
  history: {
    title: "Historique",
    events: [["2026-12-22", "Mise en service du site et des clés."]],
  },
  other: { href: "/", lang: "en", label: "English" },
};

export const urlOf = (text: Text): string => `${SITE}${text.path}`;
