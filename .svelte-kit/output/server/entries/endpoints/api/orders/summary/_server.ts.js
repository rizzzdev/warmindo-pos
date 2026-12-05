import { json } from "@sveltejs/kit";
import { d as db } from "../../../../../chunks/postgres-client.js";
import { D as DrizzleOrderRepository } from "../../../../../chunks/drizzle-order.repository.js";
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
export {
  GET
};
