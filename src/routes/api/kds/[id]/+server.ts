import { json, type RequestHandler } from '@sveltejs/kit';
import { DrizzleKitchenQueueRepository } from '$lib/adapters/db/drizzle';
import { db } from '$lib/adapters/db/postgres-client';

const repo = new DrizzleKitchenQueueRepository(db);

export const PATCH: RequestHandler = async ({ params, request }) => {
  try {
    const body = await request.json();

    // Toggle individual item done status
    if (body.itemId !== undefined && typeof body.isDone === 'boolean') {
      const ok = await repo.toggleItemDone(params.id!, body.itemId, body.isDone);
      if (!ok) return json({ error: 'Item tidak ditemukan' }, { status: 404 });
      return json({ success: true });
    }

    // Update ticket status (waiting | cooking | ready)
    if (body.status) {
      const ticket = await repo.updateTicketStatus(params.id!, body.status);
      if (!ticket) return json({ error: 'Tiket tidak ditemukan' }, { status: 404 });
      return json(ticket);
    }

    return json({ error: 'Payload tidak valid' }, { status: 400 });
  } catch (error) {
    console.error('[kds/[id] PATCH]', error);
    return json({ error: 'Gagal memperbarui antrian dapur' }, { status: 500 });
  }
};

export const DELETE: RequestHandler = async ({ params }) => {
  try {
    const ok = await repo.softDelete(params.id!);
    if (!ok) return json({ error: 'Tiket tidak ditemukan' }, { status: 404 });
    return json({ success: true });
  } catch (error) {
    console.error('[kds/[id] DELETE]', error);
    return json({ error: 'Gagal menghapus tiket' }, { status: 500 });
  }
};
