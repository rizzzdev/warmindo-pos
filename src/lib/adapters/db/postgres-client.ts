import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import * as schema from './schema';

const connectionString = process.env.DATABASE_URL || 'postgresql://postgres:postgres@localhost:5432/warmindopos';
const maxConnections = parseInt(process.env.DATABASE_MAX_CONNECTIONS || '10', 10);

// Global postgres client singleton
const globalForDb = globalThis as unknown as {
  postgresClient: postgres.Sql | undefined;
};

export const pgClient =
  globalForDb.postgresClient ??
  postgres(connectionString, {
    max: maxConnections,
    idle_timeout: 20,
    connect_timeout: 10
  });

if (process.env.NODE_ENV !== 'production') {
  globalForDb.postgresClient = pgClient;
}

export const db = drizzle(pgClient, { schema });
export type AppDatabase = typeof db;
