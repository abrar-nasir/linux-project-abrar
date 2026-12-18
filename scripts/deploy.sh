#!/bin/bash
# deploy.sh - rebuilds the Docker image and restarts the website container.
# Exit codes: 0 = deployed, 1 = build or run failed, 2 = missing tool or file
# Usage: ./deploy.sh

set -e
PROJECT="$HOME/linux-project-abrar"

# input check: docker and Dockerfile must exist
if ! command -v docker >/dev/null 2>&1; then
  echo "Error: docker is not installed" >&2
  exit 2
fi
if [ ! -f "$PROJECT/Dockerfile" ]; then
  echo "Error: Dockerfile not found in $PROJECT" >&2
  exit 2
fi

cd "$PROJECT"
docker rm -f mysite 2>/dev/null || true

if ! docker build -t mysite:1.0 .; then
  echo "Error: docker build failed" >&2
  exit 1
fi
if ! docker run -d --name mysite --restart unless-stopped -p 80:80 mysite:1.0; then
  echo "Error: docker run failed" >&2
  exit 1
fi
echo "Deployed at $(date)"
exit 0
