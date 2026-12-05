import { j as json } from './index.js-CqOAbHPq.js';
import { d as db } from './postgres-client-DciuZ7dA.js';
import { D as DrizzleKitchenQueueRepository } from './drizzle-kitchen-queue.repository-CYQAqiXm.js';
import 'drizzle-orm/postgres-js';
import 'postgres';
import 'drizzle-orm/pg-core';
import 'drizzle-orm';
import 'uuidv7';

const repo = new DrizzleKitchenQueueRepository(db);
const PATCH = async ({ params, request }) => {
  try {
    const body = await request.json();
    if (body.itemId !== void 0 && typeof body.isDone === "boolean") {
      const ok = await repo.toggleItemDone(params.id, body.itemId, body.isDone);
      if (!ok) return json({ error: "Item tidak ditemukan" }, { status: 404 });
      return json({ success: true });
    }
    if (body.status) {
      const ticket = await repo.updateTicketStatus(params.id, body.status);
      if (!ticket) return json({ error: "Tiket tidak ditemukan" }, { status: 404 });
      return json(ticket);
    }
    return json({ error: "Payload tidak valid" }, { status: 400 });
  } catch (error) {
    console.error("[kds/[id] PATCH]", error);
    return json({ error: "Gagal memperbarui antrian dapur" }, { status: 500 });
  }
};
const DELETE = async ({ params }) => {
  try {
    const ok = await repo.softDelete(params.id);
    if (!ok) return json({ error: "Tiket tidak ditemukan" }, { status: 404 });
    return json({ success: true });
  } catch (error) {
    console.error("[kds/[id] DELETE]", error);
    return json({ error: "Gagal menghapus tiket" }, { status: 500 });
  }
};

export { DELETE, PATCH };
//# sourceMappingURL=_server.ts-DTRzWKly.js.map
