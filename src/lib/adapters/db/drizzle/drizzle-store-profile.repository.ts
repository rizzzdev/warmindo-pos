import { eq } from 'drizzle-orm';
import type { StoreProfileRepositoryPort } from '$lib/core/ports/store-profile-repository.port';
import type { StoreProfileEntity, UpdateStoreProfileInput } from '$lib/core/domain/store-profile.domain';
import { db, type AppDatabase } from '../postgres-client';
import { storeProfiles } from '../schema';
import { uuidv7 } from 'uuidv7';

const DEFAULT_STORE_PROFILE_ID = 'STORE_PROFILE_SINGLETON';

export class DrizzleStoreProfileRepository implements StoreProfileRepositoryPort {
  constructor(private readonly database: AppDatabase = db) {}

  async get(): Promise<StoreProfileEntity | null> {
    const rows = await this.database.select().from(storeProfiles).limit(1);
    const row = rows[0];
    if (!row) return null;

    return {
      id: row.id,
      name: row.name,
      address: row.address,
      phone: row.phone,
      footerMessage: row.footerMessage,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt
    };
  }

  async upsert(input: UpdateStoreProfileInput): Promise<StoreProfileEntity> {
    const existing = await this.get();

    if (existing) {
      const updated = await this.database
        .update(storeProfiles)
        .set({
          name: input.name ?? existing.name,
          address: input.address ?? existing.address,
          phone: input.phone ?? existing.phone,
          footerMessage: input.footerMessage ?? existing.footerMessage,
          updatedAt: new Date()
        })
        .where(eq(storeProfiles.id, existing.id))
        .returning();

      const row = updated[0];
      if (!row) throw new Error('Gagal memperbarui profil warung');
      return {
        id: row.id,
        name: row.name,
        address: row.address,
        phone: row.phone,
        footerMessage: row.footerMessage,
        createdAt: row.createdAt,
        updatedAt: row.updatedAt
      };
    }

    // Insert singleton
    const now = new Date();
    const inserted = await this.database
      .insert(storeProfiles)
      .values({
        id: DEFAULT_STORE_PROFILE_ID,
        name: input.name ?? 'Warmindo',
        address: input.address ?? '',
        phone: input.phone ?? '',
        footerMessage: input.footerMessage ?? '',
        createdAt: now,
        updatedAt: now
      })
      .returning();

    const row = inserted[0];
    if (!row) throw new Error('Gagal membuat profil warung');
    return {
      id: row.id,
      name: row.name,
      address: row.address,
      phone: row.phone,
      footerMessage: row.footerMessage,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt
    };
  }
}
