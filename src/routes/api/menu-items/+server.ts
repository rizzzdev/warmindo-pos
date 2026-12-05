import { json, type RequestHandler } from '@sveltejs/kit';
import { DrizzleMenuItemRepository } from '$lib/adapters/db/drizzle';
import { db } from '$lib/adapters/db/postgres-client';

const repo = new DrizzleMenuItemRepository(db);

export const GET: RequestHandler = async ({ url }) => {
  try {
    const category = url.searchParams.get('category') || undefined;
    const availableOnly = url.searchParams.get('available') === 'true';
    const searchQuery = url.searchParams.get('q') || undefined;
    const withRecipes = url.searchParams.get('withRecipes') !== 'false'; // default true

    if (withRecipes) {
      const items = await repo.findAllWithRecipes({ category: category as never, availableOnly, searchQuery });
      return json(items);
    } else {
      const items = await repo.findAll({ category: category as never, availableOnly, searchQuery });
      return json(items);
    }
  } catch (error) {
    console.error('[menu-items GET]', error);
    return json({ error: 'Gagal mengambil data menu' }, { status: 500 });
  }
};

export const POST: RequestHandler = async ({ request }) => {
  try {
    const input = await request.json();
    const item = await repo.create(input);
    return json(item, { status: 201 });
  } catch (error) {
    console.error('[menu-items POST]', error);
    return json({ error: 'Gagal membuat menu baru' }, { status: 500 });
  }
};
