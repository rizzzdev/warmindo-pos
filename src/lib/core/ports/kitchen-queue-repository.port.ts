import type {
  KitchenQueueTicketEntity,
  KitchenQueueStatus,
  CreateKitchenQueueTicketInput
} from '../domain/kitchen-queue.domain';

export interface KitchenQueueRepositoryPort {
  findAll(includeCompleted?: boolean): Promise<KitchenQueueTicketEntity[]>;
  findById(id: string): Promise<KitchenQueueTicketEntity | null>;
  create(input: CreateKitchenQueueTicketInput): Promise<KitchenQueueTicketEntity>;
  updateTicketStatus(id: string, status: KitchenQueueStatus): Promise<KitchenQueueTicketEntity | null>;
  toggleItemDone(ticketId: string, itemId: string, isDone: boolean): Promise<boolean>;
  softDelete(id: string): Promise<boolean>;
}
