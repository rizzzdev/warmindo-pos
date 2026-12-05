/**
 * ═══════════════════════════════════════════════════════════════════════════════
 *  DATABASE ADAPTER — Single Instantiation Point
 * ═══════════════════════════════════════════════════════════════════════════════
 *
 *  Client-side (browser) must use ApiAdapter or LocalStorageAdapter.
 *  DrizzleAdapter is Node.js-only and cannot run in the browser.
 *
 *  To switch, change the import and instantiation below:
 *
 *  ┌──────────────────────────────────────────────────────────────────────────┐
 *  │  import { createApiAdapter } from './api-adapter';                      │
 *  │  export const database = createApiAdapter();        // ← API routes     │
 *  └──────────────────────────────────────────────────────────────────────────┘
 *
 *  ┌──────────────────────────────────────────────────────────────────────────┐
 *  │  import { createLocalStorageAdapter } from './local-storage-adapter';  │
 *  │  export const database = createLocalStorageAdapter(); // ← localStorage │
 *  └──────────────────────────────────────────────────────────────────────────┘
 *
 * ═══════════════════════════════════════════════════════════════════════════════
 */

import type { DatabasePort } from '$lib/core/ports/database.port';

// ─── Choose your adapter here ────────────────────────────────────────────────
// Option 1: API routes (default — works in browser, connects to PostgreSQL via server)
import { createApiAdapter } from './api-adapter';

// Option 2: localStorage (offline / development — no server needed)
// import { createLocalStorageAdapter } from './local-storage-adapter';
// ─────────────────────────────────────────────────────────────────────────────

/** The active database adapter used throughout the application. */
export const database: DatabasePort = createApiAdapter();
// export const database: DatabasePort = createLocalStorageAdapter();

export type { DatabasePort };
