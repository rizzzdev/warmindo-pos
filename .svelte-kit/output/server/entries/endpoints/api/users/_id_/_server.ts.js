import { json } from "@sveltejs/kit";
import { D as DrizzleUserRepository } from "../../../../../chunks/drizzle-user.repository.js";
import { d as db } from "../../../../../chunks/postgres-client.js";
const repo = new DrizzleUserRepository(db);
const PATCH = async ({ params, request }) => {
  try {
    const input = await request.json();
    const updated = await repo.update(params.id, input);
    if (!updated) return json({ error: "User tidak ditemukan" }, { status: 404 });
    return json(updated);
  } catch (error) {
    console.error("[users/[id] PATCH]", error);
    return json({ error: "Gagal memperbarui pengguna" }, { status: 500 });
  }
};
const DELETE = async ({ params }) => {
  try {
    const ok = await repo.softDelete(params.id);
    if (!ok) return json({ error: "User tidak ditemukan" }, { status: 404 });
    return json({ success: true });
  } catch (error) {
    console.error("[users/[id] DELETE]", error);
    return json({ error: "Gagal menghapus pengguna" }, { status: 500 });
  }
};
export {
  DELETE,
  PATCH
};
