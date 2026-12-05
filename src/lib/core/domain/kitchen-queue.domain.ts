import type { BaseEntity } from './common.domain';

export type KitchenQueueStatus = 'waiting' | 'cooking' | 'ready';

export interface KitchenQueueItemEntity extends BaseEntity {
  ticketId: string;
  name: string;
  qty: number;
  spiceLevel: string;
  toppings: string[]; // stored as JSON text in DB
  note: string;
  isDone: boolean;
}

export interface KitchenQueueTicketEntity extends BaseEntity {
  invoice: string;
  customerName: string;
  orderTime: string;
  elapsedMinutes: number;
  status: KitchenQueueStatus;
  items?: KitchenQueueItemEntity[];
}

export interface CreateKitchenQueueTicketInput {
  invoice: string;
  customerName: string;
  orderTime: string;
  items: {
    name: string;
    qty: number;
    spiceLevel: string;
    toppings: string[];
    note: string;
  }[];
}
