<script lang="ts">
  import Modal from '$lib/components/molecules/modal.svelte';
  import Button from '$lib/components/atoms/button.svelte';
  import FormField from '$lib/components/molecules/form-field.svelte';
  import Input from '$lib/components/atoms/input.svelte';
  import Icon from '$lib/components/atoms/icon.svelte';
  import DropdownSelect from '$lib/components/molecules/dropdown-select.svelte';
  import type { DropdownOption } from '$lib/components/molecules/types';
  import { posDb } from '$lib/features/pos-db.svelte';
  import { toastStore } from '$lib/shared/stores';
  import type { MenuItem, MenuIngredientDeduction } from '$lib/features/pos-db.types';

  interface Props {
    open: boolean;
    editingMenu?: MenuItem | null;
    onclose: () => void;
  }

  let { open = $bindable(false), editingMenu = null, onclose }: Props = $props();

  let name = $state('');
  let icon = $state('ramen_dining');
  let category = $state<'mie' | 'nasi' | 'minuman'>('mie');
  let price = $state<number>(12000);
  let desc = $state('');
  let status = $state<'available' | 'sold_out'>('available');
  let recipeRows = $state<MenuIngredientDeduction[]>([]);

  const inventory = $derived(posDb.inventory);

  const iconOptions: DropdownOption[] = [
    { value: 'ramen_dining', label: 'Mie / Kuah', icon: 'ramen_dining' },
    { value: 'lunch_dining', label: 'Nasi & Lauk', icon: 'lunch_dining' },
    { value: 'local_cafe', label: 'Minuman Hangat', icon: 'local_cafe' },
    { value: 'local_bar', label: 'Minuman Dingin', icon: 'local_bar' },
    { value: 'skillet', label: 'Wajan / Nyemek', icon: 'skillet' }
  ];

  const categoryOptions: DropdownOption[] = [
    { value: 'mie', label: 'Indomie', icon: 'ramen_dining' },
    { value: 'nasi', label: 'Nasi & Lauk', icon: 'lunch_dining' },
    { value: 'minuman', label: 'Minuman', icon: 'local_cafe' }
  ];

  const statusOptions: DropdownOption[] = [
    { value: 'available', label: 'Tersedia (Bisa Dipesan)', icon: 'check_circle', badge: 'Aktif' },
    { value: 'sold_out', label: 'Habis (Nonaktif di Kasir)', icon: 'cancel', badge: 'Habis' }
  ];

  const inventoryOptions = $derived<DropdownOption[]>(
    inventory.map(item => ({
      value: item.id,
      label: item.name,
      badge: item.unit,
      subtitle: `Sisa: ${item.stock} ${item.unit}`
    }))
  );

  $effect(() => {
    if (open) {
      if (editingMenu) {
        name = editingMenu.name;
        icon = editingMenu.icon || 'ramen_dining';
        category = editingMenu.category;
        price = editingMenu.price;
        desc = editingMenu.desc;
        status = editingMenu.status;
        recipeRows = editingMenu.stockBahan ? JSON.parse(JSON.stringify(editingMenu.stockBahan)) : [];
      } else {
        name = '';
        icon = 'ramen_dining';
        category = 'mie';
        price = 12000;
        desc = '';
        status = 'available';
        recipeRows = [{ id: 'B01', qty: 1 }];
      }
    }
  });

  function addIngredientRow() {
    const defaultId = inventory[0]?.id || 'B01';
    recipeRows.push({ id: defaultId, qty: 1 });
  }

  function removeIngredientRow(indexToRemove: number) {
    recipeRows = recipeRows.filter((_, index) => index !== indexToRemove);
  }

  async function handleSubmit(event: SubmitEvent) {
    event.preventDefault();
    if (!name.trim()) return;

    const catMap: Record<string, string> = { 'mie': 'noodle', 'nasi': 'noodle', 'minuman': 'beverage' };

    if (editingMenu) {
      await posDb.updateMenuItem(editingMenu.id, {
        name: name.trim(),
        category: catMap[category] ?? 'noodle',
        basePrice: price,
        description: desc.trim(),
        isAvailable: status === 'available'
      });
      toastStore.success(`Menu ${name} diperbarui!`);
    } else {
      await posDb.addMenuItem({
        name: name.trim(),
        category: catMap[category] ?? 'noodle',
        basePrice: price,
        description: desc.trim(),
        isAvailable: status === 'available',
        recipeItems: recipeRows.map(r => ({ ingredientId: r.id, quantityRequired: r.qty }))
      });
      toastStore.success(`Menu ${name} ditambahkan!`);
    }

    onclose();
  }
