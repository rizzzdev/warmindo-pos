import { j as json } from './index.js-CqOAbHPq.js';
import { d as db } from './postgres-client-DciuZ7dA.js';
import { D as DrizzleMenuItemRepository } from './drizzle-menu-item.repository-Byy6xtn0.js';
import 'drizzle-orm/postgres-js';
import 'postgres';
import 'drizzle-orm/pg-core';
import 'drizzle-orm';
import 'uuidv7';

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

export { DELETE, GET, PATCH };
//# sourceMappingURL=_server.ts-DxumAsh2.js.map
