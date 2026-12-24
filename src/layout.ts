import { escape } from "./escape.ts";
import { FAVICON } from "./favicon.ts";
import { GAME, MUSIC, PACKAGES, PROJECT, REPOSITORY, ROM_MAP } from "./links.ts";
import { DEFAULT_LOCALE, LOCALES, pathOf, urlOf } from "./locales/index.ts";
import type { Locale } from "./locales/text.ts";
import { shareImage } from "./share.ts";
import { siteName } from "./structured.ts";

export type Frame = {
  locale: Locale;
  path: string;
  title: string;
  description: string;
  lead: string;
  content: string;
  script?: { source: string; labels: readonly [string, string] };
};

function alternates(path: string): string[] {
  const links = LOCALES.map((locale) => [locale.lang, urlOf(locale, path)]);
  return [...links, ["x-default", urlOf(DEFAULT_LOCALE, path)]].map(
    ([language, href]) => `<link rel="alternate" hreflang="${language}" href="${href}">`,
  );
}

function sharing({ locale, path, title, description }: Frame): string[] {
  const properties = [
    ["og:type", "website"],
    ["og:site_name", DEFAULT_LOCALE.page.title],
    ["og:title", title],
    ["og:description", description],
    ["og:url", urlOf(locale, path)],
    ["og:locale", locale.territory],
    ...LOCALES.filter((other) => other !== locale).map((other) => ["og:locale:alternate", other.territory]),
  ];
  return properties.map(([name, value = ""]) => `<meta property="${name}" content="${escape(value)}">`);
}

function head(frame: Frame): string {
  const { locale, path, title, description, script } = frame;
  return [
    '<meta charset="utf-8">',
    '<meta name="viewport" content="width=device-width, initial-scale=1">',
    `<title>${escape(title)}</title>`,
    `<meta name="description" content="${escape(description)}">`,
    `<link rel="canonical" href="${urlOf(locale, path)}">`,
    ...alternates(path),
    ...sharing(frame),
    ...shareImage(locale),
    ...(path === "/" && locale === DEFAULT_LOCALE ? [siteName()] : []),
    ...FAVICON,
    '<link rel="stylesheet" href="/site.css">',
    ...(script ? [`<script src="${script.source}" defer></script>`] : []),
  ].join("\n");
}

function footer({ locale, path }: Frame): string {
  const languages = LOCALES.filter((other) => other !== locale).map(
    (other) =>
      `<a href="${pathOf(other, path)}" lang="${other.lang}" hreflang="${other.lang}">${escape(other.name)}</a>`,
  );
  const links = [
    `<a href="${PROJECT}${pathOf(locale, "/")}">dqmj1.wiki</a>`,
    `<a href="${GAME}${pathOf(locale, "/")}">play.dqmj1.wiki</a>`,
    `<a href="${ROM_MAP}${pathOf(locale, "/")}">reverse.dqmj1.wiki</a>`,
    `<a href="${MUSIC}${pathOf(locale, "/")}">music.dqmj1.wiki</a>`,
    `<a href="${PACKAGES}${pathOf(locale, "/")}">packages.dqmj1.wiki</a>`,
    `<a href="${REPOSITORY}">GitHub</a>`,
    ...languages,
  ];
  return `<footer>\n<p>${links.join(" · ")}</p>\n<p class="rights">${escape(locale.rights)}</p>\n</footer>`;
}

export function renderFrame(frame: Frame): string {
  const { locale, title, lead, content, script } = frame;
  const labels = script
    ? ` data-copy="${escape(script.labels[0])}" data-copied="${escape(script.labels[1])}"`
    : "";
  return `<!doctype html>
<html lang="${locale.lang}">
<head>
${head(frame)}
</head>
<body${labels}>
<main>
<header>
<h1>${escape(title)}</h1>
<p class="lead">${escape(lead)}</p>
</header>
${content}
</main>
${footer(frame)}
</body>
</html>
`;
}
