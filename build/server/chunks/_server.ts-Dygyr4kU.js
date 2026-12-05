import { j as json } from './index.js-CqOAbHPq.js';
import { d as db } from './postgres-client-DciuZ7dA.js';
import { D as DrizzleCashflowRepository } from './drizzle-cashflow.repository-C-xShgC7.js';
import 'drizzle-orm/postgres-js';
import 'postgres';
import 'drizzle-orm/pg-core';
import 'drizzle-orm';
import 'uuidv7';

const repo = new DrizzleCashflowRepository(db);
const GET = async ({ url }) => {
  try {
    const page = parseInt(url.searchParams.get("page") || "1");
    const limit = parseInt(url.searchParams.get("limit") || "50");
    const type = url.searchParams.get("type") || void 0;
    const cashierId = url.searchParams.get("cashierId") || void 0;
    const startDate = url.searchParams.get("startDate") ? new Date(url.searchParams.get("startDate")) : void 0;
    const endDate = url.searchParams.get("endDate") ? new Date(url.searchParams.get("endDate")) : void 0;
    const result = await repo.findPaginated({ page, pageSize: limit, type, cashierId, startDate, endDate });
    return json(result);
  } catch (error) {
    console.error("[cashflows GET]", error);
    return json({ error: "Gagal mengambil data arus kas" }, { status: 500 });
  }
};
const POST = async ({ request }) => {
  try {
    const input = await request.json();
    const entry = await repo.create(input);
    return json(entry, { status: 201 });
  } catch (error) {
    console.error("[cashflows POST]", error);
    return json({ error: "Gagal mencatat arus kas" }, { status: 500 });
  }
};

export { GET, POST };
//# sourceMappingURL=_server.ts-Dygyr4kU.js.map
