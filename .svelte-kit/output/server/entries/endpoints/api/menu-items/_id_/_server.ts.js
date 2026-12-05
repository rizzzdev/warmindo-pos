import { json } from "@sveltejs/kit";
import { d as db } from "../../../../../chunks/postgres-client.js";
import { D as DrizzleMenuItemRepository } from "../../../../../chunks/drizzle-menu-item.repository.js";
const repo = new DrizzleMenuItemRepository(db);
const GET = async ({ params }) => {
  try {
    const item = await repo.findByIdWithRecipe(params.id);
    if (!item) return json({ error: "Menu tidak ditemukan" }, { status: 404 });
    return json(item);
  } catch (error) {
    console.error("[menu-items/[id] GET]", error);
    return json({ error: "Gagal mengambil data menu" }, { status: 500 });
  }
};
const PATCH = async ({ params, request }) => {
  try {
    const body = await request.json();
    if (Array.isArray(body.recipe)) {
      await repo.setRecipe(params.id, body.recipe);
    }
    const { recipe, ...updateInput } = body;
    let item = null;
    if (Object.keys(updateInput).length > 0) {
      if (typeof updateInput.isAvailable === "boolean") {
        item = await repo.toggleAvailability(params.id, updateInput.isAvailable);
      } else {
        item = await repo.update(params.id, updateInput);
      }
    }
    return json(item ?? await repo.findByIdWithRecipe(params.id));
  } catch (error) {
    console.error("[menu-items/[id] PATCH]", error);
    return json({ error: "Gagal memperbarui menu" }, { status: 500 });
  }
};
const DELETE = async ({ params }) => {
  try {
    const ok = await repo.softDelete(params.id);
    if (!ok) return json({ error: "Menu tidak ditemukan" }, { status: 404 });
    return json({ success: true });
  } catch (error) {
    console.error("[menu-items/[id] DELETE]", error);
    return json({ error: "Gagal menghapus menu" }, { status: 500 });
  }
};
export {
  DELETE,
  GET,
  PATCH
};
