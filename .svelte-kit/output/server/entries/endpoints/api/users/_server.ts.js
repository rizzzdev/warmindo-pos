import { json } from "@sveltejs/kit";
import { D as DrizzleUserRepository } from "../../../../chunks/drizzle-user.repository.js";
import { d as db } from "../../../../chunks/postgres-client.js";
const repo = new DrizzleUserRepository(db);
const GET = async () => {
  try {
    const users = await repo.findAll();
    return json(users);
  } catch (error) {
    console.error("[users GET]", error);
    return json({ error: "Gagal mengambil data pengguna" }, { status: 500 });
  }
};
const POST = async ({ request }) => {
  try {
    const input = await request.json();
    const user = await repo.create(input);
    return json(user, { status: 201 });
  } catch (error) {
    console.error("[users POST]", error);
    return json({ error: "Gagal membuat pengguna baru" }, { status: 500 });
  }
};
export {
  GET,
  POST
};
