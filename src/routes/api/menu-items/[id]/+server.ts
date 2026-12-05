import { json, type RequestHandler } from '@sveltejs/kit';
import { DrizzleMenuItemRepository } from '$lib/adapters/db/drizzle';
import { db } from '$lib/adapters/db/postgres-client';

const repo = new DrizzleMenuItemRepository(db);

export const GET: RequestHandler = async ({ params }) => {
  try {
    const item = await repo.findByIdWithRecipe(params.id!);
    if (!item) return json({ error: 'Menu tidak ditemukan' }, { status: 404 });
    return json(item);
  } catch (error) {
    console.error('[menu-items/[id] GET]', error);
    return json({ error: 'Gagal mengambil data menu' }, { status: 500 });
  }
};

export const PATCH: RequestHandler = async ({ params, request }) => {
  try {
    const body = await request.json();

    // If body contains recipe items, update the recipe
    if (Array.isArray(body.recipe)) {
      await repo.setRecipe(params.id!, body.recipe);
    }

    // Update menu item fields (exclude recipe key)
    const { recipe, ...updateInput } = body;
    let item = null;
    if (Object.keys(updateInput).length > 0) {
      if (typeof updateInput.isAvailable === 'boolean') {
        item = await repo.toggleAvailability(params.id!, updateInput.isAvailable);
      } else {
        item = await repo.update(params.id!, updateInput);
      }
    }

    return json(item ?? (await repo.findByIdWithRecipe(params.id!)));
  } catch (error) {
    console.error('[menu-items/[id] PATCH]', error);
    return json({ error: 'Gagal memperbarui menu' }, { status: 500 });
  }
};

export const DELETE: RequestHandler = async ({ params }) => {
  try {
    const ok = await repo.softDelete(params.id!);
    if (!ok) return json({ error: 'Menu tidak ditemukan' }, { status: 404 });
    return json({ success: true });
  } catch (error) {
    console.error('[menu-items/[id] DELETE]', error);
    return json({ error: 'Gagal menghapus menu' }, { status: 500 });
  }
};
