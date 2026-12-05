import type { KitchenQueueRepositoryPort } from '$lib/core/ports/kitchen-queue-repository.port';
import type {
  KitchenQueueTicketEntity,
  KitchenQueueStatus,
  CreateKitchenQueueTicketInput
} from '$lib/core/domain/kitchen-queue.domain';
import { generateEntityId } from '$lib/core/domain/common.domain';

const KDS_KEY = 'warmindo_pos_kitchen_queue';

const INITIAL_TICKETS: KitchenQueueTicketEntity[] = [];

export class LocalStorageKitchenQueueRepository implements KitchenQueueRepositoryPort {
  private isBrowser(): boolean {
    return typeof window !== 'undefined' && typeof localStorage !== 'undefined';
  }

  private getTicketsFromStorage(): KitchenQueueTicketEntity[] {
    if (this.isBrowser()) {
      const raw = localStorage.getItem(KDS_KEY);
      if (!raw) return [...INITIAL_TICKETS];
      try {
        const parsed = JSON.parse(raw) as Array<KitchenQueueTicketEntity & { createdAt: string; updatedAt: string; deletedAt?: string | null }>;
        return parsed.map((item) => ({
          ...item,
          createdAt: new Date(item.createdAt),
          updatedAt: new Date(item.updatedAt),
          deletedAt: item.deletedAt ? new Date(item.deletedAt) : null
        }));
      } catch {
        return [...INITIAL_TICKETS];
      }
    }
    return [...INITIAL_TICKETS];
  }

  private saveTicketsToStorage(tickets: KitchenQueueTicketEntity[]): void {
    if (this.isBrowser()) {
      localStorage.setItem(KDS_KEY, JSON.stringify(tickets));
    }
  }

  async findAll(includeCompleted?: boolean): Promise<KitchenQueueTicketEntity[]> {
    const list = this.getTicketsFromStorage().filter((t) => t.deletedAt === null);
    if (includeCompleted) return list;
    return list.filter((t) => t.status !== 'ready');
  }

  async findById(id: string): Promise<KitchenQueueTicketEntity | null> {
    const ticket = this.getTicketsFromStorage().find((t) => t.id === id && t.deletedAt === null);
    return ticket ? { ...ticket } : null;
  }

  async create(input: CreateKitchenQueueTicketInput): Promise<KitchenQueueTicketEntity> {
    const list = this.getTicketsFromStorage();
    const now = new Date();
    const newTicket: KitchenQueueTicketEntity = {
      id: generateEntityId(),
      invoice: input.invoice,
      customerName: input.customerName,
      orderTime: input.orderTime,
      elapsedMinutes: 0,
      status: 'waiting',
      createdAt: now,
      updatedAt: now,
      deletedAt: null
    };
    list.unshift(newTicket);
    this.saveTicketsToStorage(list);
    return { ...newTicket };
  }

  async updateTicketStatus(id: string, status: KitchenQueueStatus): Promise<KitchenQueueTicketEntity | null> {
    const list = this.getTicketsFromStorage();
    const index = list.findIndex((t) => t.id === id && t.deletedAt === null);
    if (index === -1) return null;
    const existing = list[index];
    if (!existing) return null;
    const updated: KitchenQueueTicketEntity = {
      ...existing,
      status,
      updatedAt: new Date()
    };
    list[index] = updated;
    this.saveTicketsToStorage(list);
    return { ...updated };
  }

  async toggleItemDone(_ticketId: string, _itemId: string, _isDone: boolean): Promise<boolean> {
    return true;
  }

  async softDelete(id: string): Promise<boolean> {
    const list = this.getTicketsFromStorage();
    const index = list.findIndex((t) => t.id === id && t.deletedAt === null);
    if (index === -1) return false;
    const existing = list[index];
    if (!existing) return false;
    list[index] = { ...existing, deletedAt: new Date(), updatedAt: new Date() };
    this.saveTicketsToStorage(list);
    return true;
  }
}
