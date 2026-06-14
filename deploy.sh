#!/bin/bash
set -euo pipefail

# ─── Config ──────────────────────────────────────────────
# Set via environment before running:
#   export EC2_IP=<your-ec2-ip>
#   export PEM_KEY=<path-to-pem>
#   export BETTER_AUTH_SECRET=<your-auth-secret>
EC2_IP="${EC2_IP:-YOUR_EC2_IP}"
EC2_USER="${EC2_USER:-ubuntu}"
PEM_KEY="${PEM_KEY:-YOUR_PEM_KEY_PATH}"
PROJECT_DIR="${PROJECT_DIR:-$(pwd)}"

# Set via environment: export BETTER_AUTH_SECRET=<your-secret-key>
# Generate: openssl rand -base64 32
BETTER_AUTH_SECRET="${BETTER_AUTH_SECRET:-YOUR_BETTER_AUTH_SECRET}"
DB_PASSWORD="${DB_PASSWORD:-flowercare_secret}"

SSH="ssh -i $PEM_KEY -o StrictHostKeyChecking=no"
SCP="scp -i $PEM_KEY -o StrictHostKeyChecking=no"

echo "🚀 Deploying FlowerCare to $EC2_IP..."

# ─── 1. Install Docker & Docker Compose on EC2 ───────────
echo ""
echo "=== Step 1: Setup EC2 ==="
$SSH $EC2_USER@$EC2_IP << 'REMOTE_SETUP'
    # Install Docker
    if ! command -v docker &>/dev/null; then
        echo "Installing Docker..."
        sudo yum update -y
        sudo yum install -y docker
        sudo systemctl start docker
        sudo systemctl enable docker
        sudo usermod -aG docker ec2-user
    fi
    # Install Docker Compose plugin
    if ! docker compose version &>/dev/null; then
        echo "Installing Docker Compose..."
        sudo curl -L "https://github.com/docker/compose/releases/latest/download/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
        sudo chmod +x /usr/local/bin/docker-compose
    fi
    echo "✅ Docker ready: $(docker --version)"
REMOTE_SETUP

# ─── 2. Copy project files ──────────────────────────────
echo ""
echo "=== Step 2: Upload project ==="
$SSH $EC2_USER@$EC2_IP "mkdir -p ~/flowercare"
$SCP $PROJECT_DIR/Dockerfile $EC2_USER@$EC2_IP:~/flowercare/
$SCP $PROJECT_DIR/docker-compose.yml $EC2_USER@$EC2_IP:~/flowercare/
$SCP $PROJECT_DIR/nginx.conf $EC2_USER@$EC2_IP:~/flowercare/

# Copy source (excluding node_modules, .turbo, dist)
cd $PROJECT_DIR
rsync -avz --delete \
    --exclude 'node_modules' \
    --exclude '.turbo' \
    --exclude 'dist' \
    --exclude 'build' \
    --exclude '.git' \
    -e "ssh -i $PEM_KEY -o StrictHostKeyChecking=no" \
    package.json pnpm-workspace.yaml pnpm-lock.yaml turbo.json tsconfig.json \
    apps packages \
    $EC2_USER@$EC2_IP:~/flowercare/

# ─── 3. Build & Deploy ──────────────────────────────────
echo ""
echo "=== Step 3: Build & Start ==="
$SSH $EC2_USER@$EC2_IP << REMOTE_DEPLOY
    cd ~/flowercare
    echo "BETTER_AUTH_SECRET=$BETTER_AUTH_SECRET" > .env
    echo "DB_PASSWORD=$DB_PASSWORD" >> .env
    echo "BETTER_AUTH_URL=http://18.183.117.170" >> .env
    echo "CORS_ORIGIN=http://18.183.117.170" >> .env

    # Build and start
    sudo docker compose down --remove-orphans 2>/dev/null || true
    sudo docker compose build --no-cache
    sudo docker compose up -d

    # Run DB push and seed
    echo "Waiting for services..."
    sleep 10
    sudo docker compose exec -T server node -e "
        const { execSync } = require('child_process');
        execSync('npx drizzle-kit push', { cwd: '/app', stdio: 'inherit' });
    " 2>/dev/null || echo "DB push skipped (may need manual run)"

    echo "✅ Deployment complete!"
    sudo docker compose ps
REMOTE_DEPLOY

echo ""
echo "🎉 FlowerCare deployed to http://$EC2_IP"
echo ""
echo "Manual steps (if needed):"
echo "  ssh -i $PEM_KEY $EC2_USER@$EC2_IP"
echo "  cd ~/flowercare"
echo "  sudo docker compose exec server npx tsx packages/db/src/seed.ts  # seed data"
echo "  sudo docker compose logs -f  # watch logs"
