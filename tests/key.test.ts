import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { readKey } from "../src/key.ts";

const read = (name: string): string => readFileSync(new URL(`../public/${name}`, import.meta.url), "utf8");

test("reads the published keys as gpg --show-keys does", () => {
  assert.deepEqual(readKey(read("security.asc")), {
    fingerprint: "EE53 031A 96AC F37A 4650 666E E5E2 E368 F2A1 F706",
    identity: "PlayDQMJ1 Security <security@dqmj1.wiki>",
    algorithms: ["Ed25519", "Curve25519"],
    expires: "2028-12-20",
  });
  const release = readKey(read("release.asc"));
  assert.equal(release.fingerprint, "7AF3 AFFC F710 2D5D 244F 1D6F 73F4 573A 6E27 8260");
  assert.deepEqual(release.algorithms, ["Ed25519", "Ed25519"]);
  const packages = readKey(read("packages.asc"));
  assert.equal(packages.fingerprint, "A27F A0A4 DAA2 F603 4655 E4AA 0C99 988C 5166 3D2D");
  assert.equal(packages.expires, "2031-12-23");
});

test("security.txt names the security key and expires before it, within a year", () => {
  const key = readKey(read("security.asc"));
  const text = read(".well-known/security.txt");
  assert.ok(text.includes(`openpgp4fpr:${key.fingerprint.replaceAll(" ", "").toLowerCase()}`));
  const expires = text.match(/^Expires: (\d{4}-\d{2}-\d{2})T/m)?.[1] ?? "";
  const today = new Date().toISOString().slice(0, 10);
  const nextYear = new Date();
  nextYear.setUTCFullYear(nextYear.getUTCFullYear() + 1);
  assert.ok(expires > today && expires <= key.expires && expires <= nextYear.toISOString().slice(0, 10), expires);
});

test("refuses a file without a key", () => {
  assert.throws(() => readKey("-----BEGIN PGP PUBLIC KEY BLOCK-----\n\n=AAAA\n"));
});
