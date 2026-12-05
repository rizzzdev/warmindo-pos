import { eq, and, isNull } from 'drizzle-orm';
import type { KitchenQueueRepositoryPort } from '$lib/core/ports/kitchen-queue-repository.port';
import type {
  KitchenQueueTicketEntity,
  KitchenQueueItemEntity,
  KitchenQueueStatus,
  CreateKitchenQueueTicketInput
} from '$lib/core/domain/kitchen-queue.domain';
import { db, type AppDatabase } from '../postgres-client';
import { kitchenQueueTickets, kitchenQueueItems } from '../schema';
import { uuidv7 } from 'uuidv7';

export class DrizzleKitchenQueueRepository implements KitchenQueueRepositoryPort {
  constructor(private readonly database: AppDatabase = db) {}

  private parseItems(rows: (typeof kitchenQueueItems.$inferSelect)[]): KitchenQueueItemEntity[] {
    return rows.map((r) => ({
      id: r.id,
      ticketId: r.ticketId,
      name: r.name,
      qty: r.qty,
      spiceLevel: r.spiceLevel,
      toppings: JSON.parse(r.toppings) as string[],
      note: r.note,
      isDone: r.isDone,
      createdAt: r.createdAt,
      updatedAt: r.updatedAt,
      deletedAt: null
    }));
  }

  private async loadTicketWithItems(
    ticketRow: typeof kitchenQueueTickets.$inferSelect
  ): Promise<KitchenQueueTicketEntity> {
    const itemRows = await this.database
      .select()
      .from(kitchenQueueItems)
      .where(eq(kitchenQueueItems.ticketId, ticketRow.id));

    return {
      id: ticketRow.id,
      invoice: ticketRow.invoice,
      customerName: ticketRow.customerName,
      orderTime: ticketRow.orderTime,
      elapsedMinutes: ticketRow.elapsedMinutes,
      status: ticketRow.status as KitchenQueueStatus,
      items: this.parseItems(itemRows),
      createdAt: ticketRow.createdAt,
      updatedAt: ticketRow.updatedAt,
      deletedAt: ticketRow.deletedAt
    };
  }

  async findAll(includeCompleted: boolean = false): Promise<KitchenQueueTicketEntity[]> {
    const conditions = [isNull(kitchenQueueTickets.deletedAt)];
    if (!includeCompleted) {
      // Only fetch waiting or cooking tickets
    }

    const ticketRows = await this.database
      .select()
      .from(kitchenQueueTickets)
      .where(and(...conditions));

    return Promise.all(ticketRows.map((t) => this.loadTicketWithItems(t)));
  }

  async findById(id: string): Promise<KitchenQueueTicketEntity | null> {
    const rows = await this.database
      .select()
      .from(kitchenQueueTickets)
      .where(and(eq(kitchenQueueTickets.id, id), isNull(kitchenQueueTickets.deletedAt)))
      .limit(1);
    if (!rows[0]) return null;
    return this.loadTicketWithItems(rows[0]);
  }

  async create(input: CreateKitchenQueueTicketInput): Promise<KitchenQueueTicketEntity> {
    const ticketId = uuidv7();
    const now = new Date();

    const insertedTickets = await this.database
      .insert(kitchenQueueTickets)
      .values({
        id: ticketId,
        invoice: input.invoice,
        customerName: input.customerName,
        orderTime: input.orderTime,
        elapsedMinutes: 0,
        status: 'waiting',
        createdAt: now,
        updatedAt: now,
        deletedAt: null
      })
      .returning();

    const ticket = insertedTickets[0];
    if (!ticket) throw new Error('Gagal membuat tiket antrian dapur');

    const insertedItems = await this.database
      .insert(kitchenQueueItems)
      .values(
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
      )
      .returning();

    return {
      id: ticket.id,
      invoice: ticket.invoice,
      customerName: ticket.customerName,
      orderTime: ticket.orderTime,
      elapsedMinutes: ticket.elapsedMinutes,
      status: ticket.status as KitchenQueueStatus,
      items: this.parseItems(insertedItems),
      createdAt: ticket.createdAt,
      updatedAt: ticket.updatedAt,
      deletedAt: ticket.deletedAt
    };
  }

  async updateTicketStatus(id: string, status: KitchenQueueStatus): Promise<KitchenQueueTicketEntity | null> {
    const updated = await this.database
      .update(kitchenQueueTickets)
      .set({ status, updatedAt: new Date() })
      .where(and(eq(kitchenQueueTickets.id, id), isNull(kitchenQueueTickets.deletedAt)))
      .returning();
    if (!updated[0]) return null;
    return this.loadTicketWithItems(updated[0]);
  }

  async toggleItemDone(ticketId: string, itemId: string, isDone: boolean): Promise<boolean> {
    const result = await this.database
      .update(kitchenQueueItems)
      .set({ isDone, updatedAt: new Date() })
      .where(and(eq(kitchenQueueItems.id, itemId), eq(kitchenQueueItems.ticketId, ticketId)))
      .returning({ id: kitchenQueueItems.id });
    return result.length > 0;
  }

  async softDelete(id: string): Promise<boolean> {
    const now = new Date();
    const result = await this.database
      .update(kitchenQueueTickets)
      .set({ deletedAt: now, updatedAt: now })
      .where(and(eq(kitchenQueueTickets.id, id), isNull(kitchenQueueTickets.deletedAt)))
      .returning({ id: kitchenQueueTickets.id });
    return result.length > 0;
  }
}
