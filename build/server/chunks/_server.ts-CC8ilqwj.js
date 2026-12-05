import { j as json } from './index.js-CqOAbHPq.js';
import { D as DrizzleUserRepository } from './drizzle-user.repository-CfLgqCiN.js';
import { d as db } from './postgres-client-DciuZ7dA.js';
import 'drizzle-orm';
import 'uuidv7';
import 'drizzle-orm/postgres-js';
import 'postgres';
import 'drizzle-orm/pg-core';

const repo = new DrizzleUserRepository(db);
const PATCH = async ({ params, request }) => {
  try {
    const input = await request.json();
    const updated = await repo.update(params.id, input);
    if (!updated) return json({ error: "User tidak ditemukan" }, { status: 404 });
    return json(updated);
  } catch (error) {
    console.error("[users/[id] PATCH]", error);
    return json({ error: "Gagal memperbarui pengguna" }, { status: 500 });
  }
};
const DELETE = async ({ params }) => {
  try {
    const ok = await repo.softDelete(params.id);
    if (!ok) return json({ error: "User tidak ditemukan" }, { status: 404 });
    return json({ success: true });
  } catch (error) {
    console.error("[users/[id] DELETE]", error);
    return json({ error: "Gagal menghapus pengguna" }, { status: 500 });
  }
};

export { DELETE, PATCH };
//# sourceMappingURL=_server.ts-CC8ilqwj.js.map
