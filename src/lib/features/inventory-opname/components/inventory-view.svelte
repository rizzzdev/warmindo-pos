<script lang="ts">
  import Icon from '$lib/components/atoms/icon.svelte';
  import Button from '$lib/components/atoms/button.svelte';
  import DataTable from '$lib/components/organisms/data-table.svelte';
  import OpnameModal from './opname-modal.svelte';
  import InventoryItemModal from './inventory-item-modal.svelte';
  import { posDb } from '$lib/features/pos-db.svelte';
  import { toastStore } from '$lib/shared/stores';
  import { downloadCsv } from '$lib/shared/utils';
  import type { AppUserRole } from '$lib/shared/types';
  import type { InventoryItem } from '$lib/features/pos-db.types';

  interface Props {
    role?: AppUserRole;
  }

  let { role = 'owner' }: Props = $props();

  let opnameModalOpen = $state(false);
  let itemModalOpen = $state(false);
  let selectedItemId = $state('B01');
  let editingItem = $state<InventoryItem | null>(null);

  const isOwner = $derived(role === 'owner');
  const inventory = $derived(posDb.inventory);
  const logs = $derived(posDb.opnameLogs);

  function openOpname(itemId: string = 'B01') {
    selectedItemId = itemId;
    opnameModalOpen = true;
  }

  function openAddItem() {
    editingItem = null;
    itemModalOpen = true;
  }

  function openEditItem(item: InventoryItem) {
    editingItem = item;
    itemModalOpen = true;
  }

  async function deleteItem(item: InventoryItem) {
    if (inventory.length <= 1) {
      toastStore.error('Minimal harus ada 1 bahan baku terdaftar!');
      return;
    }
    if (confirm(`Yakin ingin menghapus bahan baku ${item.name}?`)) {
      await posDb.deleteIngredient(item.id);
      toastStore.success(`Bahan ${item.name} berhasil dihapus`);
    }
  }

  function handleExportCsv() {
    let csv = 'ID,Nama Bahan,Kategori,Stok Saat Ini,Batas Minimum,Satuan,Status\n';
    inventory.forEach(i => {
      csv += `"${i.id}","${i.name}","${i.category}",${i.stock},${i.minStock},"${i.unit}","${i.status}"\n`;
    });
    downloadCsv(csv, 'WarmindoPOS-Stok-Bahan.csv');
    toastStore.success('File CSV Stok Bahan berhasil diunduh!');
  }
</script>

