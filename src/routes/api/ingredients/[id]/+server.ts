import { json, type RequestHandler } from '@sveltejs/kit';
import { DrizzleIngredientRepository } from '$lib/adapters/db/drizzle';
import { db } from '$lib/adapters/db/postgres-client';

const repo = new DrizzleIngredientRepository(db);

export const PATCH: RequestHandler = async ({ params, request }) => {
  try {
    const body = await request.json();
    let item;

    if (typeof body.delta === 'number') {
      item = await repo.adjustStock(params.id!, body.delta);
    } else if (typeof body.stock === 'number') {
      item = await repo.setExactStock(params.id!, body.stock);
    } else {
      item = await repo.update(params.id!, body);
    }

    if (!item) return json({ error: 'Bahan baku tidak ditemukan' }, { status: 404 });
    return json(item);
  } catch (error) {
    console.error('[ingredients/[id] PATCH]', error);
    return json({ error: 'Gagal memperbarui bahan baku' }, { status: 500 });
  }
};

export const DELETE: RequestHandler = async ({ params }) => {
  try {
    const ok = await repo.softDelete(params.id!);
    if (!ok) return json({ error: 'Bahan baku tidak ditemukan' }, { status: 404 });
    return json({ success: true });
  } catch (error) {
    console.error('[ingredients/[id] DELETE]', error);
    return json({ error: 'Gagal menghapus bahan baku' }, { status: 500 });
  }
};
