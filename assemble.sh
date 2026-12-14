#!/usr/bin/env bash
set -euo pipefail
for folder in video-parts/media/portfolio/works/*/*.mp4; do
  output="site/${folder#video-parts/}"
  mkdir -p "$(dirname "$output")"
  cat "$folder"/*.chunk > "$output"
done
shasum -a 256 -c videos.sha256
