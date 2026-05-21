#!/usr/bin/env bash
set -euo pipefail

src_root="public"
dest_root="dist"

if [[ ! -d "$src_root" ]]; then
  exit 0
fi

find "$src_root" -type d -print0 | while IFS= read -r -d '' dir; do
  rel="${dir#$src_root}"
  mkdir -p "$dest_root$rel"
done

find "$src_root" -type f -print0 | while IFS= read -r -d '' src; do
  rel="${src#$src_root/}"
  dest="$dest_root/$rel"
  mkdir -p "$(dirname "$dest")"
  dd if="$src" of="$dest" bs=1048576 status=none
done
