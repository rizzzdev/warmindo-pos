import { json, type RequestHandler } from '@sveltejs/kit';
import { DrizzleKitchenQueueRepository } from '$lib/adapters/db/drizzle';
import { db } from '$lib/adapters/db/postgres-client';

const repo = new DrizzleKitchenQueueRepository(db);

export const GET: RequestHandler = async ({ url }) => {
  try {
    const includeCompleted = url.searchParams.get('all') === 'true';
    const tickets = await repo.findAll(includeCompleted);
    return json(tickets);
  } catch (error) {
    console.error('[kds GET]', error);
    return json({ error: 'Gagal mengambil antrian dapur' }, { status: 500 });
  }
};

export const POST: RequestHandler = async ({ request }) => {
  try {
    const input = await request.json();
    const ticket = await repo.create(input);
    return json(ticket, { status: 201 });
  } catch (error) {
    console.error('[kds POST]', error);
    return json({ error: 'Gagal membuat tiket antrian dapur' }, { status: 500 });
  }
};
