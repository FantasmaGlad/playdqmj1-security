export type Term = readonly [string, string];

export type Page = {
  copy: readonly [string, string];
  title: string;
  description: string;
  lead: string;
  labels: { identity: string; fingerprint: string; algorithms: string; expires: string; files: string };
  reportKey: string;
  report: { title: string; steps: readonly [string, string, string]; file: string };
  releaseKey: string;
  verify: { title: string; intro: string; outro: string; origin: string };
  packagesKey: { title: string; use: string };
  scope: { title: string; terms: readonly Term[]; policy: string };
  history: { title: string; events: readonly Term[] };
};

export type Locale = {
  lang: string;
  territory: string;
  name: string;
  missing: string;
  share: { title: string; lines: readonly string[] };
  footer: {
    label: string;
    rights: string;
    game: { title: string; play: string; leaderboards: string; replays: string; status: string };
    project: { title: string; about: string; source: string; copy: string; decompilation: string; music: string; packages: string; contribute: string; report: string };
    languages: string;
  };
  page: Page;
};
