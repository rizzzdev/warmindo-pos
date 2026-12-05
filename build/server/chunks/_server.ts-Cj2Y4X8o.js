import { j as json } from './index.js-CqOAbHPq.js';
import { d as db } from './postgres-client-DciuZ7dA.js';
import { D as DrizzleKitchenQueueRepository } from './drizzle-kitchen-queue.repository-CYQAqiXm.js';
import 'drizzle-orm/postgres-js';
import 'postgres';
import 'drizzle-orm/pg-core';
import 'drizzle-orm';
import 'uuidv7';

const repo = new DrizzleKitchenQueueRepository(db);
const GET = async ({ url }) => {
  try {
    const includeCompleted = url.searchParams.get("all") === "true";
    const tickets = await repo.findAll(includeCompleted);
    return json(tickets);
  } catch (error) {
    console.error("[kds GET]", error);
    return json({ error: "Gagal mengambil antrian dapur" }, { status: 500 });
  }
};
const POST = async ({ request }) => {
  try {
    const input = await request.json();
    const ticket = await repo.create(input);
    return json(ticket, { status: 201 });
  } catch (error) {
    console.error("[kds POST]", error);
    return json({ error: "Gagal membuat tiket antrian dapur" }, { status: 500 });
  }
};

export { GET, POST };
//# sourceMappingURL=_server.ts-Cj2Y4X8o.js.map
