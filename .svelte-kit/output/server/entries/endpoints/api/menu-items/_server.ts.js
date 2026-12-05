import { json } from "@sveltejs/kit";
import { d as db } from "../../../../chunks/postgres-client.js";
import { D as DrizzleMenuItemRepository } from "../../../../chunks/drizzle-menu-item.repository.js";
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
export {
  GET,
  POST
};
