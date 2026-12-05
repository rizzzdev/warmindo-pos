<script lang="ts">
  import Icon from '$lib/components/atoms/icon.svelte';
  import DataTable from '$lib/components/organisms/data-table.svelte';
  import ReceiptModal from '$lib/features/pos/components/receipt-modal.svelte';
  import { posStore } from '$lib/features/pos/stores/pos.store.svelte';
  import { posDb } from '$lib/features/pos-db.svelte';
  import { authStore } from '$lib/shared/stores';
  import { formatRupiah } from '$lib/shared/utils';
  import type { TransactionRecord } from '$lib/features/pos-db.types';

  const user = $derived(authStore.currentUser);
  const myTransactions = $derived(
    posDb.transactions.filter(t => !user || t.cashierId === user.id)
  );

  function viewReceipt(tx: TransactionRecord) {
    posStore.lastTransaction = tx;
    posStore.lastGivenAmount = tx.total;
    posStore.lastChangeAmount = 0;
    posStore.receiptModalOpen = true;
  }
</script>

<div class="w-full">
  <div class="flex items-center justify-between mb-5">
    <div>
      <h2 class="text-lg font-extrabold text-slate-900">Riwayat Transaksi Shift Saya</h2>
      <p class="text-xs text-slate-500">Daftar nota penjualan yang dicetak pada shift aktif Anda.</p>
    </div>
  </div>

  <DataTable
    isEmpty={myTransactions.length === 0}
    emptyIcon="receipt_long"
    emptyTitle="Belum Ada Transaksi"
    emptySubtitle="Belum ada transaksi yang tercatat pada shift Anda saat ini."
  >
    {#snippet header()}
      <tr class="border-b border-slate-200 bg-slate-50 text-slate-600 uppercase font-bold text-[10px]">
        <th class="py-3 px-4">No. Nota</th>
        <th class="py-3 px-4">Waktu</th>
        <th class="py-3 px-4">Pelanggan</th>
        <th class="py-3 px-4">Rincian Menu</th>
        <th class="py-3 px-4">Metode</th>
        <th class="py-3 px-4 text-right">Total</th>
        <th class="py-3 px-4 text-center">Struk</th>
      </tr>
    {/snippet}

    {#snippet body()}
      {#each myTransactions as tx}
        <tr class="hover:bg-slate-50 transition-colors">
          <td class="py-3 px-4 font-mono font-bold text-brand-red">#{tx.invoice}</td>
          <td class="py-3 px-4 font-mono text-xs text-slate-500">{tx.time}</td>
          <td class="py-3 px-4 font-semibold text-slate-800">{tx.customerName || 'Umum'}</td>
          <td class="py-3 px-4 font-medium text-slate-800">{tx.items}</td>
          <td class="py-3 px-4">
            <span class="inline-block px-2 py-0.5 rounded text-[9px] font-bold {tx.method === 'QRIS' ? 'bg-sky-100 text-sky-800' : 'bg-emerald-100 text-emerald-800'}">
              {tx.method}
            </span>
          </td>
          <td class="py-3 px-4 text-right font-mono font-extrabold text-slate-900 tabular-nums">
            {formatRupiah(tx.total)}
          </td>
          <td class="py-3 px-4 text-center">
            <button
              type="button"
              onclick={() => viewReceipt(tx)}
              aria-label="Lihat Struk"
              class="p-1 rounded text-slate-500 hover:text-brand-red hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <Icon name="receipt" class="text-[16px]" />
            </button>
          </td>
        </tr>
      {/each}
    {/snippet}
  </DataTable>
</div>

<ReceiptModal />
