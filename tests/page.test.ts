import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readdirSync } from "node:fs";
import { test } from "node:test";
import { escape } from "../src/escape.ts";
import { SITE } from "../src/links.ts";
import { pathOf } from "../src/locales/index.ts";
import { KEYS, PAGES, read } from "./pages.ts";

const commandsOf = (html: string): string[] =>
  [...html.matchAll(/<pre><code>([^<]+)<\/code><\/pre>/g)].flatMap(([, block = ""]) => block.split("\n"));

test("each key is shown under its own title, with its own file", () => {
  for (const { locale, html } of PAGES) {
    for (const [title, key, file] of [
      [locale.page.reportKey, KEYS.security, "/security.asc"],
      [locale.page.releaseKey, KEYS.release, "/release.asc"],
      [locale.page.packagesKey.title, KEYS.packages, "/packages.asc"],
    ] as const) {
      const section = html.split("<section>").find((part) => part.startsWith(`\n<h2>${title}</h2>`));
      assert.ok(section, `${locale.lang}: ${title}`);
      assert.deepEqual(section.match(/<code>[^<]+<\/code>/g), [`<code>${key.fingerprint}</code>`]);
      assert.ok(section.includes(escape(key.identity)) && section.includes(`<a href="${file}">`));
    }
  }
});

test("each README gives the fingerprints of the page", () => {
  for (const { locale } of PAGES) {
    const readme = read(locale.lang === "en" ? "../README.md" : `../docs/README.${locale.lang}.md`);
    const rows = [...readme.matchAll(/\/(\w+)\.asc\) \| `([^`]+)`<br>`([^`]+)` \|/g)].map(([, file, first, last]) => [file, `${first} ${last}`]);
    assert.deepEqual(rows, Object.entries(KEYS).map(([file, { fingerprint }]) => [file, fingerprint]), locale.lang);
  }
});

test("the footer says that the project is unofficial and whom the rights belong to", () => {
  for (const { locale, html } of PAGES) {
    assert.ok(html.slice(html.indexOf("<footer>")).includes(`<p class="rights">${locale.footer.rights}</p>`), locale.lang);
    for (const holder of ["ARMOR PROJECT", "BIRD STUDIO", "SQUARE ENIX", "SUGIYAMA KOBO"]) assert.ok(locale.footer.rights.includes(holder), `${locale.lang}: ${holder}`);
  }
});

test("the footer holds the links that every site of the project shares, in their order", () => {
  for (const { locale, html } of PAGES) {
    const own = pathOf(locale);
    const footer = html.slice(html.indexOf("<footer>"));
    const { game, project } = locale.footer;
    assert.deepEqual([...footer.matchAll(/<a href="([^"]+)"[^>]*>([^<]*)<\/a>/g)].map(([, href, label]) => [href, label]), [
      [`https://play.dqmj1.wiki${own}`, escape(game.play)],
      [`https://play.dqmj1.wiki${own}leaderboards`, escape(game.leaderboards)],
      [`https://play.dqmj1.wiki${own}replays`, escape(game.replays)],
      [`https://play.dqmj1.wiki${own}status`, escape(game.status)],
      [`https://dqmj1.wiki${own}project/`, escape(project.about)],
      ["https://github.com/FantasmaGlad/playdqmj1-security", escape(project.source)],
      ["https://codeberg.org/FantasmaGlad/playdqmj1-security", escape(project.copy)],
      [`https://reverse.dqmj1.wiki${own}`, escape(project.decompilation)],
      [`https://music.dqmj1.wiki${own}`, escape(project.music)],
      [`https://packages.dqmj1.wiki${own}`, escape(project.packages)],
      ["https://github.com/FantasmaGlad/playdqmj1-security/blob/main/docs/CONTRIBUTING.md", escape(project.contribute)],
      [own, escape(project.report)],
      ["/", "English"],
      ["/fr/", "Français"],
      ["/ja/", "日本語"],
    ]);
    assert.ok(footer.includes(`<a href="${own}" aria-current="page">${locale.footer.project.report}</a>`), locale.lang);
  }
});

