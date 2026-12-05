<script lang="ts">
  import Modal from '$lib/components/molecules/modal.svelte';
  import Button from '$lib/components/atoms/button.svelte';
  import Icon from '$lib/components/atoms/icon.svelte';
  import { posStore } from '../stores/pos.store.svelte';
  import { formatRupiah } from '$lib/shared/utils';

  let selectedSpice = $state('Lv 0 (Original - 0g)');
  let toppingTelur = $state(false);
  let toppingKeju = $state(false);
  let toppingKornet = $state(false);
  let note = $state('');

  $effect(() => {
    if (posStore.toppingModalOpen) {
      selectedSpice = 'Lv 0 (Original - 0g)';
      toppingTelur = false;
      toppingKeju = false;
      toppingKornet = false;
      note = '';
    }
  });

  function handleConfirm() {
    const toppings: { name: string; price: number; stockName: string; qty: number }[] = [];
    if (toppingTelur) {
      toppings.push({ name: 'Telur Ayam (+1 butir)', price: 4000, stockName: 'Telur Ayam', qty: 1 });
    }
    if (toppingKeju) {
      toppings.push({ name: 'Keju Cheddar (+25g)', price: 4000, stockName: 'Keju Cheddar', qty: 25 });
    }
    if (toppingKornet) {
      toppings.push({ name: 'Kornet Sapi (+30g)', price: 5000, stockName: 'Kornet Sapi', qty: 30 });
    }

    posStore.confirmCustomizedItem(selectedSpice, toppings, note);
  }
</script>

<Modal
  open={posStore.toppingModalOpen}
  title={posStore.activeCustomizingItem?.name || 'Kustomisasi Menu'}
  subtitle={posStore.activeCustomizingItem?.category?.toUpperCase()}
  onclose={() => posStore.closeToppingModal()}
  maxWidth="max-w-sm"
>
  <div class="space-y-3">
    <div class="flex items-center justify-between pb-2 border-b border-slate-100">
      <span class="text-xs text-slate-500">Harga Pokok:</span>
      <span class="text-xs text-brand-red font-mono font-bold">
        {formatRupiah(posStore.activeCustomizingItem?.price || 0)}
      </span>
    </div>

    <!-- Level Pedas Cabai -->
    <div>
      <div class="text-[11px] font-bold text-slate-800 flex items-center justify-between mb-1.5">
        <span class="flex items-center gap-1">
          <Icon name="local_fire_department" class="text-brand-red text-sm" />
          Level Pedas Cabai:
        </span>
      </div>
      <div class="grid grid-cols-4 gap-1.5">
        {#each [
          { val: 'Lv 0 (Original - 0g)', label: 'Lv 0', gram: '0g' },
          { val: 'Lv 1 (Sedang - 10g)', label: 'Lv 1', gram: '10g' },
          { val: 'Lv 2 (Pedas - 20g)', label: 'Lv 2', gram: '20g' },
          { val: 'Lv 3 (Gila - 30g)', label: 'Lv 3', gram: '30g' }
        ] as spice}
          <label
            class="cursor-pointer border rounded-lg p-1.5 text-center transition-all select-none {selectedSpice === spice.val ? 'border-brand-red bg-red-50/50 text-brand-red font-bold' : 'border-slate-200 text-slate-700'}"
          >
            <input
              type="radio"
              name="spice-level"
              value={spice.val}
              bind:group={selectedSpice}
              class="hidden"
            />
            <span class="text-xs font-bold block">{spice.label}</span>
            <span class="text-[9px] text-slate-400">{spice.gram}</span>
          </label>
        {/each}
      </div>
    </div>

    <!-- Tambah Topping -->
    <div>
      <div class="text-[11px] font-bold text-slate-800 block mb-1.5">
        Tambah Topping:
      </div>
      <div class="space-y-1.5">
        <label
          class="flex items-center justify-between p-2 rounded-lg border hover:bg-slate-50 cursor-pointer transition-all {toppingTelur ? 'border-brand-green bg-emerald-50/40' : 'border-slate-200'}"
        >
          <div class="flex items-center gap-2">
            <input
              type="checkbox"
              bind:checked={toppingTelur}
              class="rounded text-brand-green focus:ring-brand-green"
            />
            <span class="text-xs font-bold text-slate-800">Telur Ayam (Ceplok/Dadar)</span>
          </div>
          <span class="text-xs font-mono font-bold text-slate-700">+Rp 4.000</span>
        </label>

        <label
          class="flex items-center justify-between p-2 rounded-lg border hover:bg-slate-50 cursor-pointer transition-all {toppingKeju ? 'border-brand-green bg-emerald-50/40' : 'border-slate-200'}"
        >
          <div class="flex items-center gap-2">
            <input
              type="checkbox"
              bind:checked={toppingKeju}
              class="rounded text-brand-green focus:ring-brand-green"
            />
            <span class="text-xs font-bold text-slate-800">Keju Cheddar Parut</span>
          </div>
          <span class="text-xs font-mono font-bold text-slate-700">+Rp 4.000</span>
        </label>

        <label
          class="flex items-center justify-between p-2 rounded-lg border hover:bg-slate-50 cursor-pointer transition-all {toppingKornet ? 'border-brand-green bg-emerald-50/40' : 'border-slate-200'}"
        >
          <div class="flex items-center gap-2">
            <input
              type="checkbox"
              bind:checked={toppingKornet}
              class="rounded text-brand-green focus:ring-brand-green"
            />
            <span class="text-xs font-bold text-slate-800">Kornet Sapi Tumis</span>
          </div>
          <span class="text-xs font-mono font-bold text-slate-700">+Rp 5.000</span>
        </label>
      </div>
    </div>

    <!-- Catatan Koki -->
    <div>
      <label for="pos-topping-note" class="text-[11px] font-bold text-slate-800 block mb-1">
        Catatan Koki:
      </label>
      <input
        id="pos-topping-note"
        type="text"
        placeholder="Cth: Mie setengah matang, sawi banyak"
        bind:value={note}
        class="w-full px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-brand-red"
      />
    </div>
  </div>

  {#snippet footer()}
    <div class="flex items-center gap-2">
      <Button variant="outline" size="sm" class="w-1/3" onclick={() => posStore.closeToppingModal()}>
        Batal
      </Button>
      <Button variant="red" size="sm" icon="add_shopping_cart" class="w-2/3 shadow-card" onclick={handleConfirm}>
        Masukkan Pesanan
      </Button>
    </div>
  {/snippet}
</Modal>
