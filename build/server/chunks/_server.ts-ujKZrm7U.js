import { j as json } from './index.js-CqOAbHPq.js';
import { d as db } from './postgres-client-DciuZ7dA.js';
import { D as DrizzleOrderRepository } from './drizzle-order.repository-B0B34ii8.js';
import 'drizzle-orm/postgres-js';
import 'postgres';
import 'drizzle-orm/pg-core';
import 'drizzle-orm';
import 'uuidv7';

const repo = new DrizzleOrderRepository(db);
const GET = async ({ url }) => {
  try {
    const page = parseInt(url.searchParams.get("page") || "1");
    const limit = parseInt(url.searchParams.get("limit") || "20");
    const cashierId = url.searchParams.get("cashierId") || void 0;
    const status = url.searchParams.get("status") || void 0;
    const paymentMethod = url.searchParams.get("method") || void 0;
    const startDate = url.searchParams.get("startDate") ? new Date(url.searchParams.get("startDate")) : void 0;
    const endDate = url.searchParams.get("endDate") ? new Date(url.searchParams.get("endDate")) : void 0;
    const result = await repo.findPaginated({
      page,
      pageSize: limit,
      cashierId,
      status,
      paymentMethod,
      startDate,
      endDate
    });
    return json(result);
  } catch (error) {
    console.error("[orders GET]", error);
    return json({ error: "Gagal mengambil data transaksi" }, { status: 500 });
  }
};
const POST = async ({ request }) => {
  try {
    const input = await request.json();
    const order = await repo.create(input);
    return json(order, { status: 201 });
  } catch (error) {
    console.error("[orders POST]", error);
    return json({ error: "Gagal membuat transaksi baru" }, { status: 500 });
  }
};

export { GET, POST };
//# sourceMappingURL=_server.ts-ujKZrm7U.js.map
