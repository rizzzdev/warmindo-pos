import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import postgres from 'postgres';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const databaseUrl = process.env.DATABASE_URL || 'postgresql://postgres:postgres@localhost:5432/warmindopos';
const sql = postgres(databaseUrl, { max: 1 });

async function runMigration() {
  console.log('🔄 [WarmindoPOS] Memeriksa dan mengeksekusi migrasi skema database...');
  const migrationDir = path.join(__dirname, '../drizzle/migrations');
  
  if (!fs.existsSync(migrationDir)) {
    console.error('❌ Folder migrasi tidak ditemukan:', migrationDir);
    process.exit(1);
  }

  const files = fs.readdirSync(migrationDir)
    .filter(f => f.endsWith('.sql'))
    .sort();

  for (const file of files) {
    console.log(`📄 Mengaplikasikan file migrasi: ${file}`);
    const filePath = path.join(migrationDir, file);
    const sqlContent = fs.readFileSync(filePath, 'utf-8');
    await sql.unsafe(sqlContent);
  }

  console.log('✅ [WarmindoPOS] Seluruh skema database berhasil diterapkan!');
  await sql.end({ timeout: 5 });
}

runMigration().catch((err) => {
  console.error('❌ Terjadi kesalahan saat migrasi database:', err);
  process.exit(1);
});
