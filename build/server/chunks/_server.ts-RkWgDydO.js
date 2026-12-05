import { j as json } from './index.js-CqOAbHPq.js';
import { d as db } from './postgres-client-DciuZ7dA.js';
import { D as DrizzleMenuItemRepository } from './drizzle-menu-item.repository-Byy6xtn0.js';
import 'drizzle-orm/postgres-js';
import 'postgres';
import 'drizzle-orm/pg-core';
import 'drizzle-orm';
import 'uuidv7';

const repo = new DrizzleMenuItemRepository(db);
const GET = async ({ url }) => {
  try {
    const category = url.searchParams.get("category") || void 0;
    const availableOnly = url.searchParams.get("available") === "true";
    const searchQuery = url.searchParams.get("q") || void 0;
    const withRecipes = url.searchParams.get("withRecipes") !== "false";
    if (withRecipes) {
      const items = await repo.findAllWithRecipes({ category, availableOnly, searchQuery });
      return json(items);
    } else {
      const items = await repo.findAll({ category, availableOnly, searchQuery });
      return json(items);
    }
  } catch (error) {
    console.error("[menu-items GET]", error);
    return json({ error: "Gagal mengambil data menu" }, { status: 500 });
  }
};
const POST = async ({ request }) => {
  try {
    const input = await request.json();
    const item = await repo.create(input);
    return json(item, { status: 201 });
  } catch (error) {
    console.error("[menu-items POST]", error);
    return json({ error: "Gagal membuat menu baru" }, { status: 500 });
  }
};

export { GET, POST };
//# sourceMappingURL=_server.ts-RkWgDydO.js.map
