<script lang="ts">
  import Icon from '$lib/components/atoms/icon.svelte';
  import Button from '$lib/components/atoms/button.svelte';
  import SearchBar from '$lib/components/molecules/search-bar.svelte';
  import ToppingModal from './topping-modal.svelte';
  import CheckoutModal from './checkout-modal.svelte';
  import ReceiptModal from './receipt-modal.svelte';
  import { posStore } from '../stores/pos.store.svelte';
  import { posDb } from '$lib/features/pos-db.svelte';
  import { authStore } from '$lib/shared/stores';
  import { formatRupiah } from '$lib/shared/utils';
  import type { AppUserRole } from '$lib/shared/types';
  import DropdownSelect from '$lib/components/molecules/dropdown-select.svelte';
  import type { DropdownOption } from '$lib/components/molecules/types';

  interface Props {
    role?: AppUserRole;
  }

  let { role = 'cashier' }: Props = $props();

  const user = $derived(authStore.currentUser);
  const cart = $derived(posStore.cart);
  const subtotal = $derived(posStore.subtotal);
  const discount = $derived(posStore.discountAmount);
  const total = $derived(posStore.finalTotal);
  const menus = $derived(posStore.filteredMenus);
  const customers = $derived(posDb.customers);
  const lowStock = $derived(posDb.lowStockItems);

  const customerOptions = $derived<DropdownOption[]>([
    { value: 'GUEST', label: 'Pelanggan Umum', icon: 'person' },
    ...customers.map(customer => {
      const tier = posDb.loyaltyTiers.find(tierItem => tierItem.id === customer.tierId);
      return {
        value: customer.id,
        label: customer.name,
        icon: tier?.icon || 'military_tech',
        badge: `${customer.visits} Stempel`,
        subtitle: `${tier ? tier.name : 'Member'} • Diskon ${tier?.discount || 0}%`
      };
    })
  ]);

  function getCartItemCount(itemId: string): number {
    return cart.filter(cartItem => cartItem.itemId === itemId).reduce((sumTotal, cartItem) => sumTotal + cartItem.qty, 0);
  }

  function handleKeydown(event: KeyboardEvent) {
    if (event.key === '/') {
      const searchInput = document.getElementById('pos-search-input');
      if (searchInput && document.activeElement !== searchInput) {
        event.preventDefault();
        searchInput.focus();
      }
    }
  }
</script>

<svelte:window onkeydown={handleKeydown} />

