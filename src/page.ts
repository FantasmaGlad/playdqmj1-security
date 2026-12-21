import type { KeyFacts } from "./key.ts";
import { GAME, MAIL, POLICY, REPOSITORY, SITE } from "./links.ts";
import { type Term, type Text, urlOf } from "./text.ts";

export type SiteKeys = { security: KeyFacts; release: KeyFacts };

type FileLink = { href: string; name: string };

const ENTITIES: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" };

export function escape(text: string): string {
  return text.replace(/[&<>"]/g, (char) => ENTITIES[char] ?? char);
}

function head(text: Text): string {
  return `<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escape(text.title)}</title>
<meta name="description" content="${escape(text.description)}">
<link rel="canonical" href="${urlOf(text)}">
<link rel="alternate" hreflang="en" href="${SITE}/">
<link rel="alternate" hreflang="fr" href="${SITE}/fr/">
<link rel="icon" href="/icon.svg" type="image/svg+xml">
<link rel="stylesheet" href="/site.css">
<script src="/copy.js" defer></script>
</head>`;
}

function terms(list: readonly Term[]): string {
  const rows = list.map(([term, value]) => `<dt>${escape(term)}</dt><dd>${escape(value)}</dd>`);
  return `<dl>\n${rows.join("\n")}\n</dl>`;
}

function keySection(title: string, text: Text, key: KeyFacts, files: readonly FileLink[]): string {
  const links = files.map(({ href, name }) => `<a href="${href}">${name}</a>`).join(" · ");
  const { labels } = text;
  return `<section>
<h2>${escape(title)}</h2>
<dl>
<dt>${escape(labels.identity)}</dt><dd>${escape(key.identity)}</dd>
<dt>${escape(labels.fingerprint)}</dt><dd><code>${key.fingerprint}</code></dd>
<dt>${escape(labels.algorithms)}</dt><dd>${key.algorithms.join(", ")}</dd>
<dt>${escape(labels.expires)}</dt><dd>${key.expires}</dd>
<dt>${escape(labels.files)}</dt><dd>${links}</dd>
</dl>
</section>`;
}

function commands(lines: readonly string[]): string {
  return `<pre><code>${escape(lines.join("\n"))}</code></pre>`;
}

function reportSection({ report }: Text): string {
  return `<section>
<h2>${escape(report.title)}</h2>
<p>${report.steps[0]}</p>
${commands([`gpg --locate-keys ${MAIL}`, `gpg --fingerprint ${MAIL}`])}
<p>${report.steps[1]}</p>
${commands([`gpg --armor --encrypt --recipient ${MAIL} ${report.file}`])}
<p>${report.steps[2]}</p>
</section>`;
}

function verifySection({ verify }: Text): string {
  return `<section>
<h2>${escape(verify.title)}</h2>
<p>${escape(verify.intro)}</p>
${commands([
  `curl --fail --remote-name ${SITE}/release.asc`,
  "gpg --import release.asc",
  "gpg --verify SHA256SUMS.asc SHA256SUMS",
  "sha256sum --check --ignore-missing SHA256SUMS",
])}
<p>${escape(verify.outro)}</p>
</section>`;
}

function footer({ other }: Text): string {
  return `<footer>
<p><a href="${GAME}">play.dqmj1.wiki</a> · <a href="${REPOSITORY}">GitHub</a> · <a href="${other.href}" lang="${other.lang}" hreflang="${other.lang}">${escape(other.label)}</a></p>
</footer>`;
}

export function renderPage(text: Text, keys: SiteKeys): string {
  const securityFiles = [
    { href: "/security.asc", name: "security.asc" },
    { href: "/.well-known/security.txt", name: "security.txt" },
  ];
  return `<!doctype html>
<html lang="${text.lang}">
${head(text)}
<body data-copy="${escape(text.copy[0])}" data-copied="${escape(text.copy[1])}">
<main>
<header>
<h1>${escape(text.title)}</h1>
<p class="lead">${escape(text.lead)}</p>
</header>
${keySection(text.reportKey, text, keys.security, securityFiles)}
${reportSection(text)}
${keySection(text.releaseKey, text, keys.release, [{ href: "/release.asc", name: "release.asc" }])}
${verifySection(text)}
<section>
<h2>${escape(text.scope.title)}</h2>
${terms(text.scope.terms)}
<p>${escape(text.scope.policy)} <a href="${POLICY}">SECURITY.md</a>.</p>
</section>
<section>
<h2>${escape(text.history.title)}</h2>
${terms(text.history.events)}
</section>
</main>
${footer(text)}
</body>
</html>
`;
}
