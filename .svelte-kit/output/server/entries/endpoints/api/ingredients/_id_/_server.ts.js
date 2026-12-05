import { json } from "@sveltejs/kit";
import { d as db } from "../../../../../chunks/postgres-client.js";
import { D as DrizzleIngredientRepository } from "../../../../../chunks/drizzle-ingredient.repository.js";
const repo = new DrizzleIngredientRepository(db);
const PATCH = async ({ params, request }) => {
  try {
    const body = await request.json();
    let item;
    if (typeof body.delta === "number") {
      item = await repo.adjustStock(params.id, body.delta);
    } else if (typeof body.stock === "number") {
      item = await repo.setExactStock(params.id, body.stock);
    } else {
      item = await repo.update(params.id, body);
    }
    if (!item) return json({ error: "Bahan baku tidak ditemukan" }, { status: 404 });
    return json(item);
  } catch (error) {
    console.error("[ingredients/[id] PATCH]", error);
    return json({ error: "Gagal memperbarui bahan baku" }, { status: 500 });
  }
};
const DELETE = async ({ params }) => {
  try {
    const ok = await repo.softDelete(params.id);
    if (!ok) return json({ error: "Bahan baku tidak ditemukan" }, { status: 404 });
    return json({ success: true });
  } catch (error) {
    console.error("[ingredients/[id] DELETE]", error);
    return json({ error: "Gagal menghapus bahan baku" }, { status: 500 });
  }
};
export {
  DELETE,
  PATCH
};
