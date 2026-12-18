#!/bin/bash
set -e
cd "$HOME/linux-project-abrar"
docker rm -f mysite 2>/dev/null || true
docker build -t mysite:1.0 .
docker run -d --name mysite --restart unless-stopped -p 80:80 mysite:1.0
echo "Deployed at $(date)"