test("the text keeps its size whatever the window", () => {
  const sizes = [...read("site.css").matchAll(/font(?:-size)?: ([^;]+);/g)].map(([, size = ""]) => size);
  assert.ok(sizes.length > 0);
  for (const size of sizes) assert.doesNotMatch(size, /\d(vh|vw|vmin|vmax|dvh|svh|lvh)|clamp/, size);
});

test("every language gives the same commands and the same addresses", () => {
  for (const { locale, html } of PAGES) {
    assert.deepEqual(commandsOf(html), [
      "curl --fail --remote-name https://security.dqmj1.wiki/security.asc",
      "gpg --show-keys --with-fingerprint security.asc",
      `gpg --armor --encrypt --recipient-file security.asc ${locale.page.report.file}`,
      "curl --fail --remote-name https://security.dqmj1.wiki/release.asc",
      "gpg --show-keys --with-fingerprint release.asc",
      "gpg --dearmor &lt; release.asc &gt; release.gpg &amp;&amp; gpgv --keyring ./release.gpg SHA256SUMS.asc SHA256SUMS &amp;&amp; sha256sum --check --ignore-missing SHA256SUMS",
      "gh attestation verify playdqmj1_amd64.deb --repo FantasmaGlad/playdqmj1-client",
    ]);
    for (const sentence of [locale.page.report.steps[0], locale.page.verify.outro]) assert.match(sentence, /gpg/, locale.lang);
    for (const address of [
      "https://github.com/FantasmaGlad/playdqmj1-client/security/advisories/new",
      "https://github.com/FantasmaGlad/playdqmj1-client/security/policy",
      "mailto:security@dqmj1.wiki",
    ]) {
      assert.ok(html.includes(`<a href="${address}"`), `${locale.lang}: ${address}`);
    }
  }
});

test("a page runs one script file and holds no inline style, so that the policy can refuse the rest", () => {
  for (const { html } of PAGES) {
    const scripts = [...html.matchAll(/<script\b([^>]*)>/gi)].map(([, attributes = ""]) => attributes.trim());
    const run = scripts.filter((attributes) => attributes !== 'type="application/ld+json"');
    assert.deepEqual(run, ['src="/copy.js" defer']);
    for (const refused of ["<style", " style=", " onclick=", " onload=", "javascript:"]) {
      assert.ok(!html.includes(refused), refused);
    }
  }
  execFileSync(process.execPath, ["--check", new URL("../public/copy.js", import.meta.url).pathname]);
});

test("text is escaped", () => {
  assert.equal(escape(`<a href="x">&`), "&lt;a href=&quot;x&quot;&gt;&amp;");
});

test("the files that name the site and its search key agree with it", () => {
  assert.equal(read("CNAME").trim(), new URL(SITE).host);
  const publication = read("../.github/workflows/pages.yml");
  assert.ok(publication.includes(` scripts/announce.sh ${new URL(SITE).host} public <<< `));
  assert.ok(publication.includes(`(scripts/changed-addresses.sh dist/sitemap.xml ${SITE}/sitemap.xml)`));
  const keys = readdirSync(new URL("../public", import.meta.url)).filter((name) => /^[0-9a-f]{32}\.txt$/.test(name));
  assert.equal(keys.length, 1);
  assert.equal(`${read(keys[0] ?? "")}.txt`, keys[0]);
});

test("no identity, fingerprint or address widens a narrow page", () => {
  const css = read("site.css");
  assert.match(css, /\ndd \{[^}]*overflow-wrap: anywhere;/);
  assert.match(css, /@media \(max-width: 600px\) \{[^]*?dl \{ grid-template-columns: minmax\(0, 1fr\); \}/);
});
