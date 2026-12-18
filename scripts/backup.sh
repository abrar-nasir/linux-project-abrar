#!/bin/bash
# backup.sh - archives site/ and Dockerfile into ~/backups, keeps the last 7.
# Exit codes: 0 = backup saved, 1 = tar failed, 2 = source files missing
# Usage: ./backup.sh

PROJECT="$HOME/linux-project-abrar"
DEST="$HOME/backups"
FILE="$DEST/site-$(date +%Y%m%d-%H%M%S).tar.gz"

# input check: sources must exist
if [ ! -d "$PROJECT/site" ] || [ ! -f "$PROJECT/Dockerfile" ]; then
  echo "Error: site/ or Dockerfile missing in $PROJECT" >&2
  exit 2
fi

mkdir -p "$DEST"
if ! tar -czf "$FILE" -C "$PROJECT" site Dockerfile; then
  echo "Error: tar failed" >&2
  exit 1
fi

# keep only the newest 7 backups
ls -t "$DEST"/site-*.tar.gz | tail -n +8 | xargs -r rm
echo "Backup saved: $FILE"
exit 0
