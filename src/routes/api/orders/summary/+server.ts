import { json, type RequestHandler } from '@sveltejs/kit';
import { DrizzleOrderRepository } from '$lib/adapters/db/drizzle';
import { db } from '$lib/adapters/db/postgres-client';

const repo = new DrizzleOrderRepository(db);

export const GET: RequestHandler = async ({ url }) => {
  try {
    const date = url.searchParams.get('date') ? new Date(url.searchParams.get('date')!) : new Date();
    const summary = await repo.getDailySalesSummary(date);
    return json(summary);
  } catch (error) {
    console.error('[orders/summary GET]', error);
    return json({ error: 'Gagal mengambil ringkasan penjualan' }, { status: 500 });
  }
};
