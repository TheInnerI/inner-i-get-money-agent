#!/usr/bin/env bash
# deploy.sh — Inner I Get Money Agent
# Usage: ./deploy.sh [staging|production]

set -e

ENV=${1:-staging}
SERVER_USER=root
SERVER_IP=167.172.138.22
REMOTE_DIR=/opt/get-money-agent
LOCAL_DIR=$(dirname "$0")

echo "=== Inner I Get Money Agent Deploy ==="
echo "Environment: $ENV"
echo "Target: $SERVER_USER@$SERVER_IP:$REMOTE_DIR"
echo ""

# Build step (optional)
# cd "$LOCAL_DIR" && npm ci --production

# Sync files (exclude sensitive/env)
echo "[1/4] Syncing files..."
rsync -avz --delete \
  --exclude='.env' \
  --exclude='.git' \
  --exclude='node_modules' \
  --exclude='tests/' \
  --exclude='.hermes/' \
  "$LOCAL_DIR/" "$SERVER_USER@$SERVER_IP:$REMOTE_DIR/"

# Remote install & restart
echo "[2/4] Installing dependencies on server..."
ssh "$SERVER_USER@$SERVER_IP" "cd $REMOTE_DIR && npm ci --production"

echo "[3/4] Restarting service..."
ssh "$SERVER_USER@$SERVER_IP" "systemctl restart get-money-agent || pm2 restart get-money-agent || (cd $REMOTE_DIR && npm start &)"

echo "[4/4] Health check..."
sleep 2
curl -sf "https://proofofawareness.org/health" && echo "✅ Deployed successfully" || echo "⚠️ Health check failed — check logs"

echo ""
echo "Done."
