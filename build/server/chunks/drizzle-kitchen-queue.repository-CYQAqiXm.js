import { eq, isNull, and } from 'drizzle-orm';
import { d as db, k as kitchenQueueItems, b as kitchenQueueTickets } from './postgres-client-DciuZ7dA.js';
import { uuidv7 } from 'uuidv7';

class DrizzleKitchenQueueRepository {
  constructor(database = db) {
    this.database = database;
  }
  parseItems(rows) {
    return rows.map((r) => ({
      id: r.id,
      ticketId: r.ticketId,
      name: r.name,
      qty: r.qty,
      spiceLevel: r.spiceLevel,
      toppings: JSON.parse(r.toppings),
      note: r.note,
      isDone: r.isDone,
      createdAt: r.createdAt,
      updatedAt: r.updatedAt,
      deletedAt: null
    }));
  }
  async loadTicketWithItems(ticketRow) {
    const itemRows = await this.database.select().from(kitchenQueueItems).where(eq(kitchenQueueItems.ticketId, ticketRow.id));
    return {
      id: ticketRow.id,
      invoice: ticketRow.invoice,
      customerName: ticketRow.customerName,
      orderTime: ticketRow.orderTime,
      elapsedMinutes: ticketRow.elapsedMinutes,
      status: ticketRow.status,
      items: this.parseItems(itemRows),
      createdAt: ticketRow.createdAt,
      updatedAt: ticketRow.updatedAt,
      deletedAt: ticketRow.deletedAt
    };
  }
  async findAll(includeCompleted = false) {
    const conditions = [isNull(kitchenQueueTickets.deletedAt)];
    const ticketRows = await this.database.select().from(kitchenQueueTickets).where(and(...conditions));
    return Promise.all(ticketRows.map((t) => this.loadTicketWithItems(t)));
  }
  async findById(id) {
    const rows = await this.database.select().from(kitchenQueueTickets).where(and(eq(kitchenQueueTickets.id, id), isNull(kitchenQueueTickets.deletedAt))).limit(1);
    if (!rows[0]) return null;
    return this.loadTicketWithItems(rows[0]);
  }
  async create(input) {
    const ticketId = uuidv7();
    const now = /* @__PURE__ */ new Date();
    const insertedTickets = await this.database.insert(kitchenQueueTickets).values({
      id: ticketId,
      invoice: input.invoice,
      customerName: input.customerName,
      orderTime: input.orderTime,
      elapsedMinutes: 0,
      status: "waiting",
      createdAt: now,
      updatedAt: now,
      deletedAt: null
    }).returning();
    const ticket = insertedTickets[0];
    if (!ticket) throw new Error("Gagal membuat tiket antrian dapur");
    const insertedItems = await this.database.insert(kitchenQueueItems).values(
      input.items.map((item) => ({
        id: uuidv7(),
        ticketId,
        name: item.name,
        qty: item.qty,
        spiceLevel: item.spiceLevel,
        toppings: JSON.stringify(item.toppings),
        note: item.note,
        isDone: false,
        createdAt: now,
        updatedAt: now
      }))
    ).returning();
    return {
      id: ticket.id,
      invoice: ticket.invoice,
      customerName: ticket.customerName,
      orderTime: ticket.orderTime,
      elapsedMinutes: ticket.elapsedMinutes,
      status: ticket.status,
      items: this.parseItems(insertedItems),
      createdAt: ticket.createdAt,
      updatedAt: ticket.updatedAt,
      deletedAt: ticket.deletedAt
    };
  }
  async updateTicketStatus(id, status) {
    const updated = await this.database.update(kitchenQueueTickets).set({ status, updatedAt: /* @__PURE__ */ new Date() }).where(and(eq(kitchenQueueTickets.id, id), isNull(kitchenQueueTickets.deletedAt))).returning();
    if (!updated[0]) return null;
    return this.loadTicketWithItems(updated[0]);
  }
  async toggleItemDone(ticketId, itemId, isDone) {
    const result = await this.database.update(kitchenQueueItems).set({ isDone, updatedAt: /* @__PURE__ */ new Date() }).where(and(eq(kitchenQueueItems.id, itemId), eq(kitchenQueueItems.ticketId, ticketId))).returning({ id: kitchenQueueItems.id });
    return result.length > 0;
  }
  async softDelete(id) {
    const now = /* @__PURE__ */ new Date();
    const result = await this.database.update(kitchenQueueTickets).set({ deletedAt: now, updatedAt: now }).where(and(eq(kitchenQueueTickets.id, id), isNull(kitchenQueueTickets.deletedAt))).returning({ id: kitchenQueueTickets.id });
    return result.length > 0;
  }
}

export { DrizzleKitchenQueueRepository as D };
//# sourceMappingURL=drizzle-kitchen-queue.repository-CYQAqiXm.js.map
