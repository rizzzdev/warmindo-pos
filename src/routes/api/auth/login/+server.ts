import { json, type RequestHandler } from '@sveltejs/kit';
import { DrizzleUserRepository } from '$lib/adapters/db/drizzle';
import { db } from '$lib/adapters/db/postgres-client';

const SESSION_COOKIE = 'warmindo_session';

const userRepo = new DrizzleUserRepository(db);

export const POST: RequestHandler = async ({ request, cookies }) => {
  try {
    const { username, pin } = await request.json();

    if (!username || !pin) {
      return json({ error: 'Username dan PIN wajib diisi' }, { status: 400 });
    }

    const user = await userRepo.findByUsername(username.trim().toLowerCase());

    if (!user || !user.isActive) {
      return json({ error: 'Username atau PIN tidak sesuai / akun dinonaktifkan.' }, { status: 401 });
    }

    // PIN verification — pinHash stores plain PIN in current seed (no bcrypt yet)
    if (user.pinHash !== pin.trim()) {
      return json({ error: 'Username atau PIN tidak sesuai / akun dinonaktifkan.' }, { status: 401 });
    }

    // Determine primary active role
    const roleOrder = ['owner', 'cashier', 'cook'] as const;
    const activeRole = roleOrder.find((r) => r === user.role) ?? user.role;

    const sessionData = {
      userId: user.id,
      username: user.username,
      fullName: user.fullName,
      role: user.role,
      currentShift: user.currentShift,
      activeRole
    };

    cookies.set(SESSION_COOKIE, JSON.stringify(sessionData), {
      path: '/',
      httpOnly: true,
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 // 24 hours
    });

    return json({ success: true, user: sessionData });
  } catch (error) {
    console.error('[auth/login]', error);
    return json({ error: 'Terjadi kesalahan server' }, { status: 500 });
  }
};
