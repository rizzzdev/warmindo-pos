import { json, type RequestHandler } from '@sveltejs/kit';
import { DrizzleOrderRepository } from '$lib/adapters/db/drizzle';
import { db } from '$lib/adapters/db/postgres-client';

const repo = new DrizzleOrderRepository(db);

export const GET: RequestHandler = async ({ url }) => {
  try {
    const page = parseInt(url.searchParams.get('page') || '1');
    const limit = parseInt(url.searchParams.get('limit') || '20');
    const cashierId = url.searchParams.get('cashierId') || undefined;
    const status = url.searchParams.get('status') || undefined;
    const paymentMethod = url.searchParams.get('method') || undefined;
    const startDate = url.searchParams.get('startDate') ? new Date(url.searchParams.get('startDate')!) : undefined;
    const endDate = url.searchParams.get('endDate') ? new Date(url.searchParams.get('endDate')!) : undefined;

    const result = await repo.findPaginated({
      page,
      pageSize: limit,
      cashierId,
      status: status as never,
      paymentMethod: paymentMethod as never,
      startDate,
      endDate
    });
    return json(result);
  } catch (error) {
    console.error('[orders GET]', error);
    return json({ error: 'Gagal mengambil data transaksi' }, { status: 500 });
  }
};

export const POST: RequestHandler = async ({ request }) => {
  try {
    const input = await request.json();
    const order = await repo.create(input);
    return json(order, { status: 201 });
  } catch (error) {
    console.error('[orders POST]', error);
    return json({ error: 'Gagal membuat transaksi baru' }, { status: 500 });
  }
};
