import { json } from "@sveltejs/kit";
import { d as db } from "../../../../chunks/postgres-client.js";
import { D as DrizzleKitchenQueueRepository } from "../../../../chunks/drizzle-kitchen-queue.repository.js";
const repo = new DrizzleKitchenQueueRepository(db);
const GET = async ({ url }) => {
  try {
    const includeCompleted = url.searchParams.get("all") === "true";
    const tickets = await repo.findAll(includeCompleted);
    return json(tickets);
  } catch (error) {
    console.error("[kds GET]", error);
    return json({ error: "Gagal mengambil antrian dapur" }, { status: 500 });
  }
};
const POST = async ({ request }) => {
  try {
    const input = await request.json();
    const ticket = await repo.create(input);
    return json(ticket, { status: 201 });
  } catch (error) {
    console.error("[kds POST]", error);
    return json({ error: "Gagal membuat tiket antrian dapur" }, { status: 500 });
  }
};
export {
  GET,
  POST
};