<div class="w-full">
  <!-- Low Stock Warning Alert -->
  {#if lowStock.length > 0}
    <div class="mb-4 bg-amber-50 border border-amber-200 rounded-xl p-3 flex items-center justify-between text-xs text-amber-900">
      <div class="flex items-center gap-2">
        <Icon name="warning" fill class="text-brand-yellow text-lg" />
        <span>
          <strong>Perhatian:</strong> Stok <strong>{lowStock.map(inventoryItem => `${inventoryItem.name} (sisa ${inventoryItem.stock} ${inventoryItem.unit})`).join(', ')}</strong> di dapur menipis!
        </span>
      </div>
      <a
        href={role === 'owner' ? '/owner/inventory' : '/cooker/inventory'}
        class="text-xs text-amber-800 font-bold hover:underline shrink-0 ml-2"
      >
        Cek Stok
      </a>
    </div>
  {/if}

  <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 w-full items-start">
    
    <!-- LEFT: MENU CATALOG -->
    <div class="lg:col-span-7 xl:col-span-8 flex flex-col gap-3.5">
      <div class="bg-white p-3.5 rounded-xl border border-slate-200 shadow-subtle flex flex-col sm:flex-row gap-2.5 items-center justify-between">
        <div class="w-full sm:w-72">
          <SearchBar
            id="pos-search-input"
            placeholder="Cari menu... (Tekan /)"
            bind:value={posStore.searchQuery}
          />
        </div>

        <!-- Clean Icon Category Filters (No Emojis) -->
        <div class="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0 no-scrollbar">
          <button
            type="button"
            onclick={() => posStore.activeCategory = 'all'}
            class="px-2.5 py-1 rounded-lg text-[11px] font-bold whitespace-nowrap transition-all flex items-center gap-1 cursor-pointer {posStore.activeCategory === 'all' ? 'bg-brand-red text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}"
          >
            <Icon name="apps" class="text-[14px]" /> Semua
          </button>
          <button
            type="button"
            onclick={() => posStore.activeCategory = 'mie'}
            class="px-2.5 py-1 rounded-lg text-[11px] font-semibold whitespace-nowrap transition-all flex items-center gap-1 cursor-pointer {posStore.activeCategory === 'mie' ? 'bg-brand-red text-white font-bold' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}"
          >
            <Icon name="ramen_dining" class="text-[14px]" /> Indomie
          </button>
          <button
            type="button"
            onclick={() => posStore.activeCategory = 'nasi'}
            class="px-2.5 py-1 rounded-lg text-[11px] font-semibold whitespace-nowrap transition-all flex items-center gap-1 cursor-pointer {posStore.activeCategory === 'nasi' ? 'bg-brand-red text-white font-bold' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}"
          >
            <Icon name="lunch_dining" class="text-[14px]" /> Nasi & Lauk
          </button>
          <button
            type="button"
            onclick={() => posStore.activeCategory = 'minuman'}
            class="px-2.5 py-1 rounded-lg text-[11px] font-semibold whitespace-nowrap transition-all flex items-center gap-1 cursor-pointer {posStore.activeCategory === 'minuman' ? 'bg-brand-red text-white font-bold' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}"
          >
            <Icon name="local_cafe" class="text-[14px]" /> Minuman
          </button>
        </div>
      </div>

      <!-- Product Grid Cards -->
      {#if menus.length === 0}
        <div class="bg-white rounded-xl border border-slate-200 p-6 text-center">
          <Icon name="search_off" class="text-2xl text-slate-300 mb-1" />
          <h3 class="text-xs font-bold text-slate-700">Menu Tidak Ditemukan</h3>
        </div>
      {:else}
        <div class="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-2.5">
          {#each menus as item}
            {@const count = getCartItemCount(item.id)}
            {@const isSoldOut = item.status === 'sold_out'}
            <div
              onclick={() => !isSoldOut && posStore.handleItemClick(item)}
              role="button"
              tabindex="0"
              onkeydown={(event) => event.key === 'Enter' && !isSoldOut && posStore.handleItemClick(item)}
              class="bg-white rounded-xl border p-2.5 flex flex-col justify-between transition-all group select-none {count > 0 ? 'border-brand-red ring-1 ring-brand-red' : 'border-slate-200'} {isSoldOut ? 'opacity-50 cursor-not-allowed bg-slate-50' : 'hover:border-slate-400 hover:shadow-card cursor-pointer active:scale-98'}"
            >
              <div>
                <div class="flex items-start justify-between gap-1 mb-1.5">
                  <div class="w-7 h-7 rounded-lg {count > 0 ? 'bg-brand-red text-white' : 'bg-slate-100 text-slate-700'} flex items-center justify-center">
                    <Icon name={item.icon || 'ramen_dining'} class="text-[15px]" />
                  </div>
                  <div class="flex items-center gap-1">
                    {#if count > 0}
                      <span class="px-1.5 py-0.2 rounded text-[9px] font-mono font-extrabold bg-brand-red text-white">
                        {count}
                      </span>
                    {/if}
                    {#if isSoldOut}
                      <span class="px-1.5 py-0.2 rounded text-[8.5px] font-bold bg-slate-200 text-slate-600">
                        Habis
                      </span>
                    {:else if item.isPopular}
                      <span class="px-1.5 py-0.2 rounded text-[8.5px] font-bold bg-red-50 text-brand-red border border-red-200">
                        Favorit
                      </span>
                    {/if}
                  </div>
                </div>
                <h4 class="font-bold text-slate-900 text-[11px] leading-tight group-hover:text-brand-red transition-colors">
                  {item.name}
                </h4>
                <p class="text-[9.5px] text-slate-400 mt-0.5 line-clamp-2">
                  {item.desc}
                </p>
              </div>

              <div class="mt-2 pt-1.5 border-t border-slate-100 flex items-center justify-between">
                <span class="font-mono font-extrabold text-[11px] text-slate-900 tabular-nums">
                  {formatRupiah(item.price)}
                </span>
                <button
                  type="button"
                  aria-label="Tambah Item"
                  class="w-5 h-5 rounded-md {isSoldOut ? 'bg-slate-200 text-slate-400' : 'bg-slate-100 group-hover:bg-brand-red group-hover:text-white text-slate-700'} flex items-center justify-center transition-colors pointer-events-none"
                >
                  <Icon name="add" class="text-[12px]" />
                </button>
              </div>
            </div>
          {/each}
        </div>
      {/if}
    </div>

    <!-- RIGHT: TACTILE POS ORDER & QUICK TENDER REGISTER -->
    <div class="lg:col-span-5 xl:col-span-4">
      <div class="bg-white rounded-xl border border-slate-200 shadow-card sticky top-20 flex flex-col h-[calc(100vh-100px)] max-h-[820px]">
        
        <!-- Order Header -->
        <div class="p-3.5 border-b border-slate-100 flex items-center justify-between bg-slate-50/80 rounded-t-xl">
          <div class="flex items-center gap-2">
            <Icon name="receipt_long" class="text-brand-red text-xl" />
            <div>
              <h2 class="text-xs font-bold text-slate-900">Pesanan Meja / Antrian</h2>
              <p class="text-[10px] text-slate-400">Kasir: {user?.name || 'Kasir'}</p>
            </div>
          </div>
          <button
            type="button"
            onclick={() => posStore.clearCart()}
            class="text-[11px] text-slate-400 hover:text-brand-red font-bold flex items-center gap-0.5 cursor-pointer"
          >
            <Icon name="delete" class="text-[14px]" /> Kosongkan
          </button>
        </div>

        <!-- Customer CRM Selector Bar -->
        <div class="px-3.5 py-2.5 bg-amber-50/60 border-b border-amber-100">
          <div class="flex items-center justify-between mb-1">
            <span class="text-[10px] font-bold text-amber-900 uppercase tracking-wider flex items-center gap-1">
              <Icon name="badge" fill class="text-[14px] text-brand-yellow" /> Pelanggan:
            </span>
            <a
              href={role === 'owner' ? '/owner/customers-loyalty' : '/cashier/customers-loyalty'}
              class="text-[10px] font-bold text-brand-red hover:underline"
            >
              + Member
            </a>
          </div>
          <DropdownSelect
            id="pos-customer-select"
            options={customerOptions}
            bind:value={posStore.selectedCustomerId}
            placeholder="Pilih Pelanggan..."
            searchPlaceholder="Cari nama pelanggan..."
          />
        </div>

        <!-- Loyalty Perk Active Banner -->
        {#if posStore.selectedCustomer}
          {@const customerItem = posStore.selectedCustomer}
          {@const customerTier = posStore.selectedCustomerTier}
          <div class="px-3.5 py-1.5 bg-amber-100/70 border-b border-amber-200 text-xs text-amber-900 flex items-center justify-between">
            <div class="flex items-center gap-1.5 overflow-hidden">
              <Icon name="workspace_premium" fill class="text-brand-yellow text-[16px] shrink-0" />
              <span class="text-[10px] truncate font-medium">
                {customerTier?.name}: {customerTier?.perk} (Diskon {customerTier?.discount}%)
              </span>
            </div>
            <span class="text-[10px] font-mono font-bold bg-amber-200 text-amber-900 px-1.5 py-0.2 rounded shrink-0">
              {customerItem.visits} Stempel
            </span>
          </div>
        {/if}

        <!-- Cart Items List -->
        <div class="flex-1 overflow-y-auto p-3.5 space-y-2.5 divide-y divide-slate-100 no-scrollbar">
          {#if cart.length === 0}
            <div class="h-48 flex flex-col items-center justify-center text-center text-slate-400">
              <Icon name="shopping_basket" class="text-4xl mb-1 text-slate-300" />
              <p class="text-xs font-bold text-slate-600">Keranjang Kosong</p>
              <p class="text-[10px] text-slate-400 mt-0.5">Pilih menu di sebelah kiri</p>
            </div>
          {:else}
            {#each cart as item}
              <div class="pt-2.5 first:pt-0 flex items-start justify-between gap-2">
                <div class="flex-1">
                  <h4 class="text-xs font-bold text-slate-900 leading-tight">{item.name}</h4>
                  {#if item.customized}
                    <div class="mt-0.5 space-y-0.5">
                      {#if item.spiceLevel}
                        <span class="inline-block px-1.5 py-0.2 rounded text-[9px] bg-red-50 text-brand-red font-medium">
                          {item.spiceLevel}
                        </span>
                      {/if}
                      {#each item.toppings as topping}
                        <span class="inline-block px-1.5 py-0.2 rounded text-[9px] bg-amber-50 text-amber-800 font-medium ml-0.5">
                          {topping}
                        </span>
                      {/each}
                      {#if item.note}
                        <p class="text-[9px] text-slate-400 italic">"{item.note}"</p>
                      {/if}
                    </div>
                  {/if}
                  <div class="font-mono text-[11px] text-slate-600 mt-0.5 tabular-nums">
                    {formatRupiah(item.unitPrice)} x {item.qty}
                  </div>
                </div>

                <div class="flex items-center gap-1 bg-slate-100 p-0.5 rounded-lg shrink-0">
                  <button
                    type="button"
                    onclick={() => posStore.changeQty(item.cartId, -1)}
                    class="w-5 h-5 rounded bg-white text-slate-700 font-bold flex items-center justify-center hover:bg-slate-200 text-xs shadow-subtle cursor-pointer"
                  >
                    -
                  </button>
                  <span class="font-mono text-xs font-bold w-4 text-center tabular-nums">{item.qty}</span>
                  <button
                    type="button"
                    onclick={() => posStore.changeQty(item.cartId, 1)}
                    class="w-5 h-5 rounded bg-white text-slate-700 font-bold flex items-center justify-center hover:bg-slate-200 text-xs shadow-subtle cursor-pointer"
                  >
                    +
                  </button>
                </div>
              </div>
            {/each}
          {/if}
        </div>

        <!-- Bill Calculation & Quick Tender -->
        <div class="p-3.5 border-t border-slate-200 bg-slate-50/90 rounded-b-xl space-y-2.5">
          <div class="space-y-1 text-xs">
            <div class="flex justify-between text-slate-500">
              <span>Subtotal</span>
              <span class="font-mono font-bold tabular-nums">{formatRupiah(subtotal)}</span>
            </div>
            {#if discount > 0}
              <div class="flex justify-between text-brand-green font-bold">
                <span>Diskon Loyalty</span>
                <span class="font-mono tabular-nums">-{formatRupiah(discount)}</span>
              </div>
            {/if}
            <div class="flex justify-between text-slate-900 font-extrabold pt-1.5 border-t border-slate-200 text-sm">
              <span>Total Tagihan</span>
              <span class="font-mono text-base text-brand-red font-extrabold tabular-nums">{formatRupiah(total)}</span>
            </div>
          </div>

          <!-- Quick Tender Cash Bar (1-Click Payment for Fast Stalls) -->
          <div class="pt-1">
            <span class="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block mb-1.5">
              Bayar Cepat (Quick Tender):
            </span>
            <div class="grid grid-cols-4 gap-1.5 mb-2">
              <button
                type="button"
                onclick={() => posStore.handleQuickTender('exact')}
                class="py-1.5 bg-white hover:bg-slate-100 border border-slate-300 rounded-lg text-[11px] font-bold text-slate-700 transition-all shadow-subtle cursor-pointer"
              >
                Pas
              </button>
              <button
                type="button"
                onclick={() => posStore.handleQuickTender(20000)}
                class="py-1.5 bg-white hover:bg-slate-100 border border-slate-300 rounded-lg text-[11px] font-mono font-bold text-slate-700 transition-all shadow-subtle cursor-pointer"
              >
                20k
              </button>
              <button
                type="button"
                onclick={() => posStore.handleQuickTender(50000)}
                class="py-1.5 bg-white hover:bg-slate-100 border border-slate-300 rounded-lg text-[11px] font-mono font-bold text-slate-700 transition-all shadow-subtle cursor-pointer"
              >
                50k
              </button>
              <button
                type="button"
                onclick={() => posStore.handleQuickTender(100000)}
                class="py-1.5 bg-white hover:bg-slate-100 border border-slate-300 rounded-lg text-[11px] font-mono font-bold text-slate-700 transition-all shadow-subtle cursor-pointer"
              >
                100k
              </button>
            </div>

            <!-- Main Pay Action -->
            <Button
              variant="red"
              size="lg"
              icon="payments"
              disabled={cart.length === 0}
              class="w-full py-3 shadow-card"
              onclick={() => posStore.openCheckoutModal()}
            >
              Bayar & Kirim ke Dapur
            </Button>
          </div>
        </div>

      </div>
    </div>

  </div>
</div>

<!-- Modal Customizer Topping -->
<ToppingModal />

<!-- Modal Checkout -->
<CheckoutModal />

<!-- Modal Thermal Receipt -->
<ReceiptModal />
