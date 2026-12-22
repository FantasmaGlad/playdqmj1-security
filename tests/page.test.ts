import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { escape } from "../src/escape.ts";
import { readKey } from "../src/key.ts";
import { LOCALES } from "../src/locales/index.ts";
import { renderPage } from "../src/page.ts";

const read = (name: string): string => readFileSync(new URL(`../public/${name}`, import.meta.url), "utf8");
const keys = { security: readKey(read("security.asc")), release: readKey(read("release.asc")) };

test("every language gives the two fingerprints, the report link and the commands", () => {
  for (const locale of LOCALES) {
    const html = renderPage(locale, keys);
    for (const expected of [
      `<html lang="${locale.lang}">`,
      keys.security.fingerprint,
      keys.release.fingerprint,
      "playdqmj1-client/security/advisories/new",
      "curl --fail --remote-name https://security.dqmj1.wiki/security.asc",
      "gpg --import security.asc",
      "gpg --fingerprint security@dqmj1.wiki",
      "gpg --verify SHA256SUMS.asc SHA256SUMS",
      "PlayDQMJ1 Security &lt;security@dqmj1.wiki&gt;",
    ]) {
      assert.ok(html.includes(expected), `${locale.lang}: ${expected}`);
    }
  }
});

test("a page runs one script file and holds no inline style, so that the policy can refuse the rest", () => {
  for (const locale of LOCALES) {
    const html = renderPage(locale, keys);
    const scripts = [...html.matchAll(/<script\b([^>]*)>/gi)].map(([, attributes = ""]) => attributes.trim());
    const run = scripts.filter((attributes) => attributes !== 'type="application/ld+json"');
    assert.deepEqual(run, ['src="/copy.js" defer']);
    for (const refused of ["<style", " style=", " onclick=", " onload=", "javascript:"]) {
      assert.ok(!html.includes(refused), refused);
    }
  }
});

test("text is escaped", () => {
  assert.equal(escape(`<a href="x">&`), "&lt;a href=&quot;x&quot;&gt;&amp;");
});
