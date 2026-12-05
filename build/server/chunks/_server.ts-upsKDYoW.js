import { j as json } from './index.js-CqOAbHPq.js';
import { d as db } from './postgres-client-DciuZ7dA.js';
import { D as DrizzleIngredientRepository } from './drizzle-ingredient.repository-dEFFKPEM.js';
import 'drizzle-orm/postgres-js';
import 'postgres';
import 'drizzle-orm/pg-core';
import 'drizzle-orm';
import 'uuidv7';
import './ingredient.domain-BqtC3Vp8.js';

const repo = new DrizzleIngredientRepository(db);
const GET = async ({ url }) => {
  try {
    const status = url.searchParams.get("status") || void 0;
    const category = url.searchParams.get("category") || void 0;
    const searchQuery = url.searchParams.get("q") || void 0;
    const lowStockOnly = url.searchParams.get("lowStock") === "true";
    const items = await repo.findAll({ status, category, searchQuery, lowStockOnly });
    return json(items);
  } catch (error) {
    console.error("[ingredients GET]", error);
    return json({ error: "Gagal mengambil data bahan baku" }, { status: 500 });
  }
};
const POST = async ({ request }) => {
  try {
    const input = await request.json();
    const item = await repo.create(input);
    return json(item, { status: 201 });
  } catch (error) {
    console.error("[ingredients POST]", error);
    return json({ error: "Gagal membuat bahan baku baru" }, { status: 500 });
  }
};

export { GET, POST };
//# sourceMappingURL=_server.ts-upsKDYoW.js.map
