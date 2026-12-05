import { json, type RequestHandler } from '@sveltejs/kit';
import { DrizzleIngredientRepository } from '$lib/adapters/db/drizzle';
import { db } from '$lib/adapters/db/postgres-client';

const repo = new DrizzleIngredientRepository(db);

export const GET: RequestHandler = async ({ url }) => {
  try {
    const status = url.searchParams.get('status') || undefined;
    const category = url.searchParams.get('category') || undefined;
    const searchQuery = url.searchParams.get('q') || undefined;
    const lowStockOnly = url.searchParams.get('lowStock') === 'true';

    const items = await repo.findAll({ status: status as never, category: category as never, searchQuery, lowStockOnly });
    return json(items);
  } catch (error) {
    console.error('[ingredients GET]', error);
    return json({ error: 'Gagal mengambil data bahan baku' }, { status: 500 });
  }
};

export const POST: RequestHandler = async ({ request }) => {
  try {
    const input = await request.json();
    const item = await repo.create(input);
    return json(item, { status: 201 });
  } catch (error) {
    console.error('[ingredients POST]', error);
    return json({ error: 'Gagal membuat bahan baku baru' }, { status: 500 });
  }
};
