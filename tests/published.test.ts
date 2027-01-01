import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { chmodSync, cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import test, { type TestContext } from "node:test";

const HOSTS = ["security.dqmj1.wiki", "play.dqmj1.wiki", "dqmj1.wiki", "reverse.dqmj1.wiki", "music.dqmj1.wiki", "packages.dqmj1.wiki"];
const CONTACT = ".well-known/security.txt";
const PACKAGES_KEY = "packages.dqmj1.wiki/playdqmj1.asc";
const POLICY = "content-security-policy: default-src 'none'; frame-ancestors 'none'";
const HEADERS = ["strict-transport-security: max-age=31536000", "x-content-type-options: nosniff", POLICY];
const CURL = `#!/usr/bin/env bash
set -euo pipefail
status=200
while [ "$#" -gt 0 ]; do
  case $1 in
    -o) out=$2; shift ;;
    --dump-header) headers=$2; shift ;;
    --write-out) format=$2; shift ;;
    --fail) strict=1 ;;
    https://*) url=$1 ;;
  esac
  shift
done
file=$SERVED/\${url#https://}
[ "\${file%/}" = "$file" ] || file=\${file}index.html
if [ ! -f "$file" ]; then
  status=404
  [ -z "\${strict:-}" ] || exit 22
  file=$SERVED/security.dqmj1.wiki/404.html
fi
cp "$file" "$out"
[ -z "\${headers:-}" ] || cp "$SERVED/headers" "$headers"
[ -z "\${format:-}" ] || printf '%s' "$status"
`;

interface Served {
  readonly write: (path: string, content: string) => void;
  readonly remove: (path: string) => void;
  readonly check: () => { status: number | null; failures: string[] };
}

function published(t: TestContext): Served {
  const work = mkdtempSync(join(tmpdir(), "published-"));
  t.after(() => rmSync(work, { recursive: true, force: true }));
  const served = join(work, "served");
  execFileSync("node", ["src/build.ts"]);
  cpSync("dist", join(served, "security.dqmj1.wiki"), { recursive: true });
  for (const host of HOSTS) cpSync(join("public", CONTACT), join(served, host, CONTACT));
  cpSync("public/packages.asc", join(served, PACKAGES_KEY));
  const write = (path: string, content: string): void => {
    mkdirSync(dirname(join(served, path)), { recursive: true });
    writeFileSync(join(served, path), content);
  };
  write("headers", `${HEADERS.join("\n")}\n`);
  writeFileSync(join(work, "curl"), CURL);
  chmodSync(join(work, "curl"), 0o755);
  const env = { ...process.env, PATH: `${work}:${process.env["PATH"]}`, SERVED: served };
  return {
    write,
    remove: (path) => rmSync(join(served, path)),
    check: () => {
      const { status, stderr } = spawnSync("bash", ["scripts/check-published.sh"], { env, encoding: "utf8" });
      return { status, failures: stderr.split("\n").filter((line) => line.startsWith("FAILED ")) };
    },
  };
}

test("the site of the repository passes", (t) => {
  assert.deepEqual(published(t).check(), { status: 0, failures: [] });
});

test("each built page shows the fingerprint of each key", () => {
  execFileSync("node", ["src/build.ts"]);
  const fingerprints = [
    "EE53 031A 96AC F37A 4650 666E E5E2 E368 F2A1 F706",
    "7AF3 AFFC F710 2D5D 244F 1D6F 73F4 573A 6E27 8260",
    "A27F A0A4 DAA2 F603 4655 E4AA 0C99 988C 5166 3D2D",
  ];
  for (const page of ["index.html", "fr/index.html", "ja/index.html"]) {
    const shown = [...readFileSync(join("dist", page), "utf8").matchAll(/<code>((?:[0-9A-F]{4} ?){10})<\/code>/g)].map(([, fingerprint]) => fingerprint);
    assert.deepEqual(shown, fingerprints, page);
  }
});

test("every altered, missing or misdirected file is named, whatever comes first", (t) => {
  const site = published(t);
  site.write("security.dqmj1.wiki/index.html", "<title>another page</title>");
  site.write("security.dqmj1.wiki/404.html", "<title>another page</title>");
  for (const path of ["security.dqmj1.wiki/ja/index.html", "security.dqmj1.wiki/copy.js", `play.dqmj1.wiki/${CONTACT}`]) site.remove(path);
  const { status, failures } = site.check();
  assert.equal(status, 1);
  assert.deepEqual(failures.toSorted(), [
    "FAILED https://security.dqmj1.wiki/copy.js is not the file of the repository",
    "FAILED https://security.dqmj1.wiki/ is not the file of the repository",
    "FAILED https://security.dqmj1.wiki/ja/ is not the file of the repository",
    `FAILED https://play.dqmj1.wiki/${CONTACT} is not the file of the repository`,
    "FAILED an absent address answers 404",
  ].toSorted());
});

test("the contact file of each site is compared with the signed one", (t) => {
  for (const host of HOSTS) {
    const site = published(t);
    site.write(`${host}/${CONTACT}`, "Contact: mailto:other@example.org");
    const { status, failures } = site.check();
    assert.equal(status, 1);
    assert.ok(failures.includes(`FAILED https://${host}/${CONTACT} is not the file of the repository`), host);
  }
});

test("the key of the package repositories is compared with the one they serve", (t) => {
  const site = published(t);
  site.write(PACKAGES_KEY, "another key");
  assert.deepEqual(site.check(), { status: 1, failures: [`FAILED https://${PACKAGES_KEY} is not the file of the repository`] });
});

test("an address that exists where none should is a failure", (t) => {
  const site = published(t);
  site.write("security.dqmj1.wiki/absent", "found");
  assert.equal(site.check().status, 1);
});

test("the headers are those of the last answer, not of one that failed before it", (t) => {
  const site = published(t);
  const answers = (first: readonly string[], last: readonly string[]): string => [["HTTP/2 503", ...first], ["HTTP/2 200", ...last]].map((lines) => `${lines.join("\r\n")}\r\n\r\n`).join("");
  site.write("headers", answers([], HEADERS));
  assert.deepEqual(site.check(), { status: 0, failures: [] });
  for (const header of HEADERS) {
    site.write("headers", answers(HEADERS, HEADERS.filter((other) => other !== header)));
    const { status, failures } = site.check();
    assert.equal(status, 1, header);
    assert.ok(failures.length > 0 && failures.every((line) => line.includes(`has no header ${header.split(":")[0]}`)), header);
  }
});

test("a page without one of its security headers is a failure", (t) => {
  for (const header of HEADERS) {
    const site = published(t);
    site.write("headers", `${HEADERS.filter((other) => other !== header).join("\n")}\n`);
    const { status, failures } = site.check();
    assert.equal(status, 1);
    assert.ok(failures.every((line) => line.includes(`has no header ${header.split(":")[0]}`)), failures[0]);
  }
});
