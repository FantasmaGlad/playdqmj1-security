import type { Locale } from "../text.ts";
import { PAGE } from "./page.ts";

export const FR: Locale = {
  lang: "fr",
  territory: "fr_FR",
  name: "Français",
  missing: "Cette page n’existe pas.",
  share: { title: "Sécurité de PlayDQMJ1", lines: ["Signaler une faille, vérifier une version"] },
  footer: {
    label: "Plan du site",
    rights:
      "Projet de fans non officiel, sans lien avec SQUARE ENIX. Tous les droits sur Dragon Quest Monsters: Joker et sa musique appartiennent à ARMOR PROJECT, BIRD STUDIO, SQUARE ENIX et SUGIYAMA KOBO.",
    game: { title: "Jeu", play: "Ouvrir la visionneuse", leaderboards: "Classements", replays: "Rediffusions", status: "État du serveur" },
    project: {
      title: "Projet",
      about: "À propos du projet",
      source: "Code source",
      copy: "Copie de secours sur Codeberg",
      decompilation: "Décompilation",
      music: "Atelier de musique",
      packages: "Paquets",
      contribute: "Contribuer",
      report: "Signaler une faille",
    },
    languages: "Langues",
  },
  page: PAGE,
};
