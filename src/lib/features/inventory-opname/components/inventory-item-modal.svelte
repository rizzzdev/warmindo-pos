<script lang="ts">
  import Modal from '$lib/components/molecules/modal.svelte';
  import Button from '$lib/components/atoms/button.svelte';
  import FormField from '$lib/components/molecules/form-field.svelte';
  import Input from '$lib/components/atoms/input.svelte';
  import DropdownSelect, { type DropdownOption } from '$lib/components/molecules/dropdown-select.svelte';
  import { posDb } from '$lib/features/pos-db.svelte';
  import { toastStore } from '$lib/shared/stores';
  import type { InventoryItem } from '$lib/features/pos-db.types';

  interface Props {
    open: boolean;
    editingItem?: InventoryItem | null;
    onclose: () => void;
  }

  let { open = $bindable(false), editingItem = null, onclose }: Props = $props();

  let name = $state('');
  let category = $state('Mie Instan');
  let stock = $state<number>(100);
  let minStock = $state<number>(20);
  let unit = $state('bungkus');
  let usagePerPortion = $state('1 bungkus');

  const categoryOptions: DropdownOption[] = [
    { value: 'Mie Instan', label: 'Mie Instan', icon: 'ramen_dining' },
    { value: 'Protein & Lauk', label: 'Protein & Lauk', icon: 'egg' },
    { value: 'Bumbu & Sayur', label: 'Bumbu & Sayur', icon: 'psychiatry' },
    { value: 'Minuman & Bubuk', label: 'Minuman & Bubuk', icon: 'local_cafe' },
    { value: 'Topping & Lainnya', label: 'Topping & Lainnya', icon: 'lunch_dining' }
  ];

  const unitOptions: DropdownOption[] = [
    { value: 'bungkus', label: 'bungkus (Bks)' },
    { value: 'butir', label: 'butir (Btr)' },
    { value: 'gram', label: 'gram (Gr)' },
    { value: 'ml', label: 'mililiter (Ml)' },
    { value: 'sachet', label: 'sachet (Sct)' },
    { value: 'porsi', label: 'porsi (Prs)' }
  ];

  $effect(() => {
    if (open) {
      if (editingItem) {
        name = editingItem.name;
        category = editingItem.category;
        stock = editingItem.stock;
        minStock = editingItem.minStock;
        unit = editingItem.unit;
        usagePerPortion = editingItem.usagePerPortion;
      } else {
        name = '';
        category = 'Mie Instan';
        stock = 100;
        minStock = 20;
        unit = 'bungkus';
        usagePerPortion = '1 bungkus';
      }
    }
  });

  async function handleSubmit(event: SubmitEvent) {
    event.preventDefault();
    if (!name.trim()) return;

    if (editingItem) {
      await posDb.updateIngredient(editingItem.id, {
        name: name.trim(),
        category,
        currentStock: stock,
        minimumStockThreshold: minStock,
        unit
      });
      toastStore.success(`Data bahan ${name} berhasil diperbarui!`);
    } else {
      await posDb.addIngredient({
        name: name.trim(),
        unit,
        currentStock: stock,
        minimumStockThreshold: minStock,
        category
      });
      toastStore.success(`Bahan baku ${name} berhasil ditambahkan!`);
    }

    onclose();
  }
</script>

<Modal
  {open}
  title={editingItem ? 'Edit Data Bahan Baku' : 'Tambah Bahan Baku Baru'}
  {onclose}
  maxWidth="max-w-sm"
>
  <form onsubmit={handleSubmit} class="space-y-3">
    <FormField label="Nama Bahan Baku:">
      <Input
        type="text"
        required
        placeholder="Cth: Indomie Goreng Spesial"
        bind:value={name}
      />
    </FormField>

    <div class="grid grid-cols-2 gap-2.5">
      <FormField label="Kategori:">
        <DropdownSelect
          id="item-category-select"
          options={categoryOptions}
          bind:value={category}
          placeholder="Pilih Kategori..."
        />
      </FormField>

      <FormField label="Satuan:">
        <DropdownSelect
          id="item-unit-select"
          options={unitOptions}
          bind:value={unit}
          placeholder="Pilih Satuan..."
        />
      </FormField>
    </div>

    <div class="grid grid-cols-2 gap-2.5">
      <FormField label="Stok Saat Ini:">
        <Input
          type="number"
          required
          min={0}
          bind:value={stock}
          class="font-mono font-bold"
        />
      </FormField>

      <FormField label="Batas Minimum:">
        <Input
          type="number"
          required
          min={0}
          bind:value={minStock}
          class="font-mono font-bold"
        />
      </FormField>
    </div>

    <FormField label="Standar Takaran per Porsi:">
      <Input
        type="text"
        required
        placeholder="Cth: 1 bungkus / 50 gram"
        bind:value={usagePerPortion}
      />
    </FormField>

    <div class="border-t border-slate-100 pt-3 flex items-center gap-2">
      <Button variant="outline" size="sm" class="w-1/3" onclick={onclose}>
        Batal
      </Button>
      <Button type="submit" variant="green" size="sm" class="w-2/3 shadow-card font-bold">
        {editingItem ? 'Simpan Perubahan' : 'Tambah Bahan'}
      </Button>
    </div>
  </form>
</Modal>
