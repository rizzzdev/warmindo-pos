import { j as json } from './index.js-CqOAbHPq.js';
import { d as db, g as storeProfiles } from './postgres-client-DciuZ7dA.js';
import { eq } from 'drizzle-orm';
import 'drizzle-orm/postgres-js';
import 'postgres';
import 'drizzle-orm/pg-core';
import 'uuidv7';

const DEFAULT_STORE_PROFILE_ID = "STORE_PROFILE_SINGLETON";
class DrizzleStoreProfileRepository {
  constructor(database = db) {
    this.database = database;
  }
  async get() {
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
  async upsert(input) {
    const existing = await this.get();
    if (existing) {
      const updated = await this.database.update(storeProfiles).set({
        name: input.name ?? existing.name,
        address: input.address ?? existing.address,
        phone: input.phone ?? existing.phone,
        footerMessage: input.footerMessage ?? existing.footerMessage,
        updatedAt: /* @__PURE__ */ new Date()
      }).where(eq(storeProfiles.id, existing.id)).returning();
      const row2 = updated[0];
      if (!row2) throw new Error("Gagal memperbarui profil warung");
      return {
        id: row2.id,
        name: row2.name,
        address: row2.address,
        phone: row2.phone,
        footerMessage: row2.footerMessage,
        createdAt: row2.createdAt,
        updatedAt: row2.updatedAt
      };
    }
    const now = /* @__PURE__ */ new Date();
    const inserted = await this.database.insert(storeProfiles).values({
      id: DEFAULT_STORE_PROFILE_ID,
      name: input.name ?? "Warmindo",
      address: input.address ?? "",
      phone: input.phone ?? "",
      footerMessage: input.footerMessage ?? "",
      createdAt: now,
      updatedAt: now
    }).returning();
    const row = inserted[0];
    if (!row) throw new Error("Gagal membuat profil warung");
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
const repo = new DrizzleStoreProfileRepository(db);
const GET = async () => {
  try {
    const profile = await repo.get();
    if (!profile) {
      return json({
        id: null,
        name: "Warmindo JOSS",
        address: "Jl. Selera Nusantara No. 88, Kota",
        phone: "0812-3456-7890",
        footerMessage: "Terima Kasih Atas Kunjungan Anda! • Selamat Menikmati 🍜"
      });
    }
    return json(profile);
  } catch (error) {
    console.error("[store-profile GET]", error);
    return json({ error: "Gagal mengambil profil warung" }, { status: 500 });
  }
};
const PATCH = async ({ request }) => {
  try {
    const input = await request.json();
    const profile = await repo.upsert(input);
    return json(profile);
  } catch (error) {
    console.error("[store-profile PATCH]", error);
    return json({ error: "Gagal memperbarui profil warung" }, { status: 500 });
  }
};

export { GET, PATCH };
//# sourceMappingURL=_server.ts-Y35teWN1.js.map
