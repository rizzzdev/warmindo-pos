import { json, type RequestHandler } from '@sveltejs/kit';
import { DrizzleShiftRepository } from '$lib/adapters/db/drizzle';
import { db } from '$lib/adapters/db/postgres-client';

const repo = new DrizzleShiftRepository(db);

export const PATCH: RequestHandler = async ({ params, request }) => {
  try {
    const body = await request.json();
    // If body has roster data (setRoster)
    if (body.dayOfWeek !== undefined && Array.isArray(body.userIds)) {
      const entries = await repo.setRosterEntry(params.id!, body.dayOfWeek, body.userIds);
      return json(entries);
    }
    // Otherwise update shift details
    const shift = await repo.updateShift(params.id!, body);
    if (!shift) return json({ error: 'Shift tidak ditemukan' }, { status: 404 });
    return json(shift);
  } catch (error) {
    console.error('[shifts/[id] PATCH]', error);
    return json({ error: 'Gagal memperbarui shift' }, { status: 500 });
  }
};

export const DELETE: RequestHandler = async ({ params }) => {
  try {
    const ok = await repo.deleteShift(params.id!);
    if (!ok) return json({ error: 'Shift tidak ditemukan' }, { status: 404 });
    return json({ success: true });
  } catch (error) {
    console.error('[shifts/[id] DELETE]', error);
    return json({ error: 'Gagal menghapus shift' }, { status: 500 });
  }
};
