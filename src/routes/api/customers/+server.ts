import { json, type RequestHandler } from '@sveltejs/kit';
import { DrizzleCustomerRepository } from '$lib/adapters/db/drizzle';
import { db } from '$lib/adapters/db/postgres-client';

const repo = new DrizzleCustomerRepository(db);

export const GET: RequestHandler = async ({ url }) => {
  try {
    const searchQuery = url.searchParams.get('q') || undefined;
    const customers = await repo.findAllCustomers(searchQuery);
    return json(customers);
  } catch (error) {
    console.error('[customers GET]', error);
    return json({ error: 'Gagal mengambil data pelanggan' }, { status: 500 });
  }
};

export const POST: RequestHandler = async ({ request }) => {
  try {
    const input = await request.json();
    const customer = await repo.createCustomer(input);
    return json(customer, { status: 201 });
  } catch (error) {
    console.error('[customers POST]', error);
    return json({ error: 'Gagal membuat pelanggan baru' }, { status: 500 });
  }
};
