import { readFileSync } from "node:fs";
import { HOME } from "../src/home.ts";
import { readKey } from "../src/key.ts";
import { LOCALES } from "../src/locales/index.ts";
import { renderPage } from "../src/page.ts";

export const read = (name: string): string => readFileSync(new URL(`../public/${name}`, import.meta.url), "utf8");

export const KEYS = { security: readKey(read("security.asc")), release: readKey(read("release.asc")), packages: readKey(read("packages.asc")) };

export const PAGES = LOCALES.map((locale) => ({ locale, path: HOME.path, html: renderPage(locale, KEYS) }));
