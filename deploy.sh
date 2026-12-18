#!/bin/sh
set -e
cd /srv/apps/gethubbers
git pull
npm ci
npm run build