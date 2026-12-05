<script lang="ts">
  import Modal from '$lib/components/molecules/modal.svelte';
  import Button from '$lib/components/atoms/button.svelte';
  import FormField from '$lib/components/molecules/form-field.svelte';
  import Input from '$lib/components/atoms/input.svelte';
  import DropdownSelect, { type DropdownOption } from '$lib/components/molecules/dropdown-select.svelte';
  import { posDb } from '$lib/features/pos-db.svelte';
  import { toastStore } from '$lib/shared/stores';
  import { formatDateTime } from '$lib/shared/utils';

  interface Props {
    open: boolean;
    selectedItemId?: string;
    onclose: () => void;
  }

  let { open = $bindable(false), selectedItemId = '', onclose }: Props = $props();

  let itemId = $state('');
  let physicalStock = $state<number>(0);
  let reason = $state('Rutin_Harian');

  const inventory = $derived(posDb.inventory);
  const currentItem = $derived(inventory.find(i => i.id === itemId) || inventory[0]);

  const inventoryOptions = $derived<DropdownOption[]>(
    inventory.map(item => ({
      value: item.id,
      label: item.name,
      badge: `${item.stock} ${item.unit}`,
      subtitle: `Min: ${item.minStock} ${item.unit} • ${item.category}`
    }))
  );

  const reasonOptions: DropdownOption[] = [
    { value: 'Rutin_Harian', label: 'Opname Rutin Tutup Shift / Harian', icon: 'schedule' },
    { value: 'Bahan_Rusak', label: 'Bahan Rusak / Basi / Kadaluarsa', icon: 'delete_forever' },
    { value: 'Tumpah_Terbuang', label: 'Tumpah / Tercecer Saat Masak', icon: 'warning' },
    { value: 'Selisih_Tak_Tercatat', label: 'Selisih Tak Terdata / Koreksi Takaran', icon: 'help_outline' }
  ];

  $effect(() => {
    if (open) {
      itemId = selectedItemId || inventory[0]?.id || 'B01';
      const item = inventory.find(i => i.id === itemId) || inventory[0];
      if (item) {
        physicalStock = item.stock;
      }
      reason = 'Rutin_Harian';
    }
  });

  function onItemChange() {
    const item = inventory.find(i => i.id === itemId);
    if (item) {
      physicalStock = item.stock;
    }
  }

  const diff = $derived(physicalStock - (currentItem?.stock || 0));

  const reasonLabels: Record<string, string> = {
    'Rutin_Harian': 'Opname Rutin Tutup Shift / Harian',
    'Bahan_Rusak': 'Bahan Rusak / Basi / Kadaluarsa',
    'Tumpah_Terbuang': 'Tumpah / Tercecer Saat Masak',
    'Selisih_Tak_Tercatat': 'Selisih Tak Terdata / Koreksi Takaran'
  };

  async function handleSave() {
    if (!currentItem) return;

    const oldStock = currentItem.stock;
    const delta = physicalStock - oldStock;

    await posDb.adjustIngredientStock(itemId, delta);

    const diffFormatted = `${diff >= 0 ? '+' : ''}${diff} ${currentItem.unit}`;
    posDb.opnameLogs.unshift({
      date: formatDateTime(new Date()),
      name: currentItem.name,
      sysStock: `${oldStock} ${currentItem.unit}`,
      phyStock: `${physicalStock} ${currentItem.unit}`,
      diff: diffFormatted,
      reason: reasonLabels[reason] || reason
    });

    toastStore.success(`Stok ${currentItem.name} disesuaikan!`);
    onclose();
  }
</script>

<Modal {open} title="Form Opname Fisik Bahan" icon="scale" {onclose} maxWidth="max-w-sm">
  <div class="space-y-3">
    <FormField label="Pilih Bahan Baku:">
      <DropdownSelect
        id="opname-item-select"
        options={inventoryOptions}
        bind:value={itemId}
        onchange={onItemChange}
        placeholder="Pilih bahan baku..."
        searchPlaceholder="Cari bahan baku..."
      />
    </FormField>

    <div class="grid grid-cols-2 gap-2.5">
      <div class="bg-slate-50 p-2.5 rounded-xl border border-slate-200">
        <span class="text-[10px] text-slate-500">Stok Sistem:</span>
        <p class="text-sm font-mono font-bold text-slate-900 mt-0.5">
          {currentItem?.stock || 0} {currentItem?.unit || 'gram'}
        </p>
      </div>
      <div>
        <FormField label="Hitungan Fisik Riil:">
          <Input
            type="number"
            bind:value={physicalStock}
            placeholder="0"
            class="font-mono font-bold"
          />
        </FormField>
      </div>
    </div>

    <!-- Selisih Stok Display -->
    <div class="bg-slate-100 p-2.5 rounded-xl border border-slate-200 flex items-center justify-between text-xs">
      <span class="font-bold text-slate-700">Selisih Stok:</span>
      {#if diff === 0}
        <span class="font-mono font-extrabold text-emerald-700 tabular-nums">
          0 {currentItem?.unit} (Sesuai)
        </span>
      {:else if diff < 0}
        <span class="font-mono font-extrabold text-brand-red tabular-nums">
          {diff} {currentItem?.unit} (Kurang / Bocor)
        </span>
      {:else}
        <span class="font-mono font-extrabold text-brand-blue tabular-nums">
          +{diff} {currentItem?.unit} (Surplus / Lebih)
        </span>
      {/if}
    </div>

    <FormField label="Alasan Penyesuaian:">
      <DropdownSelect
        id="opname-reason-select"
        options={reasonOptions}
        bind:value={reason}
        placeholder="Pilih alasan penyesuaian..."
      />
    </FormField>
  </div>

  {#snippet footer()}
    <div class="flex items-center gap-2">
      <Button variant="outline" size="sm" class="w-1/3" onclick={onclose}>
        Batal
      </Button>
      <Button variant="green" size="sm" icon="save" class="w-2/3 shadow-card font-bold" onclick={handleSave}>
        Simpan Penyesuaian
      </Button>
    </div>
  {/snippet}
</Modal>
