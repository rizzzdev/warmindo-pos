<script lang="ts">
  import Icon from '$lib/components/atoms/icon.svelte';
  import Button from '$lib/components/atoms/button.svelte';
  import SearchBar from '$lib/components/molecules/search-bar.svelte';
  import DataTable from '$lib/components/organisms/data-table.svelte';
  import MenuModal from './menu-modal.svelte';
  import { posDb } from '$lib/features/pos-db.svelte';
  import { toastStore } from '$lib/shared/stores';
  import { formatRupiah } from '$lib/shared/utils';
  import type { MenuItem } from '$lib/features/pos-db.types';

  let searchQuery = $state('');
  let modalOpen = $state(false);
  let editingMenu = $state<MenuItem | null>(null);

  const menus = $derived(posDb.menus);
  const inventory = $derived(posDb.inventory);

  const filteredMenus = $derived(
    menus.filter(m => {
      const q = searchQuery.toLowerCase().trim();
      return m.name.toLowerCase().includes(q) || m.category.toLowerCase().includes(q);
    })
  );

  function openAddMenu() {
    editingMenu = null;
    modalOpen = true;
  }

  function openEditMenu(item: MenuItem) {
    editingMenu = item;
    modalOpen = true;
  }

  async function toggleStatus(item: MenuItem) {
    const newStatus = item.status === 'available' ? 'sold_out' : 'available';
    await posDb.updateMenuItem(item.id, { isAvailable: newStatus === 'available' });
    toastStore.success(`Status ${item.name} diubah`);
  }

  async function deleteMenu(id: string) {
    const item = menus.find(m => m.id === id);
    if (!item) return;

    if (confirm(`Yakin ingin menghapus menu "${item.name}"?`)) {
      await posDb.deleteMenuItem(id);
      toastStore.success(`Menu "${item.name}" dihapus`);
    }
  }

  function getIngredientName(id: string): string {
    const ing = inventory.find(i => i.id === id);
    return ing ? ing.name : id;
  }
</script>

<div class="w-full">
  <!-- Header Bar -->
  <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-5">
    <div>
      <h2 class="text-lg font-extrabold text-slate-900">Katalog Menu & Resep Multi-Bahan</h2>
      <p class="text-xs text-slate-500">
        Atur harga jual, takaran pengurangan bahan baku gramasi, dan ketersediaan.
      </p>
    </div>
    <Button
      variant="red"
      size="sm"
      icon="add_circle"
      class="shadow-card font-bold"
      onclick={openAddMenu}
    >
      Tambah Menu Baru
    </Button>
  </div>

  <!-- Menus Table -->
  <div class="bg-white rounded-xl border border-slate-200 shadow-card overflow-hidden w-full">
    <div class="p-3.5 border-b border-slate-100 flex flex-col sm:flex-row gap-2.5 items-center justify-between bg-slate-50/50">
      <div class="w-full sm:w-72">
        <SearchBar
          id="crud-menu-search"
          placeholder="Cari nama menu..."
          bind:value={searchQuery}
        />
      </div>
      <span class="font-bold text-slate-700 text-xs">
        Total: {filteredMenus.length} Menu
      </span>
    </div>

    <DataTable
      isEmpty={filteredMenus.length === 0}
      emptyIcon="restaurant_menu"
      emptyTitle="Menu Tidak Ditemukan"
      emptySubtitle="Belum ada menu yang terdaftar atau sesuai kata kunci pencarian."
      emptyActionText="Tambah Menu Baru"
      onEmptyAction={openAddMenu}
    >
      {#snippet header()}
        <tr class="border-b border-slate-200 bg-slate-50 text-slate-600 font-bold uppercase text-[10px]">
          <th class="py-3 px-4">Menu</th>
          <th class="py-3 px-4">Kategori</th>
          <th class="py-3 px-4">Harga Jual</th>
          <th class="py-3 px-4">Resep Multi-Bahan Terpotong</th>
          <th class="py-3 px-4">Status</th>
          <th class="py-3 px-4 text-right">Aksi</th>
        </tr>
      {/snippet}

      {#snippet body()}
        {#each filteredMenus as item}
          <tr class="hover:bg-slate-50 transition-colors">
            <td class="py-3 px-4">
              <div class="flex items-center gap-2.5">
                <div class="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-700 shrink-0">
                  <Icon name={item.icon || 'ramen_dining'} class="text-[18px]" />
                </div>
                <div>
                  <span class="font-bold text-slate-900">{item.name}</span>
                  <p class="text-[10px] text-slate-400 line-clamp-1">{item.desc}</p>
                </div>
              </div>
            </td>
            <td class="py-3 px-4 uppercase font-bold text-[10px] text-slate-500">{item.category}</td>
            <td class="py-3 px-4 font-mono font-extrabold text-slate-900 tabular-nums">
              {formatRupiah(item.price)}
            </td>
            <td class="py-3 px-4">
              {#if item.stockBahan && item.stockBahan.length > 0}
                {#each item.stockBahan as b}
                  <span class="inline-block px-1.5 py-0.5 rounded bg-slate-100 border border-slate-200 text-slate-700 text-[10px] font-semibold mr-1 mb-0.5">
                    {b.qty}x {getIngredientName(b.id)}
                  </span>
                {/each}
              {:else}
                <span class="text-slate-400 italic text-[10px]">Tanpa takaran</span>
              {/if}
            </td>
            <td class="py-3 px-4">
              <button
                type="button"
                onclick={() => toggleStatus(item)}
                class="px-2 py-0.5 rounded text-[10px] font-bold cursor-pointer transition-colors {item.status === 'available' ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200' : 'bg-red-100 text-brand-red hover:bg-red-200'}"
              >
                {item.status === 'available' ? 'Tersedia' : 'Habis'}
              </button>
            </td>
            <td class="py-3 px-4 text-right">
              <div class="flex items-center justify-end gap-1">
                <button
                  type="button"
                  onclick={() => openEditMenu(item)}
                  aria-label="Edit Menu"
                  class="p-1 rounded-lg hover:bg-slate-100 text-slate-600 hover:text-brand-blue transition-colors cursor-pointer"
                >
                  <Icon name="edit" class="text-[16px]" />
                </button>
                <button
                  type="button"
                  onclick={() => deleteMenu(item.id)}
                  aria-label="Hapus Menu"
                  class="p-1 rounded-lg hover:bg-red-50 text-slate-400 hover:text-brand-red transition-colors cursor-pointer"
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

<!-- Menu Modal -->
<MenuModal
  bind:open={modalOpen}
  {editingMenu}
  onclose={() => modalOpen = false}
/>
