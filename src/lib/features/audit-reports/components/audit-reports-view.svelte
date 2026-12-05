<script lang="ts">
  import Icon from '$lib/components/atoms/icon.svelte';
  import Button from '$lib/components/atoms/button.svelte';
  import StatCard from '$lib/components/molecules/stat-card.svelte';
  import DataTable from '$lib/components/organisms/data-table.svelte';
  import ReceiptModal from '$lib/features/pos/components/receipt-modal.svelte';
  import { posStore } from '$lib/features/pos/stores/pos.store.svelte';
  import { posDb } from '$lib/features/pos-db.svelte';
  import { toastStore } from '$lib/shared/stores';
  import { formatRupiah, downloadCsv } from '$lib/shared/utils';
  import type { TransactionRecord } from '$lib/features/pos-db.types';

  import DropdownSelect, { type DropdownOption } from '$lib/components/molecules/dropdown-select.svelte';

  let selectedCashierId = $state<string>('ALL');
  let selectedShift = $state<string>('ALL');

  const cashiers = $derived(posDb.users.filter(u => u.roles.includes('cashier')));
  const shifts = $derived(posDb.shifts);

  const cashierOptions = $derived<DropdownOption[]>([
    { value: 'ALL', label: 'Semua Kasir', icon: 'groups' },
    ...cashiers.map(c => ({
      value: c.id,
      label: c.name,
      icon: 'point_of_sale',
      badge: c.shift.split(' ')[0],
      subtitle: c.shift
    }))
  ]);

  const shiftOptions = $derived<DropdownOption[]>([
    { value: 'ALL', label: 'Semua Shift', icon: 'schedule' },
    ...shifts.map(s => ({
      value: s.name,
      label: s.name,
      icon: 'access_time',
      badge: `${s.start} - ${s.end}`,
      subtitle: `Total: ${s.totalHours}`
    }))
  ]);

  const filteredTransactions = $derived(
    posDb.transactions.filter(t => {
      const matchCashier = selectedCashierId === 'ALL' || t.cashierId === selectedCashierId;
      const matchShift = selectedShift === 'ALL' || t.shift.includes(selectedShift);
      return matchCashier && matchShift;
    })
  );

  const filteredCashflow = $derived(
    posDb.cashflow.filter(c => {
      const matchCashier = selectedCashierId === 'ALL' || c.cashierId === selectedCashierId;
      const matchShift = selectedShift === 'ALL' || c.shift.includes(selectedShift);
      return matchCashier && matchShift;
    })
  );

  const totalIncome = $derived(
    filteredTransactions.reduce((sum, t) => sum + t.total, 0)
  );

  const totalExpense = $derived(
    filteredCashflow.filter(c => c.type === 'Pengeluaran').reduce((sum, c) => sum + c.amount, 0)
  );

  const netCash = $derived(totalIncome - totalExpense);

  function handleExportCsv() {
    let csv = 'No Nota,Waktu,Kasir,Shift,Pelanggan,Rincian Menu,Metode Bayar,Total\n';
    filteredTransactions.forEach(t => {
      csv += `"${t.invoice}","${t.time}","${t.cashierName}","${t.shift}","${t.customerName || 'Umum'}","${t.items}","${t.method}",${t.total}\n`;
    });
    downloadCsv(csv, 'WarmindoPOS-Audit-Shift.csv');
    toastStore.success('File CSV Audit berhasil diunduh!');
  }

  function viewReceipt(tx: TransactionRecord) {
    posStore.lastTransaction = tx;
    posStore.lastGivenAmount = tx.total;
    posStore.lastChangeAmount = 0;
    posStore.receiptModalOpen = true;
  }
</script>

