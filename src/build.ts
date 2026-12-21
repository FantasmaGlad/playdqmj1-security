import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { robots, sitemap } from "./crawlers.ts";
import { readKey } from "./key.ts";
import { renderPage, type SiteKeys } from "./page.ts";
import { EN, FR, urlOf } from "./text.ts";

const root = join(import.meta.dirname, "..");
const output = join(root, "dist");
const publicFile = (name: string): string => readFileSync(join(root, "public", name), "utf8");

rmSync(output, { recursive: true, force: true });
cpSync(join(root, "public"), output, { recursive: true });
const keys: SiteKeys = {
  security: readKey(publicFile("security.asc")),
  release: readKey(publicFile("release.asc")),
};
for (const text of [EN, FR]) {
  const target = join(output, text.path, "index.html");
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, renderPage(text, keys));
}
writeFileSync(join(output, "robots.txt"), robots);
writeFileSync(join(output, "sitemap.xml"), sitemap([EN, FR].map(urlOf)));
