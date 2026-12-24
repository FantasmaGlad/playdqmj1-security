import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { robots, sitemap } from "./crawlers.ts";
import { HOME } from "./home.ts";
import { readKey } from "./key.ts";
import { LOCALES, pathOf, urlOf } from "./locales/index.ts";
import { renderMissing } from "./missing.ts";
import { renderPage, type SiteKeys } from "./page.ts";

const root = join(import.meta.dirname, "..");
const output = join(root, "dist");
const publicFile = (name: string): string => readFileSync(join(root, "public", name), "utf8");

rmSync(output, { recursive: true, force: true });
cpSync(join(root, "public"), output, { recursive: true });
const keys: SiteKeys = {
  security: readKey(publicFile("security.asc")),
  release: readKey(publicFile("release.asc")),
  packages: readKey(publicFile("packages.asc")),
};
const write = (path: string, html: string): void => {
  const target = join(output, path, "index.html");
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, html);
};
for (const locale of LOCALES) {
  write(pathOf(locale), renderPage(locale, keys));
}
const addresses = LOCALES.map((locale) => ({ url: urlOf(locale), changed: HOME.changed }));
writeFileSync(join(output, "404.html"), renderMissing());
writeFileSync(join(output, "robots.txt"), robots);
writeFileSync(join(output, "sitemap.xml"), sitemap(addresses));
