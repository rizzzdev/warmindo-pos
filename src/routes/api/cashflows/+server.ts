import { json, type RequestHandler } from '@sveltejs/kit';
import { DrizzleCashflowRepository } from '$lib/adapters/db/drizzle';
import { db } from '$lib/adapters/db/postgres-client';

const repo = new DrizzleCashflowRepository(db);

export const GET: RequestHandler = async ({ url }) => {
  try {
    const page = parseInt(url.searchParams.get('page') || '1');
    const limit = parseInt(url.searchParams.get('limit') || '50');
    const type = url.searchParams.get('type') || undefined;
    const cashierId = url.searchParams.get('cashierId') || undefined;
    const startDate = url.searchParams.get('startDate') ? new Date(url.searchParams.get('startDate')!) : undefined;
    const endDate = url.searchParams.get('endDate') ? new Date(url.searchParams.get('endDate')!) : undefined;

    const result = await repo.findPaginated({ page, pageSize: limit, type: type as never, cashierId, startDate, endDate });
    return json(result);
  } catch (error) {
    console.error('[cashflows GET]', error);
    return json({ error: 'Gagal mengambil data arus kas' }, { status: 500 });
  }
};

export const POST: RequestHandler = async ({ request }) => {
  try {
    const input = await request.json();
    const entry = await repo.create(input);
    return json(entry, { status: 201 });
  } catch (error) {
    console.error('[cashflows POST]', error);
    return json({ error: 'Gagal mencatat arus kas' }, { status: 500 });
  }
};