</script>

<Modal
  {open}
  title={editingMenu ? 'Edit Data Menu' : 'Tambah Menu Baru'}
  {onclose}
  maxWidth="max-w-md"
>
  <form onsubmit={handleSubmit} class="space-y-3">
    <div class="grid grid-cols-3 gap-2.5">
      <div class="col-span-2">
        <FormField label="Nama Menu:">
          <Input
            type="text"
            required
            placeholder="Cth: Indomie Soto Banjar"
            bind:value={name}
          />
        </FormField>
      </div>
      <div>
        <FormField label="Ikon Vektor:">
          <DropdownSelect
            id="menu-icon-select"
            options={iconOptions}
            bind:value={icon}
            placeholder="Pilih ikon..."
          />
        </FormField>
      </div>
    </div>

    <div class="grid grid-cols-2 gap-2.5">
      <FormField label="Kategori:">
        <DropdownSelect
          id="menu-category-select"
          options={categoryOptions}
          bind:value={category}
          placeholder="Pilih kategori..."
        />
      </FormField>

      <FormField label="Harga Jual (Rp):">
        <Input
          type="number"
          required
          placeholder="12000"
          bind:value={price}
          class="font-mono font-bold"
        />
      </FormField>
    </div>

    <FormField label="Deskripsi Singkat:">
      <Input
        type="text"
        placeholder="Cth: Kuah khas rempah Kalimantan segar"
        bind:value={desc}
      />
    </FormField>

    <!-- Multi-Ingredient Recipe Deduction List -->
    <div class="bg-slate-50 p-3 rounded-xl border border-slate-200 space-y-2">
      <div class="flex items-center justify-between">
        <span class="block text-[11px] font-bold text-slate-800">
          Resep Multi-Bahan Baku Terpotong:
        </span>
        <button
          type="button"
          onclick={addIngredientRow}
          class="px-2 py-0.5 rounded bg-brand-red text-white text-[10px] font-bold flex items-center gap-0.5 cursor-pointer shadow-subtle"
        >
          <Icon name="add" class="text-[12px]" /> Tambah Bahan
        </button>
      </div>

      <div class="space-y-1.5">
        {#if recipeRows.length === 0}
          <p class="text-[10px] text-slate-400 italic">Belum ada bahan baku terhubung.</p>
        {:else}
          {#each recipeRows as row, index}
            <div class="flex items-center gap-2 bg-white p-1.5 rounded-lg border border-slate-200">
              <div class="flex-1">
                <DropdownSelect
                  options={inventoryOptions}
                  bind:value={row.id}
                  placeholder="Pilih bahan..."
                  searchPlaceholder="Cari bahan baku..."
                />
              </div>
              <div class="flex items-center gap-1 shrink-0">
                <input
                  type="number"
                  min={1}
                  bind:value={row.qty}
                  class="w-14 px-1.5 py-1 bg-slate-50 border border-slate-200 rounded-lg text-xs text-center font-bold font-mono"
                />
                <span class="text-[10px] text-slate-400 font-medium">qty</span>
              </div>
              <button
                type="button"
                onclick={() => removeIngredientRow(index)}
                aria-label="Hapus Baris Bahan"
                class="p-1 text-slate-400 hover:text-brand-red cursor-pointer shrink-0"
              >
                <Icon name="delete" class="text-[14px]" />
              </button>
            </div>
          {/each}
        {/if}
      </div>
    </div>

    <FormField label="Status Ketersediaan:">
      <DropdownSelect
        id="menu-status-select"
        options={statusOptions}
        bind:value={status}
        placeholder="Pilih status..."
      />
    </FormField>

    <div class="border-t border-slate-100 pt-3 flex items-center gap-2">
      <Button variant="outline" size="sm" class="w-1/3" onclick={onclose}>
        Batal
      </Button>
      <Button type="submit" variant="red" size="sm" icon="save" class="w-2/3 shadow-card font-bold">
        Simpan Menu
      </Button>
    </div>
  </form>
</Modal>
