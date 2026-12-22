import { SITE } from "../links.ts";
import { EN } from "./en/index.ts";
import { FR } from "./fr/index.ts";
import { JA } from "./ja/index.ts";
import type { Locale } from "./text.ts";

export const DEFAULT_LOCALE = EN;
export const LOCALES: readonly Locale[] = [DEFAULT_LOCALE, FR, JA];

export const pathOf = (locale: Locale, path = "/"): string =>
  locale === DEFAULT_LOCALE ? path : `/${locale.lang}${path}`;

export const urlOf = (locale: Locale, path = "/"): string => `${SITE}${pathOf(locale, path)}`;
