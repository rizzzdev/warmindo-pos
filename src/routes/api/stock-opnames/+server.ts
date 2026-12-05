import { json, type RequestHandler } from '@sveltejs/kit';
import { DrizzleStockOpnameRepository } from '$lib/adapters/db/drizzle';
import { db } from '$lib/adapters/db/postgres-client';

const repo = new DrizzleStockOpnameRepository(db);

export const GET: RequestHandler = async ({ url }) => {
  try {
    const page = parseInt(url.searchParams.get('page') || '1');
    const limit = parseInt(url.searchParams.get('limit') || '20');
    const ingredientId = url.searchParams.get('ingredientId') || undefined;
    const startDate = url.searchParams.get('startDate') ? new Date(url.searchParams.get('startDate')!) : undefined;
    const endDate = url.searchParams.get('endDate') ? new Date(url.searchParams.get('endDate')!) : undefined;

    const result = await repo.findPaginated({ page, pageSize: limit, ingredientId, startDate, endDate });
    return json(result);
  } catch (error) {
    console.error('[stock-opnames GET]', error);
    return json({ error: 'Gagal mengambil data opname' }, { status: 500 });
  }
};

export const POST: RequestHandler = async ({ request }) => {
  try {
    const input = await request.json();
    const record = await repo.create(input);
    return json(record, { status: 201 });
  } catch (error) {
    console.error('[stock-opnames POST]', error);
    return json({ error: 'Gagal mencatat opname stok' }, { status: 500 });
  }
};
