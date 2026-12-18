#!/usr/bin/env bash
# One-time setup for a fresh cloud session. Run from the repo root.
set -e
pip install -q edge-tts numpy scipy
cd code
[ -d package ] || { npm pack @fontsource/montserrat --silent >/dev/null && tar xzf fontsource-montserrat-*.tgz; }
[ -d cav ] || { npm pack @fontsource/caveat --silent >/dev/null && mkdir -p cav && tar xzf fontsource-caveat-*.tgz -C cav; }
node -e "require('playwright')" && which ffmpeg >/dev/null && echo "setup ok"
