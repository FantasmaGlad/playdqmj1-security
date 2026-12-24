import { escape } from "./escape.ts";
import { HOME } from "./home.ts";
import type { KeyFacts } from "./key.ts";
import { renderFrame } from "./layout.ts";
import { POLICY, SITE } from "./links.ts";
import type { Locale, Page, Term } from "./locales/text.ts";

export type SiteKeys = { security: KeyFacts; release: KeyFacts; packages: KeyFacts };

type FileLink = { href: string; name: string };

function terms(list: readonly Term[]): string {
  const rows = list.map(([term, value]) => `<dt>${escape(term)}</dt><dd>${escape(value)}</dd>`);
  return `<dl>\n${rows.join("\n")}\n</dl>`;
}

function keySection(title: string, text: Page, key: KeyFacts, files: readonly FileLink[], use?: string): string {
  const links = files.map(({ href, name }) => `<a href="${href}">${name}</a>`).join(" · ");
  const { labels } = text;
  return `<section>
<h2>${escape(title)}</h2>${use ? `\n<p>${escape(use)}</p>` : ""}
<dl>
<dt>${escape(labels.identity)}</dt><dd>${escape(key.identity)}</dd>
<dt>${escape(labels.fingerprint)}</dt><dd><code>${key.fingerprint}</code></dd>
<dt>${escape(labels.algorithms)}</dt><dd>${[...new Set(key.algorithms)].join(", ")}</dd>
<dt>${escape(labels.expires)}</dt><dd>${key.expires}</dd>
<dt>${escape(labels.files)}</dt><dd>${links}</dd>
</dl>
</section>`;
}

function commands(lines: readonly string[]): string {
  return `<pre><code>${escape(lines.join("\n"))}</code></pre>`;
}

function reportSection({ report }: Page): string {
  return `<section>
<h2>${escape(report.title)}</h2>
<p>${report.steps[0]}</p>
${commands([
  `curl --fail --remote-name ${SITE}/security.asc`,
  "gpg --show-keys --with-fingerprint security.asc",
])}
<p>${report.steps[1]}</p>
${commands([`gpg --armor --encrypt --recipient-file security.asc ${report.file}`])}
<p>${report.steps[2]}</p>
</section>`;
}

function verifySection({ verify }: Page): string {
  return `<section>
<h2>${escape(verify.title)}</h2>
<p>${escape(verify.intro)}</p>
${commands([
  `curl --fail --remote-name ${SITE}/release.asc`,
  "gpg --show-keys --with-fingerprint release.asc",
  "gpg --dearmor < release.asc > release.gpg && gpgv --keyring ./release.gpg SHA256SUMS.asc SHA256SUMS && sha256sum --check --ignore-missing SHA256SUMS",
])}
<p>${escape(verify.outro)}</p>
<p>${escape(verify.origin)}</p>
${commands(["gh attestation verify playdqmj1_amd64.deb --repo FantasmaGlad/playdqmj1-client"])}
</section>`;
}

export function renderPage(locale: Locale, keys: SiteKeys): string {
  const text = locale.page;
  const securityFiles = [
    { href: "/security.asc", name: "security.asc" },
    { href: "/.well-known/security.txt", name: "security.txt" },
  ];
  const content = `${keySection(text.reportKey, text, keys.security, securityFiles)}
${reportSection(text)}
${keySection(text.releaseKey, text, keys.release, [{ href: "/release.asc", name: "release.asc" }])}
${verifySection(text)}
${keySection(text.packagesKey.title, text, keys.packages, [{ href: "/packages.asc", name: "packages.asc" }], text.packagesKey.use)}
<section>
<h2>${escape(text.scope.title)}</h2>
${terms(text.scope.terms)}
<p>${escape(text.scope.policy)} <a href="${POLICY}" lang="en" hreflang="en">SECURITY.md</a>.</p>
</section>
<section>
<h2>${escape(text.history.title)}</h2>
${terms(text.history.events)}
</section>`;
  const { title, description, lead, copy } = text;
  return renderFrame({ locale, path: HOME.path, title, description, lead, content, script: { source: "/copy.js", labels: copy } });
}
