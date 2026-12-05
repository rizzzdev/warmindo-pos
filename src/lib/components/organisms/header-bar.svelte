<script lang="ts">
  import Icon from '$lib/components/atoms/icon.svelte';
  import { posDb } from '$lib/features/pos-db.svelte';

  interface Props {
    subtitle?: string;
    onToggleMobileMenu?: () => void;
  }

  let {
    subtitle = 'Terminal Penjualan & Pemotongan Resep',
    onToggleMobileMenu
  }: Props = $props();

  const storeName = $derived(posDb.storeProfile?.name || 'Warmindo JOSS');
</script>

<header class="bg-white border-b border-slate-200 sticky top-0 z-20 h-20 sm:h-24 min-h-[80px] sm:min-h-[96px] flex items-center justify-between px-4 sm:px-6 lg:px-8">
  <div class="flex items-center gap-3">
    <div class="md:hidden flex items-center gap-2">
      <div class="w-9 h-9 rounded-xl bg-brand-red text-white flex items-center justify-center shadow-subtle">
        <Icon name="ramen_dining" fill class="text-lg" />
      </div>
    </div>
    <div>
      <h1 class="text-lg sm:text-xl lg:text-2xl font-extrabold text-slate-900 tracking-tight">
        {storeName}
      </h1>
      <p class="text-xs text-slate-400 mt-1 font-medium">
        {subtitle}
      </p>
    </div>
  </div>

  <div class="flex items-center gap-2">
    <button
      type="button"
      onclick={onToggleMobileMenu}
      aria-label="Buka Menu Navigasi"
      class="md:hidden w-10 h-10 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center transition-colors shadow-subtle cursor-pointer"
    >
      <Icon name="menu" class="text-2xl" />
    </button>
  </div>
</header>
