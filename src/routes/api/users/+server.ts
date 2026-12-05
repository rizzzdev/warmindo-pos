import { json, type RequestHandler } from '@sveltejs/kit';
import { DrizzleUserRepository } from '$lib/adapters/db/drizzle';
import { db } from '$lib/adapters/db/postgres-client';

const repo = new DrizzleUserRepository(db);

export const GET: RequestHandler = async () => {
  try {
    const users = await repo.findAll();
    return json(users);
  } catch (error) {
    console.error('[users GET]', error);
    return json({ error: 'Gagal mengambil data pengguna' }, { status: 500 });
  }
};

export const POST: RequestHandler = async ({ request }) => {
  try {
    const input = await request.json();
    const user = await repo.create(input);
    return json(user, { status: 201 });
  } catch (error) {
    console.error('[users POST]', error);
    return json({ error: 'Gagal membuat pengguna baru' }, { status: 500 });
  }
};
