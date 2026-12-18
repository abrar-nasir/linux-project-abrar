#!/bin/bash
# healthcheck.sh - checks that the website answers HTTP 200.
# On failure it restarts the container and exits with a non-zero code.
# Exit codes: 0 = healthy, 1 = unhealthy (restart attempted), 2 = missing tool
# Usage: ./healthcheck.sh [url]   (default: http://localhost)

URL="${1:-http://localhost}"
LOG="$HOME/linux-project-abrar/evidence/health.log"

# input check: required tools must exist
for tool in curl docker; do
  if ! command -v "$tool" >/dev/null 2>&1; then
    echo "Error: $tool is not installed" >&2
    exit 2
  fi
done

mkdir -p "$(dirname "$LOG")"
CODE=$(curl -s -o /dev/null -m 10 -w "%{http_code}" "$URL")

if [ "$CODE" = "200" ]; then
  echo "$(date) OK $CODE" >> "$LOG"
  exit 0
else
  echo "$(date) FAIL $CODE, restarting container" >> "$LOG"
  echo "Health check failed (HTTP $CODE) for $URL, restarting mysite" >&2
  docker restart mysite >/dev/null 2>&1
  exit 1
fi
