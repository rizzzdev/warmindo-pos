import { j as json } from './index.js-CqOAbHPq.js';
import { d as db } from './postgres-client-DciuZ7dA.js';
import { D as DrizzleShiftRepository } from './drizzle-shift.repository-bJBx6sFr.js';
import 'drizzle-orm/postgres-js';
import 'postgres';
import 'drizzle-orm/pg-core';
import 'drizzle-orm';
import 'uuidv7';

const repo = new DrizzleShiftRepository(db);
const PATCH = async ({ params, request }) => {
  try {
    const body = await request.json();
    if (body.dayOfWeek !== void 0 && Array.isArray(body.userIds)) {
      const entries = await repo.setRosterEntry(params.id, body.dayOfWeek, body.userIds);
      return json(entries);
    }
    const shift = await repo.updateShift(params.id, body);
    if (!shift) return json({ error: "Shift tidak ditemukan" }, { status: 404 });
    return json(shift);
  } catch (error) {
    console.error("[shifts/[id] PATCH]", error);
    return json({ error: "Gagal memperbarui shift" }, { status: 500 });
  }
};
const DELETE = async ({ params }) => {
  try {
    const ok = await repo.deleteShift(params.id);
    if (!ok) return json({ error: "Shift tidak ditemukan" }, { status: 404 });
    return json({ success: true });
  } catch (error) {
    console.error("[shifts/[id] DELETE]", error);
    return json({ error: "Gagal menghapus shift" }, { status: 500 });
  }
};

export { DELETE, PATCH };
//# sourceMappingURL=_server.ts-Cem5xTJ_.js.map
