import { ADVISORY, MAIL } from "../../links.ts";
import type { Page } from "../text.ts";

export const PAGE: Page = {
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
};
