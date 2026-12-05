#!/usr/bin/env bash
# ==============================================================================
# 🍜 WarmindoPOS - Fast Production Deployment Script (VPS 1GB RAM Tuned)
# ==============================================================================

set -eo pipefail

echo "🚀 [1/5] Memeriksa ketersediaan file konfigurasi environment..."
if [ ! -f ".env.production" ]; then
    echo "⚠️  File .env.production tidak ditemukan!"
    echo "    Membuat .env.production dari .env.production.example..."
    cp .env.production.example .env.production
    echo "❗  PENTING: Harap edit .env.production dan ubah POSTGRES_PASSWORD & APP_SECRET sebelum melanjutkan."
    exit 1
fi

echo "🌐 [2/5] Memastikan Docker Network 'traefik_web' tersedia..."
docker network create traefik_web 2>/dev/null || true

echo "🔨 [3/5] Membangun dan menjalankan kontainer Docker (Resource Limits: 700MB RAM Total)..."
docker compose --env-file .env.production up -d --build --remove-orphans

echo "⏳ [4/5] Menunggu database PostgreSQL siap..."
docker compose exec postgres sh -c "until pg_isready -U \${POSTGRES_USER:-postgres} -d \${POSTGRES_DB:-warmindopos}; do sleep 1; done"

echo "🗄️ [5/5] Menjalankan migrasi skema database..."
docker compose exec app node scripts/migrate.mjs || true

echo ""
echo "======================================================================"
echo "✨ Deployment WarmindoPOS Selesai!"
echo "📍 Domain: https://warmindo-pos.rizzz.dev"
echo "======================================================================"
echo ""
echo "📊 Status Kontainer Saat Ini:"
docker compose ps
