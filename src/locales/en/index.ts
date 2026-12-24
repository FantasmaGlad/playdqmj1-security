import type { Locale } from "../text.ts";
import { PAGE } from "./page.ts";

export const EN: Locale = {
  lang: "en",
  territory: "en_US",
  name: "English",
  missing: "This page does not exist.",
  share: { title: "PlayDQMJ1 security", lines: ["Report a vulnerability, check a release"] },
  footer: {
    label: "Site map",
    rights:
      "Unofficial fan project, not affiliated with SQUARE ENIX. All rights to Dragon Quest Monsters: Joker and its music belong to ARMOR PROJECT, BIRD STUDIO, SQUARE ENIX and SUGIYAMA KOBO.",
    game: { title: "Game", play: "Open the viewer", leaderboards: "Leaderboards", replays: "Replays", status: "Server status" },
    project: {
      title: "Project",
      about: "About the project",
      source: "Source code",
      copy: "Backup copy on Codeberg",
      decompilation: "Decompilation",
      music: "Music workshop",
      packages: "Packages",
      contribute: "Contribute",
      report: "Report a vulnerability",
    },
    languages: "Languages",
  },
  page: PAGE,
};
