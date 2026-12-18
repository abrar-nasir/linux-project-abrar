# Linux Project - Portfolio on AWS EC2

A 4-page portfolio website (Muhammad Abrar, BS Robotics and AI, University of Lahore) running in a Docker container on a hardened Ubuntu server on AWS EC2.

## Project structure
- site/ : website files (index, about, projects, contact, style.css, script.js, health.txt)
- Dockerfile : nginx:alpine image serving site/
- scripts/ : deploy.sh, healthcheck.sh, backup.sh
- evidence/ : Lynis audit reports (before and after)

## Build and run
    docker build -t mysite:1.0 .
    docker run -d --name mysite --restart unless-stopped -p 80:80 mysite:1.0
    curl -I http://localhost

## Deploy on EC2
    scp -i ~/.ssh/portfolio-key.pem -r linux-project-abrar ubuntu@PUBLIC_IP:~/
    ssh -i ~/.ssh/portfolio-key.pem ubuntu@PUBLIC_IP
    cd ~/linux-project-abrar && ./scripts/deploy.sh

## Scripts
- deploy.sh : rebuilds the image and restarts the container
- healthcheck.sh : checks http://localhost, logs the result, restarts the container on failure (cron: every 5 minutes)
- backup.sh : creates a .tar.gz of site and Dockerfile, keeps the last 7 (cron: daily at 02:00)

## Hardening
- System updates and unattended-upgrades
- SSH: root login disabled, password login disabled, key-only, MaxAuthTries 3
- UFW firewall: only SSH and HTTP (80) allowed
- fail2ban against repeated failed SSH logins
- Password policy (PASS_MAX_DAYS 90, PASS_MIN_DAYS 1, UMASK 027)
- Lynis audit: hardening index 66 before, 70 after

## Security note
*.pem, .env and *.log are excluded through .gitignore. No private keys are stored in this repository.
