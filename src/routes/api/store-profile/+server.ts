import { json, type RequestHandler } from '@sveltejs/kit';
import { DrizzleStoreProfileRepository } from '$lib/adapters/db/drizzle';
import { db } from '$lib/adapters/db/postgres-client';

const repo = new DrizzleStoreProfileRepository(db);

export const GET: RequestHandler = async () => {
  try {
    const profile = await repo.get();
    if (!profile) {
      // Return seed default
      return json({
        id: null,
        name: 'Warmindo JOSS',
        address: 'Jl. Selera Nusantara No. 88, Kota',
        phone: '0812-3456-7890',
        footerMessage: 'Terima Kasih Atas Kunjungan Anda! • Selamat Menikmati 🍜'
      });
    }
    return json(profile);
  } catch (error) {
    console.error('[store-profile GET]', error);
    return json({ error: 'Gagal mengambil profil warung' }, { status: 500 });
  }
};

export const PATCH: RequestHandler = async ({ request }) => {
  try {
    const input = await request.json();
    const profile = await repo.upsert(input);
    return json(profile);
  } catch (error) {
    console.error('[store-profile PATCH]', error);
    return json({ error: 'Gagal memperbarui profil warung' }, { status: 500 });
  }
};
