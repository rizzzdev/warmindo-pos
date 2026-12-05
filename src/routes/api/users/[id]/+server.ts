import { json, type RequestHandler } from '@sveltejs/kit';
import { DrizzleUserRepository } from '$lib/adapters/db/drizzle';
import { db } from '$lib/adapters/db/postgres-client';

const repo = new DrizzleUserRepository(db);

export const PATCH: RequestHandler = async ({ params, request }) => {
  try {
    const input = await request.json();
    const updated = await repo.update(params.id!, input);
    if (!updated) return json({ error: 'User tidak ditemukan' }, { status: 404 });
    return json(updated);
  } catch (error) {
    console.error('[users/[id] PATCH]', error);
    return json({ error: 'Gagal memperbarui pengguna' }, { status: 500 });
  }
};

export const DELETE: RequestHandler = async ({ params }) => {
  try {
    const ok = await repo.softDelete(params.id!);
    if (!ok) return json({ error: 'User tidak ditemukan' }, { status: 404 });
    return json({ success: true });
  } catch (error) {
    console.error('[users/[id] DELETE]', error);
    return json({ error: 'Gagal menghapus pengguna' }, { status: 500 });
  }
};
