#!/usr/bin/env bash
set -euo pipefail
minimum_days=${1:-1}
root=$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)
GNUPGHOME=$(mktemp -d)
export GNUPGHOME
trap 'gpgconf --kill all; rm -rf "${GNUPGHOME:?}"' EXIT

require_time_left() {
  local name=$1 until=$2 left
  left=$(((until - $(date +%s)) / 86400))
  echo "$name: $left days left"
  if [ "$left" -lt "$minimum_days" ]; then
    echo "$name: less than $minimum_days days left" >&2
    exit 1
  fi
}

check_key() {
  local file=$1 expected=$2 listing
  listing=$(gpg --batch --quiet --show-keys --with-colons "$root/public/$file")
  if [ "$(awk -F: '$1 == "fpr" { print $10; exit }' <<<"$listing")" != "$expected" ]; then
    echo "$file: unexpected fingerprint" >&2
    exit 1
  fi
  while read -r until; do
    require_time_left "$file" "$until"
  done < <(awk -F: '$1 == "pub" || $1 == "sub" { print $7 }' <<<"$listing")
}

check_key security.asc EE53031A96ACF37A4650666EE5E2E368F2A1F706
check_key release.asc 7AF3AFFCF7102D5D244F1D6F73F4573A6E278260
check_key packages.asc A27FA0A4DAA2F6034655E4AA0C99988C51663D2D

policy="$root/public/.well-known/security.txt"
gpg --batch --quiet --import "$root/public/security.asc"
status=$(gpg --batch --status-fd 1 --verify "$policy" 2>/dev/null)
grep -q '^\[GNUPG:\] VALIDSIG EE53031A96ACF37A4650666EE5E2E368F2A1F706 ' <<<"$status"
expires=$(sed -n 's/^Expires: //p' "$policy")
require_time_left security.txt "$(date --date="$expires" +%s)"
