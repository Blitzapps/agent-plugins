#!/usr/bin/env bash
set -euo pipefail

cd "$(git rev-parse --show-toplevel)"
mkdir -p dist
for client in antigravity blitzgraph codex; do
  git archive --format=zip -o "dist/$client.zip" "HEAD:plugins/$client"
done
for client in claude cursor; do
  mcp=mcp.json
  if [[ "$client" = claude ]]; then mcp=.mcp.json; fi
  git archive --format=zip -o "dist/$client.zip" HEAD \
    ".$client-plugin/plugin.json" "$mcp" skills/blitzgraph assets/logo.png LICENSE README.md
done

bun scripts/review.ts

cd dist
sha256sum antigravity.zip blitzgraph.zip claude.zip codex.zip codex-review.zip cursor.zip > SHA256SUMS
sha256sum -c SHA256SUMS
