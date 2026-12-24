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
      `1. Ouvrez un <a href="${ADVISORY}">signalement privé sur GitHub</a>. Sans compte GitHub, récupérez la clé. L'empreinte affichée par gpg doit être celle ci-dessus : comparez-les, et arrêtez-vous si gpg dit que la clé est révoquée ou expirée.`,
      "2. Chiffrez le rapport. Joignez votre propre clé publique pour recevoir une réponse chiffrée :",
      `3. Envoyez le fichier chiffré à <a href="mailto:${MAIL}">${MAIL}</a>.`,
    ],
    file: "rapport.txt",
  },
  releaseKey: "Clé des versions",
  verify: {
    title: "Vérifier une version",
    intro:
      "Les sommes de chaque version sont signées par la clé des versions. Placez SHA256SUMS et SHA256SUMS.asc, listés sur GitHub avec les fichiers de la version, à côté du fichier téléchargé, puis lancez dans ce dossier :",
    outro:
      "L'empreinte affichée par gpg doit être celle ci-dessus : comparez-les, et arrêtez-vous si gpg dit que la clé est révoquée ou expirée. La dernière commande doit accepter la signature, puis afficher OK après le nom de votre fichier. Si elle s'arrête avant, le fichier ne vient pas de PlayDQMJ1 : ne l'ouvrez pas.",
    origin:
      "GitHub atteste aussi qu'il a construit chaque fichier à partir du code public. Son outil gh contrôle cette origine, ici pour le paquet Debian du client :",
  },
  packagesKey: {
    title: "Clé des dépôts de paquets",
    use: "Signe les dépôts APT, DNF, Zypper et pacman de packages.dqmj1.wiki, qui montre la même empreinte.",
  },
  scope: {
    title: "Périmètre",
    terms: [
      [
        "Couvert",
        "La dernière version et la branche principale de chaque dépôt PlayDQMJ1, la page d'accueil dqmj1.wiki, la page de jeu et son portail, la carte de la ROM reverse.dqmj1.wiki, l'atelier de musique music.dqmj1.wiki, les dépôts de paquets packages.dqmj1.wiki, le serveur PvP, l'API publique, ce site et les workflows de publication.",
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
