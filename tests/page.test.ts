import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { robots, sitemap } from "../src/crawlers.ts";
import { readKey } from "../src/key.ts";
import { escape, renderPage } from "../src/page.ts";
import { EN, FR, urlOf } from "../src/text.ts";

const read = (name: string): string => readFileSync(new URL(`../public/${name}`, import.meta.url), "utf8");
const keys = { security: readKey(read("security.asc")), release: readKey(read("release.asc")) };

test("both languages give the two fingerprints, the report link and the commands", () => {
  for (const text of [EN, FR]) {
    const html = renderPage(text, keys);
    for (const expected of [
      `<html lang="${text.lang}">`,
      keys.security.fingerprint,
      keys.release.fingerprint,
      "playdqmj1-client/security/advisories/new",
      "gpg --locate-keys security@dqmj1.wiki",
      "gpg --verify SHA256SUMS.asc SHA256SUMS",
      "PlayDQMJ1 Security &lt;security@dqmj1.wiki&gt;",
    ]) {
      assert.ok(html.includes(expected), `${text.lang}: ${expected}`);
    }
  }
});

test("pages hold no inline script or style, so that the policy can refuse them", () => {
  for (const text of [EN, FR]) {
    const html = renderPage(text, keys);
    assert.equal(html.split("<script").length, 2);
    assert.ok(html.includes('<script src="/copy.js" defer></script>'));
    for (const refused of ["<style", " style=", " onclick=", " onload=", "javascript:"]) {
      assert.ok(!html.includes(refused), refused);
    }
  }
});

test("text is escaped", () => {
  assert.equal(escape(`<a href="x">&`), "&lt;a href=&quot;x&quot;&gt;&amp;");
});

test("the sitemap lists both languages", () => {
  const xml = sitemap([EN, FR].map(urlOf));
  assert.ok(xml.includes("<loc>https://security.dqmj1.wiki/</loc>"));
  assert.ok(xml.includes("<loc>https://security.dqmj1.wiki/fr/</loc>"));
  assert.ok(robots.endsWith("Sitemap: https://security.dqmj1.wiki/sitemap.xml\n"));
});
