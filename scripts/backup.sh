#!/bin/bash
DEST="$HOME/backups"
mkdir -p "$DEST"
FILE="$DEST/site-$(date +%Y%m%d-%H%M%S).tar.gz"
tar -czf "$FILE" -C "$HOME/linux-project-abrar" site Dockerfile
ls -t "$DEST"/site-*.tar.gz | tail -n +8 | xargs -r rm
echo "Backup saved: $FILE"
