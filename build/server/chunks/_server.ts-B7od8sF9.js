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
    const date = url.searchParams.get("date") ? new Date(url.searchParams.get("date")) : /* @__PURE__ */ new Date();
    const summary = await repo.getDailySalesSummary(date);
    return json(summary);
  } catch (error) {
    console.error("[orders/summary GET]", error);
    return json({ error: "Gagal mengambil ringkasan penjualan" }, { status: 500 });
  }
};

export { GET };
//# sourceMappingURL=_server.ts-B7od8sF9.js.map
