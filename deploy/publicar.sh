#!/usr/bin/env bash
# Sube dist/ a S3 e invalida CloudFront. Lee S3_BUCKET y CLOUDFRONT_ID del entorno o de .env.
set -euo pipefail
cd "$(dirname "$0")/.."
if [ -f .env ]; then set -a; . ./.env; set +a; fi
: "${S3_BUCKET:?Falta S3_BUCKET}" "${CLOUDFRONT_ID:?Falta CLOUDFRONT_ID}" "${SITE_URL:?Falta SITE_URL}"

# Primero los assets: el HTML nuevo nunca apunta a un archivo que aún no subió.
# Los de versiones anteriores se conservan para quien tenga la página abierta.
aws s3 sync dist/assets "s3://$S3_BUCKET/assets" --cache-control "public, max-age=31536000, immutable"
aws s3 sync dist "s3://$S3_BUCKET" --delete --exclude "assets/*" --exclude "*.png" --exclude "*.svg" --cache-control "no-cache"
aws s3 sync dist "s3://$S3_BUCKET" --exclude "*" --include "*.png" --include "*.svg" --exclude "assets/*" --cache-control "public, max-age=86400"
aws cloudfront create-invalidation --distribution-id "$CLOUDFRONT_ID" --paths "/*"
