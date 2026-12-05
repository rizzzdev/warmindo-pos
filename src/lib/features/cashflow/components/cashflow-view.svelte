<script lang="ts">
  import Icon from '$lib/components/atoms/icon.svelte';
  import Button from '$lib/components/atoms/button.svelte';
  import DataTable from '$lib/components/organisms/data-table.svelte';
  import CashflowModal from './cashflow-modal.svelte';
  import { posDb } from '$lib/features/pos-db.svelte';
  import { toastStore } from '$lib/shared/stores';
  import { formatRupiah, downloadCsv } from '$lib/shared/utils';
  import type { CashflowEntry } from '$lib/features/pos-db.types';

  let modalOpen = $state(false);
  let editingEntry = $state<CashflowEntry | null>(null);

  const cashflow = $derived(posDb.cashflow);

  function openAddCashflow() {
    editingEntry = null;
    modalOpen = true;
  }

  function openEditCashflow(entry: CashflowEntry) {
    editingEntry = entry;
    modalOpen = true;
  }

  async function deleteCashflow(entry: CashflowEntry) {
    if (confirm(`Yakin ingin menghapus catatan kas "${entry.desc}" (${formatRupiah(entry.amount)})?`)) {
      posDb.cashflow = posDb.cashflow.filter(c => c !== entry);
      await posDb.reloadCashflow();
      toastStore.success('Catatan kas berhasil dihapus');
    }
  }

  function handleExportCsv() {
    let csv = 'Waktu,Jenis,Kategori,Keterangan,Kasir,Nominal\n';
    cashflow.forEach(c => {
      csv += `"${c.time}","${c.type}","${c.category}","${c.desc}","${c.cashierName}",${c.amount}\n`;
    });
    downloadCsv(csv, 'WarmindoPOS-Buku-Kas.csv');
    toastStore.success('File CSV Buku Kas berhasil diunduh!');
  }
</script>

<div class="w-full">
  <!-- Header Bar -->
  <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-5">
    <div>
      <h2 class="text-lg font-extrabold text-slate-900">Buku Kas & Pengeluaran Warung</h2>
      <p class="text-xs text-slate-500">
        Catat belanja operasional harian yang langsung sinkron dengan kas bersih.
      </p>
    </div>
    <div class="flex items-center gap-2">
      <Button
        variant="outline"
        size="sm"
        icon="download"
        onclick={handleExportCsv}
      >
        Unduh CSV
      </Button>
      <Button
        variant="red"
        size="sm"
        icon="add_circle"
        class="shadow-card font-bold"
        onclick={openAddCashflow}
      >
        Catat Arus Kas
      </Button>
    </div>
  </div>

  <!-- Cashflow Table -->
  <div class="bg-white rounded-xl border border-slate-200 shadow-card overflow-hidden w-full">
    <DataTable isEmpty={cashflow.length === 0} emptyTitle="Belum Ada Catatan Kas">
      {#snippet header()}
        <tr class="border-b border-slate-200 bg-slate-50 text-slate-600 uppercase font-bold text-[10px]">
          <th class="py-3 px-4">Waktu</th>
          <th class="py-3 px-4">Jenis</th>
          <th class="py-3 px-4">Kategori</th>
          <th class="py-3 px-4">Keterangan</th>
          <th class="py-3 px-4">Dicatat Oleh</th>
          <th class="py-3 px-4 font-mono text-right">Nominal</th>
          <th class="py-3 px-4 text-right">Aksi</th>
        </tr>
      {/snippet}

      {#snippet body()}
        {#each cashflow as cf}
          <tr class="hover:bg-slate-50 transition-colors">
            <td class="py-3 px-4 font-mono text-xs text-slate-500">{cf.time}</td>
            <td class="py-3 px-4">
              <span class="inline-flex items-center gap-0.5 px-2 py-0.5 rounded text-[9px] font-bold {cf.type === 'Pemasukan' ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-brand-red'}">
                {cf.type}
              </span>
            </td>
            <td class="py-3 px-4 font-semibold text-slate-800">{cf.category}</td>
            <td class="py-3 px-4 text-slate-600">{cf.desc}</td>
            <td class="py-3 px-4 text-slate-500 font-medium">{cf.cashierName || 'Owner'}</td>
            <td class="py-3 px-4 text-right font-mono font-bold tabular-nums {cf.type === 'Pemasukan' ? 'text-brand-green' : 'text-brand-red'}">
              {cf.type === 'Pemasukan' ? '+' : '-'}{formatRupiah(cf.amount)}
            </td>
            <td class="py-3 px-4 text-right">
              <div class="flex items-center justify-end gap-1">
                <button
                  type="button"
                  onclick={() => openEditCashflow(cf)}
                  aria-label="Edit Catatan Kas"
                  class="p-1 rounded text-slate-400 hover:text-brand-blue hover:bg-blue-50 cursor-pointer"
                  title="Edit Catatan Kas"
                >
                  <Icon name="edit" class="text-[16px]" />
                </button>
                <button
                  type="button"
                  onclick={() => deleteCashflow(cf)}
                  aria-label="Hapus Catatan Kas"
                  class="p-1 rounded text-slate-400 hover:text-brand-red hover:bg-red-50 cursor-pointer"
                  title="Hapus Catatan Kas"
                >
                  <Icon name="delete" class="text-[16px]" />
                </button>
              </div>
            </td>
          </tr>
        {/each}
      {/snippet}
    </DataTable>
  </div>
</div>

<!-- Modal Cashflow -->
<CashflowModal
  bind:open={modalOpen}
  {editingEntry}
  onclose={() => modalOpen = false}
/>
