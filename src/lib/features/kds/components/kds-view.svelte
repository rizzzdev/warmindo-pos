<script lang="ts">
  import Icon from '$lib/components/atoms/icon.svelte';
  import Button from '$lib/components/atoms/button.svelte';
  import KitchenSopModal from './kitchen-sop-modal.svelte';
  import { kdsStore } from '../stores/kds.store.svelte';
  import { posDb } from '$lib/features/pos-db.svelte';
  import type { KitchenQueueTicket } from '$lib/features/pos-db.types';
  import type { AppUserRole } from '$lib/shared/types';

  interface Props {
    role?: AppUserRole;
  }

  let { role = 'cooker' }: Props = $props();

  const waiting = $derived(kdsStore.waitingTickets);
  const cooking = $derived(kdsStore.cookingTickets);
  const ready = $derived(kdsStore.readyTickets);
  const activeCount = $derived(kdsStore.activeCount);
  const lowStock = $derived(posDb.lowStockItems);
</script>

<div class="w-full">
  <!-- Header Bar -->
  <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-5">
    <div>
      <h2 class="text-lg font-extrabold text-slate-900 flex items-center gap-2">
        <span>Antrian Dapur (KDS Live)</span>
        <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-900 border border-amber-200">
          Real-Time Kitchen
        </span>
      </h2>
      <p class="text-xs text-slate-500">
        Sentuh item/topping untuk mencoret takaran yang sudah dimasak.
      </p>
    </div>
    <div class="flex items-center gap-2">
      <Button
        variant="outline"
        size="sm"
        icon="menu_book"
        onclick={() => kdsStore.openSopModal()}
      >
        SOP Takaran
      </Button>
      <div class="px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-bold flex items-center gap-2 shadow-subtle">
        <span class="w-2 h-2 rounded-full bg-brand-green animate-pulse"></span>
        <span>{activeCount} Pesanan Aktif</span>
      </div>
    </div>
  </div>

  <!-- Low Stock Alert Box -->
  {#if lowStock.length > 0}
    <div class="mb-4 p-3 rounded-xl bg-brand-redSoft border border-brand-red/20 flex items-center justify-between">
      <div class="flex items-center gap-2.5">
        <Icon name="error" fill class="text-brand-red text-xl" />
        <div>
          <h4 class="text-xs font-bold text-brand-red">Peringatan Stok Dapur Kritis</h4>
          <p class="text-[11px] text-slate-600 mt-0.5">
            Bahan baku <strong>{lowStock.map(i => `${i.name} (${i.stock} ${i.unit})`).join(', ')}</strong> menipis!
          </p>
        </div>
      </div>
      <a
        href={role === 'owner' ? '/owner/inventory' : '/cooker/inventory'}
        class="text-xs font-bold text-brand-red hover:underline shrink-0"
      >
        Periksa Stok
      </a>
    </div>
  {/if}

  <!-- 3-Column Kanban Board -->
  <div class="grid grid-cols-1 md:grid-cols-3 gap-5 w-full items-start">
    
    <!-- Column 1: Waiting -->
    <div class="bg-slate-200/60 rounded-xl p-3.5 border border-slate-300/80 flex flex-col min-h-[500px]">
      <div class="flex items-center justify-between mb-3 pb-2 border-b border-slate-300">
        <div class="flex items-center gap-2">
          <span class="w-2.5 h-2.5 rounded-full bg-brand-red"></span>
          <h3 class="text-xs font-extrabold uppercase tracking-wider text-slate-800">Menunggu Dimasak</h3>
        </div>
        <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-brand-red text-white tabular-nums">
          {waiting.length}
        </span>
      </div>
      <div class="space-y-3 flex-1 overflow-y-auto max-h-[calc(100vh-250px)] no-scrollbar">
        {#if waiting.length === 0}
          <div class="py-12 text-center text-xs text-slate-400">Tidak ada antrian baru</div>
        {:else}
          {#each waiting as ticket}
            {@render ticketCard(ticket)}
          {/each}
        {/if}
      </div>
    </div>

    <!-- Column 2: Cooking -->
    <div class="bg-amber-50/60 rounded-xl p-3.5 border border-amber-200 flex flex-col min-h-[500px]">
      <div class="flex items-center justify-between mb-3 pb-2 border-b border-amber-200">
        <div class="flex items-center gap-2">
          <span class="w-2.5 h-2.5 rounded-full bg-brand-yellow"></span>
          <h3 class="text-xs font-extrabold uppercase tracking-wider text-amber-900">Sedang Dimasak</h3>
        </div>
        <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-brand-yellow text-white tabular-nums">
          {cooking.length}
        </span>
      </div>
      <div class="space-y-3 flex-1 overflow-y-auto max-h-[calc(100vh-250px)] no-scrollbar">
        {#if cooking.length === 0}
          <div class="py-12 text-center text-amber-700/60">Tidak ada yang sedang dimasak</div>
        {:else}
          {#each cooking as ticket}
            {@render ticketCard(ticket)}
          {/each}
        {/if}
      </div>
    </div>

    <!-- Column 3: Ready -->
    <div class="bg-emerald-50/60 rounded-xl p-3.5 border border-emerald-200 flex flex-col min-h-[500px]">
      <div class="flex items-center justify-between mb-3 pb-2 border-b border-emerald-200">
        <div class="flex items-center gap-2">
          <span class="w-2.5 h-2.5 rounded-full bg-brand-green"></span>
          <h3 class="text-xs font-extrabold uppercase tracking-wider text-emerald-900">Siap Disajikan</h3>
        </div>
        <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-brand-green text-white tabular-nums">
          {ready.length}
        </span>
      </div>
      <div class="space-y-3 flex-1 overflow-y-auto max-h-[calc(100vh-250px)] no-scrollbar">
        {#if ready.length === 0}
          <div class="py-12 text-center text-emerald-700/60">Tidak ada pesanan menunggu diantar</div>
        {:else}
          {#each ready as ticket}
            {@render ticketCard(ticket)}
          {/each}
        {/if}
      </div>
    </div>

  </div>
</div>

<!-- Snippet Ticket Card -->
{#snippet ticketCard(ticket: KitchenQueueTicket)}
  {@const isUrgent = ticket.elapsedMinutes >= 10}
  <div
    class="bg-white rounded-xl p-3.5 border shadow-subtle flex flex-col justify-between transition-all {ticket.status === 'cooking' ? (isUrgent ? 'border-brand-red border-2 shadow-card' : 'border-amber-300') : (ticket.status === 'ready' ? 'border-emerald-300' : 'border-slate-200')}"
  >
    <div>
      <div class="flex items-center justify-between pb-2 border-b border-slate-100 mb-2">
        <div>
          <span class="font-mono font-extrabold text-xs text-brand-red">#{ticket.invoice}</span>
          <h4 class="font-bold text-xs text-slate-900">{ticket.customerName || 'Pelanggan'}</h4>
        </div>
        <div class="text-right">
          <span class="font-mono text-[10px] text-slate-400 block">{ticket.orderTime}</span>
          <span class="inline-flex items-center gap-0.5 text-[10px] font-bold {isUrgent ? 'text-brand-red animate-pulse' : 'text-slate-600'}">
            <Icon name="timer" class="text-[12px]" /> {ticket.elapsedMinutes} mnt
          </span>
        </div>
      </div>

      <!-- Items List with Strikethrough Checklist -->
      <div class="space-y-1 my-1.5">
        {#each ticket.items as item, idx}
          <div
            onclick={() => kdsStore.toggleItemDone(ticket.id, idx)}
            role="button"
            tabindex="0"
            onkeydown={(e) => e.key === 'Enter' && kdsStore.toggleItemDone(ticket.id, idx)}
            class="py-1.5 border-b border-dashed border-slate-100 last:border-0 cursor-pointer select-none group/item"
          >
            <div class="flex items-start justify-between text-xs {item.done ? 'line-through text-slate-400' : 'font-bold text-slate-900'}">
              <span class="flex items-center gap-1">
                <Icon
                  name={item.done ? 'check_box' : 'check_box_outline_blank'}
                  class="text-[14px] {item.done ? 'text-brand-green fill' : 'text-slate-300 group-hover/item:text-slate-500'}"
                />
                {item.qty}x {item.name}
              </span>
            </div>
            {#if item.spiceLevel}
              <span class="inline-block mt-0.5 px-1.5 py-0.2 rounded text-[9px] font-bold {item.done ? 'bg-slate-100 text-slate-400' : 'bg-red-50 text-brand-red'}">
                {item.spiceLevel}
              </span>
            {/if}
            {#if item.toppings && item.toppings.length > 0}
              <div class="mt-0.5 text-[9px] {item.done ? 'text-slate-400' : 'text-amber-800 font-semibold'}">
                + {item.toppings.join(', ')}
              </div>
            {/if}
            {#if item.note}
              <p class="text-[9px] {item.done ? 'text-slate-300' : 'text-slate-500 italic'} mt-0.5">
                "{item.note}"
              </p>
            {/if}
          </div>
        {/each}
      </div>
    </div>

    <!-- Action Buttons -->
    <div class="mt-2.5 pt-2">
      {#if ticket.status === 'waiting'}
        <Button
          variant="yellow"
          size="sm"
          icon="skillet"
          class="w-full font-bold shadow-subtle"
          onclick={() => kdsStore.updateTicketStatus(ticket.id, 'cooking')}
        >
          Mulai Masak
        </Button>
      {:else if ticket.status === 'cooking'}
        <Button
          variant="green"
          size="sm"
          icon="check_circle"
          class="w-full font-bold shadow-subtle"
          onclick={() => kdsStore.updateTicketStatus(ticket.id, 'ready')}
        >
          Pesanan Siap Saji
        </Button>
      {:else}
        <Button
          variant="outline"
          size="sm"
          icon="done_all"
          class="w-full font-bold bg-slate-100 hover:bg-slate-200 text-slate-700"
          onclick={() => kdsStore.updateTicketStatus(ticket.id, 'completed')}
        >
          Selesai Diantar
        </Button>
      {/if}
    </div>
  </div>
{/snippet}

<!-- Kitchen SOP Modal -->
<KitchenSopModal />
