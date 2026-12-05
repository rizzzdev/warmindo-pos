import { json, type RequestHandler } from '@sveltejs/kit';
import { DrizzleShiftRepository } from '$lib/adapters/db/drizzle';
import { db } from '$lib/adapters/db/postgres-client';

const repo = new DrizzleShiftRepository(db);

export const GET: RequestHandler = async ({ url }) => {
  try {
    const withRoster = url.searchParams.get('withRoster') === 'true';
    const shifts = await repo.findAllShifts();
    if (withRoster) {
      const roster = await repo.getRoster();
      return json({ shifts, roster });
    }
    return json(shifts);
  } catch (error) {
    console.error('[shifts GET]', error);
    return json({ error: 'Gagal mengambil data shift' }, { status: 500 });
  }
};

export const POST: RequestHandler = async ({ request }) => {
  try {
    const input = await request.json();
    const shift = await repo.createShift(input);
    return json(shift, { status: 201 });
  } catch (error) {
    console.error('[shifts POST]', error);
    return json({ error: 'Gagal membuat shift baru' }, { status: 500 });
  }
};
