import { json, type RequestHandler } from '@sveltejs/kit';
import { DrizzleCashflowRepository } from '$lib/adapters/db/drizzle';
import { db } from '$lib/adapters/db/postgres-client';

const repo = new DrizzleCashflowRepository(db);

export const GET: RequestHandler = async ({ url }) => {
  try {
    const startDate = url.searchParams.get('start') ? new Date(url.searchParams.get('start')!) : new Date(new Date().setDate(1)); // first day of month
    const endDate = url.searchParams.get('end') ? new Date(url.searchParams.get('end')!) : new Date();

    const summary = await repo.getSummary(startDate, endDate);
    return json(summary);
  } catch (error) {
    console.error('[cashflows/summary GET]', error);
    return json({ error: 'Gagal mengambil ringkasan arus kas' }, { status: 500 });
  }
};