<div class="w-full">
  <!-- Header Bar -->
  <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-5">
    <div>
      <h2 class="text-lg font-extrabold text-slate-900">Stok Bahan Baku & Log Opname</h2>
      <p class="text-xs text-slate-500">
        Pantau pengurangan bahan otomatis per porsi, kelola master bahan baku, dan catat selisih opname fisik.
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
      {#if isOwner}
        <Button
          variant="outline"
          size="sm"
          icon="add"
          onclick={openAddItem}
        >
          + Bahan Baru
        </Button>
      {/if}
      <Button
        variant="green"
        size="sm"
        icon="add_task"
        class="shadow-card font-bold"
        onclick={() => openOpname('B01')}
      >
        Input Opname Fisik
      </Button>
    </div>
  </div>

  <!-- Inventory Table -->
  <div class="bg-white rounded-xl border border-slate-200 shadow-card overflow-hidden mb-5 w-full">
    <DataTable isEmpty={inventory.length === 0} emptyTitle="Belum Ada Bahan Baku">
      {#snippet header()}
        <tr class="border-b border-slate-200 bg-slate-50 text-slate-600 font-bold uppercase text-[10px]">
          <th class="py-3 px-4">Nama Bahan Baku</th>
          <th class="py-3 px-4">Kategori & Resep</th>
          <th class="py-3 px-4">Stok Saat Ini</th>
          <th class="py-3 px-4">Batas Minimum</th>
          <th class="py-3 px-4">Status</th>
          <th class="py-3 px-4 text-right">Aksi</th>
        </tr>
      {/snippet}

      {#snippet body()}
        {#each inventory as item}
          {@const isLow = item.stock <= item.minStock}
          <tr class="hover:bg-slate-50/80 transition-colors">
            <td class="py-3 px-4">
              <div class="font-bold text-slate-900">{item.name}</div>
              <div class="text-[10px] text-slate-400 font-mono">Kode: {item.id}</div>
            </td>
            <td class="py-3 px-4">
              <span class="inline-block px-2 py-0.5 rounded text-[9px] font-semibold bg-slate-100 text-slate-700">
                {item.category}
              </span>
              <div class="text-[10px] text-slate-500 mt-0.5">Takaran: {item.usagePerPortion}</div>
            </td>
            <td class="py-3 px-4 font-mono font-extrabold tabular-nums {isLow ? 'text-brand-red' : 'text-slate-900'}">
              {item.stock} {item.unit}
            </td>
            <td class="py-3 px-4 text-slate-500 font-mono tabular-nums">
              {item.minStock} {item.unit}
            </td>
            <td class="py-3 px-4">
              {#if isLow}
                <span class="inline-flex items-center gap-0.5 px-2 py-0.5 rounded text-[9px] font-bold bg-red-100 text-brand-red border border-red-200">
                  Menipis
                </span>
              {:else}
                <span class="inline-flex items-center gap-0.5 px-2 py-0.5 rounded text-[9px] font-bold bg-emerald-100 text-emerald-800">
                  Aman
                </span>
              {/if}
            </td>
            <td class="py-3 px-4 text-right">
              <div class="flex items-center justify-end gap-1">
                <button
                  type="button"
                  onclick={() => openOpname(item.id)}
                  class="px-2 py-1 rounded-lg bg-slate-100 hover:bg-brand-green hover:text-white text-slate-700 font-bold text-[11px] transition-all cursor-pointer"
                  title="Catat Opname Fisik"
                >
                  Opname
                </button>
                {#if isOwner}
                  <button
                    type="button"
                    onclick={() => openEditItem(item)}
                    aria-label="Edit Bahan"
                    class="p-1 rounded text-slate-400 hover:text-brand-blue hover:bg-blue-50 cursor-pointer"
                    title="Edit Data Bahan"
                  >
                    <Icon name="edit" class="text-[16px]" />
                  </button>
                  <button
                    type="button"
                    onclick={() => deleteItem(item)}
                    aria-label="Hapus Bahan"
                    class="p-1 rounded text-slate-400 hover:text-brand-red hover:bg-red-50 cursor-pointer"
                    title="Hapus Bahan"
                  >
                    <Icon name="delete" class="text-[16px]" />
                  </button>
                {/if}
              </div>
            </td>
          </tr>
        {/each}
      {/snippet}
    </DataTable>
  </div>

  <!-- Opname Variance Logs Table -->
  <div class="bg-white rounded-xl border border-slate-200 shadow-card p-4 w-full">
    <div class="flex items-center justify-between mb-3">
      <div class="flex items-center gap-2">
        <Icon name="history_edu" class="text-brand-blue text-lg" />
        <h3 class="font-bold text-slate-900 text-xs sm:text-sm">
          Riwayat Penyesuaian & Opname Fisik (Stocktake Logs)
        </h3>
      </div>
    </div>

    <div class="overflow-x-auto w-full">
      <table class="w-full text-left text-xs">
        <thead>
          <tr class="border-b border-slate-100 text-slate-500 text-[10px] font-bold uppercase">
            <th class="py-2.5 px-3">Tanggal & Jam</th>
            <th class="py-2.5 px-3">Nama Bahan</th>
            <th class="py-2.5 px-3">Stok Sistem</th>
            <th class="py-2.5 px-3">Hitungan Fisik</th>
            <th class="py-2.5 px-3">Selisih</th>
            <th class="py-2.5 px-3">Alasan / Catatan</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-slate-100 text-slate-700">
          {#if logs.length === 0}
            <tr>
              <td colspan="6" class="py-8 text-center text-slate-400 font-medium">Belum ada riwayat opname.</td>
            </tr>
          {:else}
            {#each logs as log}
              <tr class="hover:bg-slate-50/50">
                <td class="py-2.5 px-3 font-mono text-xs text-slate-500">{log.date}</td>
                <td class="py-2.5 px-3 font-bold text-slate-800">{log.name}</td>
                <td class="py-2.5 px-3 font-mono tabular-nums">{log.sysStock}</td>
                <td class="py-2.5 px-3 font-mono font-bold tabular-nums">{log.phyStock}</td>
                <td class="py-2.5 px-3 font-mono font-bold tabular-nums {log.diff.startsWith('-') ? 'text-brand-red' : 'text-brand-green'}">
                  {log.diff}
                </td>
                <td class="py-2.5 px-3 text-slate-500">{log.reason}</td>
              </tr>
            {/each}
          {/if}
        </tbody>
      </table>
    </div>
  </div>
</div>

<!-- Opname Modal -->
<OpnameModal
  bind:open={opnameModalOpen}
  {selectedItemId}
  onclose={() => opnameModalOpen = false}
/>

<!-- Inventory Item Master Modal -->
<InventoryItemModal
  bind:open={itemModalOpen}
  {editingItem}
  onclose={() => itemModalOpen = false}
/>
