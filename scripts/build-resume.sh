#!/usr/bin/env bash
# Build resume/resume.tex into public/files/Junhao_Zhao_Resume.pdf, the file the site links to.
#
# It compiles inside a pinned TeX Live image, so GitHub Actions and a laptop build the same
# source the same way, and nobody needs TeX installed. Needs docker or podman
# (set CONTAINER_ENGINE to choose; docker is tried first).
set -euo pipefail

# TeX Live full, pinned by digest so a new image can't change the output unannounced.
IMAGE="docker.io/texlive/texlive@sha256:4817e449593b3a0ae547200910a337721633926d5dbcd3116ec718e3be1f988d"
OUT="public/files/Junhao_Zhao_Resume.pdf"

engine="${CONTAINER_ENGINE:-}"
if [ -z "$engine" ]; then
  if command -v docker >/dev/null; then
    engine=docker
  elif command -v podman >/dev/null; then
    engine=podman
  else
    echo "build-resume: needs docker or podman" >&2
    exit 1
  fi
fi

root="$(git rev-parse --show-toplevel)"

# LaTeX writes its aux files in the container's /tmp, so only the PDF lands in the repo.
# The build needs no network.
"$engine" run --rm --network=none -v "$root:/repo" -w /repo "$IMAGE" \
  sh -c 'latexmk -pdf -interaction=nonstopmode -halt-on-error -outdir=/tmp/out resume/resume.tex \
    && cp /tmp/out/resume.pdf "$1"' sh "$OUT"

echo "build-resume: wrote $OUT"
