#!/bin/bash
LOG="$HOME/linux-project-abrar/evidence/health.log"
mkdir -p "$(dirname "$LOG")"
CODE=$(curl -s -o /dev/null -w "%{http_code}" http://localhost)
if [ "$CODE" = "200" ]; then
  echo "$(date) OK $CODE" >> "$LOG"
else
  echo "$(date) FAIL $CODE, restarting container" >> "$LOG"
  docker restart mysite
fi
