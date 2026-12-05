import { j as json } from './index.js-CqOAbHPq.js';
import { D as DrizzleUserRepository } from './drizzle-user.repository-CfLgqCiN.js';
import { d as db } from './postgres-client-DciuZ7dA.js';
import 'drizzle-orm';
import 'uuidv7';
import 'drizzle-orm/postgres-js';
import 'postgres';
import 'drizzle-orm/pg-core';

const SESSION_COOKIE = "warmindo_session";
const userRepo = new DrizzleUserRepository(db);
const POST = async ({ request, cookies }) => {
  try {
    const { username, pin } = await request.json();
    if (!username || !pin) {
      return json({ error: "Username dan PIN wajib diisi" }, { status: 400 });
    }
    const user = await userRepo.findByUsername(username.trim().toLowerCase());
    if (!user || !user.isActive) {
      return json({ error: "Username atau PIN tidak sesuai / akun dinonaktifkan." }, { status: 401 });
    }
    if (user.pinHash !== pin.trim()) {
      return json({ error: "Username atau PIN tidak sesuai / akun dinonaktifkan." }, { status: 401 });
    }
    const roleOrder = ["owner", "cashier", "cook"];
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
      path: "/",
      httpOnly: true,
      sameSite: "lax",
      maxAge: 60 * 60 * 24
      // 24 hours
    });
    return json({ success: true, user: sessionData });
  } catch (error) {
    console.error("[auth/login]", error);
    return json({ error: "Terjadi kesalahan server" }, { status: 500 });
  }
};

export { POST };
//# sourceMappingURL=_server.ts-kPGi9Jdh.js.map
