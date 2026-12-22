import { SITE } from "./links.ts";
import { DEFAULT_LOCALE } from "./locales/index.ts";

export function siteName(): string {
  const facts = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: DEFAULT_LOCALE.page.title,
    alternateName: new URL(SITE).host,
    url: `${SITE}/`,
  };
  return `<script type="application/ld+json">${JSON.stringify(facts).replaceAll("<", "\\u003c")}</script>`;
}
