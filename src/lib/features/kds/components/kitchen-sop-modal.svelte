<script lang="ts">
  import Modal from '$lib/components/molecules/modal.svelte';
  import Button from '$lib/components/atoms/button.svelte';
  import Icon from '$lib/components/atoms/icon.svelte';
  import { kdsStore } from '../stores/kds.store.svelte';
  import { posDb } from '$lib/features/pos-db.svelte';

  const isOpen = $derived(kdsStore.sopModalOpen);
  const menus = $derived(posDb.menus);
  const inventory = $derived(posDb.inventory);

  function getIngredientName(id: string): string {
    const found = inventory.find(i => i.id === id);
    return found ? found.name : id;
  }
</script>

<Modal
  open={isOpen}
  title="SOP Standar Takaran Dapur"
  icon="menu_book"
  onclose={() => kdsStore.closeSopModal()}
  maxWidth="max-w-md"
>
  <div class="space-y-2.5 max-h-[60vh] overflow-y-auto no-scrollbar">
    {#each menus as m}
      <div class="p-2.5 bg-slate-50 border border-slate-200 rounded-xl">
        <div class="flex items-center justify-between">
          <h4 class="font-bold text-xs text-slate-900 flex items-center gap-1">
            <Icon name={m.icon || 'ramen_dining'} class="text-[16px] text-brand-red" />
            {m.name}
          </h4>
          <span class="text-[9px] uppercase font-bold text-slate-400">{m.category}</span>
        </div>
        <p class="text-[10px] text-slate-500 mt-0.5 mb-1.5">{m.desc}</p>
        
        <div>
          {#if m.stockBahan && m.stockBahan.length > 0}
            {#each m.stockBahan as b}
              <span class="inline-block px-1.5 py-0.5 bg-white border border-slate-200 rounded text-slate-800 font-bold text-[10px] mr-1 mb-0.5">
                {b.qty}x {getIngredientName(b.id)}
              </span>
            {/each}
          {:else}
            <span class="text-slate-400 italic text-[10px]">Tanpa takaran bahan baku</span>
          {/if}
        </div>
      </div>
    {/each}
  </div>

  {#snippet footer()}
    <Button variant="slate" size="sm" class="w-full font-bold" onclick={() => kdsStore.closeSopModal()}>
      Tutup Panduan
    </Button>
  {/snippet}
</Modal>
