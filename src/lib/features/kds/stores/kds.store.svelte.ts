import { posDb } from '$lib/features/pos-db.svelte';
import type { KitchenQueueTicket } from '$lib/features/pos-db.types';
import { toastStore } from '$lib/shared/stores';

class KdsStore {
  sopModalOpen = $state<boolean>(false);

  get waitingTickets(): KitchenQueueTicket[] {
    return posDb.kitchenQueue.filter(ticket => ticket.status === 'waiting');
  }

  get cookingTickets(): KitchenQueueTicket[] {
    return posDb.kitchenQueue.filter(ticket => ticket.status === 'cooking');
  }

  get readyTickets(): KitchenQueueTicket[] {
    return posDb.kitchenQueue.filter(ticket => ticket.status === 'ready');
  }

  get activeCount(): number {
    return this.waitingTickets.length + this.cookingTickets.length;
  }

  async toggleItemDone(ticketId: string, itemIndex: number): Promise<void> {
    const foundTicket = posDb.kitchenQueue.find(ticket => ticket.id === ticketId);
    if (foundTicket && foundTicket.items[itemIndex]) {
      foundTicket.items[itemIndex].done = !foundTicket.items[itemIndex].done;
    }
  }

  async updateTicketStatus(ticketId: string, newStatus: 'waiting' | 'cooking' | 'ready' | 'completed'): Promise<void> {
    const foundTicket = posDb.kitchenQueue.find(ticket => ticket.id === ticketId);
    if (!foundTicket) return;

    if (newStatus === 'completed') {
      posDb.kitchenQueue = posDb.kitchenQueue.filter(ticket => ticket.id !== ticketId);
      toastStore.success(`Pesanan #${foundTicket.invoice} selesai diantar`);
    } else {
      await posDb.updateKdsStatus(ticketId, newStatus);
      toastStore.success(`Pesanan #${foundTicket.invoice} diubah ke ${newStatus === 'cooking' ? 'Sedang Dimasak' : 'Siap Saji'}`);
    }
  }

  openSopModal(): void {
    this.sopModalOpen = true;
  }

  closeSopModal(): void {
    this.sopModalOpen = false;
  }
}

export const kdsStore = new KdsStore();
