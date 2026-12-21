#!/usr/bin/env bash
set -euo pipefail
root=$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)
work=$(mktemp -d)
trap 'rm -rf "${work:?}"' EXIT

compare() {
  local url=$1 file=$2
  curl --fail --silent --show-error --location --proto '=https' --retry 3 --max-time 30 "$url" -o "$work/file"
  cmp "$work/file" "$root/public/$file"
  echo "$url matches"
}

compare https://security.dqmj1.wiki/security.asc security.asc
compare https://security.dqmj1.wiki/release.asc release.asc
for host in security.dqmj1.wiki play.dqmj1.wiki dqmj1.wiki; do
  compare "https://$host/.well-known/security.txt" .well-known/security.txt
done
