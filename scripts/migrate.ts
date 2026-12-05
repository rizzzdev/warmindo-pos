import * as dotenv from 'dotenv';
dotenv.config();

import * as fs from 'fs';
import * as path from 'path';
import { pgClient } from '../src/lib/adapters/db/postgres-client';

async function migrate() {
  console.log('🔄 [WarmindoPOS] Menjalankan migrasi Drizzle schema ke PostgreSQL...');
  
  const migrationPath = path.resolve(process.cwd(), 'drizzle/migrations/0000_initial_schema.sql');
  const sqlContent = fs.readFileSync(migrationPath, 'utf-8');

  try {
    await pgClient.unsafe(sqlContent);
    console.log('✅ Skema PostgreSQL berhasil dibuat / dimigrasikan!');
  } catch (err: unknown) {
    console.error('❌ Gagal menjalankan migrasi:', err);
    process.exit(1);
  } finally {
    await pgClient.end({ timeout: 5 });
  }
}

migrate();
