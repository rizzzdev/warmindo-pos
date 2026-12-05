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
    const startDate = url.searchParams.get("start") ? new Date(url.searchParams.get("start")) : new Date((/* @__PURE__ */ new Date()).setDate(1));
    const endDate = url.searchParams.get("end") ? new Date(url.searchParams.get("end")) : /* @__PURE__ */ new Date();
    const summary = await repo.getSummary(startDate, endDate);
    return json(summary);
  } catch (error) {
    console.error("[cashflows/summary GET]", error);
    return json({ error: "Gagal mengambil ringkasan arus kas" }, { status: 500 });
  }
};

export { GET };
//# sourceMappingURL=_server.ts-KoiSxbNr.js.map
