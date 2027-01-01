#!/usr/bin/env bash
set -euo pipefail
readonly SITE=https://security.dqmj1.wiki
readonly CONTACT=.well-known/security.txt
readonly HEADERS=("strict-transport-security: max-age=[0-9]{7}" "x-content-type-options: nosniff" "content-security-policy: default-src 'none';.* frame-ancestors 'none'")
root=$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)
work=$(mktemp -d)
trap 'rm -rf "${work:?}"' EXIT
failures=0

fail() {
  echo "FAILED $1" >&2
  failures=$((failures + 1))
}

matches() {
  local url=$1 file=$2
  shift 2
  curl --silent --show-error --proto '=https' --retry 3 --max-time 30 "$@" "$url" -o "$work/file" && cmp "$work/file" "$file" >&2
}

compare() {
  if matches "$1" "$2" --fail --dump-header "$work/answers"; then
    awk '/^HTTP\// { last = "" } { last = last $0 "\n" } END { printf "%s", last }' "$work/answers" > "$work/headers"
    echo "$1 matches"
  else
    fail "$1 is not the file of the repository"
    return 1
  fi
}

node "$root/src/build.ts"
while read -r file; do
  address="$SITE/${file%index.html}"
  compare "$address" "$root/dist/$file" || continue
  for header in "${HEADERS[@]}"; do
    grep --quiet --ignore-case --extended-regexp "^$header" "$work/headers" || fail "$address has no header $header"
  done
done < <(cd "$root/dist" && find . -type f ! -name CNAME ! -name 404.html -printf '%P\n' | sort)

for host in play.dqmj1.wiki dqmj1.wiki reverse.dqmj1.wiki music.dqmj1.wiki packages.dqmj1.wiki; do
  compare "https://$host/$CONTACT" "$root/public/$CONTACT" || true
done
compare "https://packages.dqmj1.wiki/playdqmj1.asc" "$root/public/packages.asc" || true

if answer=$(matches "$SITE/absent" "$root/dist/404.html" --write-out '%{http_code}') && [ "$answer" = 404 ]; then
  echo "an absent address answers 404 with the page of the repository"
else
  fail "an absent address answers ${answer:-nothing}"
fi

[ "$failures" -eq 0 ] || { echo "$failures failures" >&2 && exit 1; }