<div class="w-full">
  <!-- Header Bar -->
  <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-5">
    <div>
      <h2 class="text-lg font-extrabold text-slate-900">Audit Omzet & Kas Per Shift</h2>
      <p class="text-xs text-slate-500">
        Pantau omzet, belanja operasional, dan setoran kas bersih dari kasir & shift.
      </p>
    </div>
    <Button
      variant="outline"
      size="sm"
      icon="download"
      onclick={handleExportCsv}
    >
      Ekspor CSV
    </Button>
  </div>

  <!-- Filter Bar -->
  <div class="bg-white p-3.5 rounded-xl border border-slate-200 shadow-subtle mb-5 flex flex-col sm:flex-row items-center gap-3 w-full">
    <div class="flex-1 w-full">
      <label for="audit-filter-cashier" class="block text-[11px] font-bold text-slate-700 mb-1">
        Filter Staf Kasir:
      </label>
      <DropdownSelect
        id="audit-filter-cashier"
        options={cashierOptions}
        bind:value={selectedCashierId}
        placeholder="Pilih Kasir..."
      />
    </div>

    <div class="flex-1 w-full">
      <label for="audit-filter-shift" class="block text-[11px] font-bold text-slate-700 mb-1">
        Filter Shift:
      </label>
      <DropdownSelect
        id="audit-filter-shift"
        options={shiftOptions}
        bind:value={selectedShift}
        placeholder="Pilih Shift..."
      />
    </div>
  </div>

  <!-- 3 Metric Cards -->
  <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-5 w-full">
    <StatCard
      title="Pendapatan / Omzet"
      amount={totalIncome}
      icon="payments"
      variant="green"
      subtitle="{filteredTransactions.length} Pesanan Selesai"
    />
    <StatCard
      title="Pengeluaran Belanja"
      amount={totalExpense}
      icon="shopping_bag"
      variant="red"
      subtitle="Belanja bahan & operasional shift"
    />
    <StatCard
      title="Setoran Kas Bersih"
      amount={netCash}
      icon="account_balance_wallet"
      variant="blue"
      subtitle="Uang fisik wajib disetor ke Owner"
    />
  </div>

  <!-- Transactions Table -->
  <div class="bg-white rounded-xl border border-slate-200 shadow-card overflow-hidden w-full">
    <div class="p-3.5 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
      <h3 class="font-bold text-slate-900 text-xs sm:text-sm">Rincian Transaksi Shift Terpilih</h3>
      <span class="text-[11px] text-slate-400">
        Menampilkan {filteredTransactions.length} Transaksi
      </span>
    </div>

    <DataTable
      isEmpty={filteredTransactions.length === 0}
      emptyIcon="monitoring"
      emptyTitle="Tidak Ada Transaksi"
      emptySubtitle="Tidak ada catatan transaksi yang sesuai dengan filter kasir & shift yang dipilih."
    >
      {#snippet header()}
        <tr class="border-b border-slate-200 bg-slate-50 text-slate-600 uppercase font-bold text-[10px]">
          <th class="py-3 px-4">No. Nota</th>
          <th class="py-3 px-4">Waktu</th>
          <th class="py-3 px-4">Kasir & Shift</th>
          <th class="py-3 px-4">Pelanggan</th>
          <th class="py-3 px-4">Rincian Menu</th>
          <th class="py-3 px-4">Metode</th>
          <th class="py-3 px-4 text-right">Total</th>
          <th class="py-3 px-4 text-center">Struk</th>
        </tr>
      {/snippet}

      {#snippet body()}
        {#each filteredTransactions as tx}
          <tr class="hover:bg-slate-50 transition-colors">
            <td class="py-3 px-4 font-mono font-bold text-brand-red">#{tx.invoice}</td>
            <td class="py-3 px-4 font-mono text-xs text-slate-500">{tx.time}</td>
            <td class="py-3 px-4">
              <div class="font-bold text-slate-800">{tx.cashierName}</div>
              <div class="text-[10px] text-slate-400">{tx.shift}</div>
            </td>
            <td class="py-3 px-4 font-semibold text-slate-800">{tx.customerName || 'Umum'}</td>
            <td class="py-3 px-4 font-medium text-slate-700">{tx.items}</td>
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
</div>

<ReceiptModal />
