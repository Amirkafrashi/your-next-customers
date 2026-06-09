#!/bin/bash
# Point openlead.airus.us nginx to Next.js on port 8787
set -euo pipefail

DOMAIN="openlead.airus.us"
APP_PORT="8787"

cat > /etc/nginx/sites-available/openlead << NGINX
server {
    listen 80;
    listen [::]:80;
    server_name ${DOMAIN};

    client_max_body_size 55m;

    location / {
        proxy_pass http://127.0.0.1:${APP_PORT};
        proxy_http_version 1.1;
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
        proxy_set_header Upgrade \$http_upgrade;
        proxy_set_header Connection "upgrade";
    }
}
NGINX

ln -sf /etc/nginx/sites-available/openlead /etc/nginx/sites-enabled/openlead
nginx -t && systemctl reload nginx
echo ">>> nginx updated for ${DOMAIN} -> :${APP_PORT}"
