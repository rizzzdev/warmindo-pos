import { json } from "@sveltejs/kit";
import { d as db } from "../../../../../chunks/postgres-client.js";
import { D as DrizzleCashflowRepository } from "../../../../../chunks/drizzle-cashflow.repository.js";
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
export {
  GET
};
