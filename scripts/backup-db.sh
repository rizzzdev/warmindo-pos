#!/usr/bin/env bash
# ==============================================================================
# 🍜 WarmindoPOS - Automated PostgreSQL Daily Backup Script
# Retention: 7 Days | Compression: Gzip
# ==============================================================================

set -eo pipefail

BACKUP_DIR="/opt/backups/warmindo-pos"
PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
TIMESTAMP=$(date +"%Y%m%d_%H%M%S")
BACKUP_FILE="${BACKUP_DIR}/warmindo_db_${TIMESTAMP}.sql.gz"
RETENTION_DAYS=7

# Load environment variables if .env.production exists
if [ -f "${PROJECT_DIR}/.env.production" ]; then
    # shellcheck disable=SC1091
    export $(grep -v '^#' "${PROJECT_DIR}/.env.production" | xargs)
fi

DB_USER="${POSTGRES_USER:-postgres}"
DB_NAME="${POSTGRES_DB:-warmindopos}"

# Create backup directory if it does not exist
mkdir -p "${BACKUP_DIR}"

echo "📦 [$(date +'%Y-%m-%d %H:%M:%S')] Memulai proses backup database '${DB_NAME}'..."

# Dump and compress database from the docker container
if docker compose -f "${PROJECT_DIR}/docker-compose.yml" exec -T postgres pg_dump -U "${DB_USER}" "${DB_NAME}" | gzip > "${BACKUP_FILE}"; then
    FILE_SIZE=$(du -h "${BACKUP_FILE}" | cut -f1)
    echo "✅ [$(date +'%Y-%m-%d %H:%M:%S')] Backup berhasil disimpan: ${BACKUP_FILE} (Ukuran: ${FILE_SIZE})"
else
    echo "❌ [$(date +'%Y-%m-%d %H:%M:%S')] Error: Gagal mencadangkan database!" >&2
    exit 1
fi

# Clean up backups older than RETENTION_DAYS
echo "🧹 Membersihkan backup lebih dari ${RETENTION_DAYS} hari..."
find "${BACKUP_DIR}" -type f -name "warmindo_db_*.sql.gz" -mtime +${RETENTION_DAYS} -exec rm -f {} +

echo "✨ [$(date +'%Y-%m-%d %H:%M:%S')] Siklus backup harian selesai dengan sukses."
