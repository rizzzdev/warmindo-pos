<script lang="ts">
  import Modal from '$lib/components/molecules/modal.svelte';
  import Button from '$lib/components/atoms/button.svelte';
  import Icon from '$lib/components/atoms/icon.svelte';
  import { posStore } from '../stores/pos.store.svelte';
  import { formatRupiah } from '$lib/shared/utils';
  import type { PaymentMethod } from '$lib/shared/types';

  let cashGiven = $state<number>(0);

  const isOpen = $derived(posStore.checkoutModalOpen);
  const finalTotal = $derived(posStore.finalTotal);
  const selectedMethod = $derived(posStore.selectedPaymentMethod);
  const member = $derived(posStore.selectedCustomer);
  const tier = $derived(posStore.selectedCustomerTier);

  $effect(() => {
    if (posStore.checkoutModalOpen) {
      cashGiven = posStore.finalTotal;
    }
  });

  const changeAmount = $derived(cashGiven - posStore.finalTotal);

  function handleSelectMethod(method: PaymentMethod) {
    posStore.selectedPaymentMethod = method;
    if (method === 'Tunai') {
      cashGiven = posStore.finalTotal;
    }
  }

  function handleConfirmPayment() {
    const total = posStore.finalTotal;
    const given = posStore.selectedPaymentMethod === 'Tunai' ? (cashGiven || total) : total;
    const change = Math.max(0, given - total);
    posStore.processPayment(total, given, change);
  }
</script>

<Modal
  open={posStore.checkoutModalOpen}
  title="Pembayaran & Kirim Dapur"
  icon="receipt"
  onclose={() => posStore.closeCheckoutModal()}
  maxWidth="max-w-sm"
>
  <div class="space-y-3">
    <!-- Total Display Banner -->
    <div class="bg-slate-50 p-3.5 rounded-xl border border-slate-200 text-center">
      <span class="text-[11px] text-slate-500 font-medium">Total Akhir Tagihan:</span>
      <p class="text-2xl font-extrabold text-brand-red font-mono mt-0.5 tabular-nums">
        {formatRupiah(finalTotal)}
      </p>
      {#if member}
        <span class="text-[10px] text-brand-green font-bold block mt-0.5">
          Member: {member.name} ({tier?.name || 'Member'})
        </span>
      {/if}
    </div>

    <!-- Metode Pembayaran Selector -->
    <div>
      <div class="text-[11px] font-bold text-slate-800 block mb-1.5">Metode Pembayaran:</div>
      <div class="grid grid-cols-3 gap-1.5">
        {#each [
          { method: 'Tunai' as PaymentMethod, icon: 'payments' },
          { method: 'QRIS' as PaymentMethod, icon: 'qr_code_2' },
          { method: 'Transfer' as PaymentMethod, icon: 'account_balance' }
        ] as m}
          <button
            type="button"
            onclick={() => handleSelectMethod(m.method)}
            class="p-2 rounded-lg text-xs font-bold flex flex-col items-center gap-0.5 transition-all cursor-pointer {selectedMethod === m.method ? 'border-2 border-brand-red bg-red-50/40 text-brand-red' : 'border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold'}"
          >
            <Icon name={m.icon} class="text-[18px]" />
            <span>{m.method}</span>
          </button>
        {/each}
      </div>
    </div>

    <!-- Cash Calculator Section -->
    {#if selectedMethod === 'Tunai'}
      <div class="space-y-2">
        <div>
          <label for="pos-cash-given" class="text-[11px] font-bold text-slate-800 block mb-1">
            Nominal Uang Diterima:
          </label>
          <div class="relative flex items-center">
            <span class="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400 pointer-events-none select-none">Rp</span>
            <input
              id="pos-cash-given"
              type="number"
              bind:value={cashGiven}
              placeholder="0"
              class="w-full pl-10 pr-3 py-2 bg-white border border-slate-300 rounded-lg text-xs font-mono font-bold focus:outline-none focus:ring-2 focus:ring-brand-red"
            />
          </div>
        </div>

        <div class="bg-emerald-50 p-2.5 rounded-lg border border-emerald-200 flex items-center justify-between">
          <span class="text-xs font-bold text-emerald-900">Uang Kembalian:</span>
          {#if changeAmount < 0}
            <span class="text-sm font-extrabold text-brand-red font-mono tabular-nums">
              Kurang {formatRupiah(Math.abs(changeAmount))}
            </span>
          {:else}
            <span class="text-sm font-extrabold text-brand-green font-mono tabular-nums">
              {formatRupiah(changeAmount)}
            </span>
          {/if}
        </div>
      </div>
    {/if}
  </div>

  {#snippet footer()}
    <div class="space-y-1.5">
      <Button
        variant="green"
        size="md"
        icon="check_circle"
        class="w-full py-2.5 shadow-card"
        onclick={handleConfirmPayment}
      >
        Konfirmasi Pembayaran
      </Button>
      <button
        type="button"
        onclick={() => posStore.closeCheckoutModal()}
        class="w-full py-1.5 text-xs font-semibold text-slate-500 hover:underline cursor-pointer text-center block"
      >
        Batal
      </button>
    </div>
  {/snippet}
</Modal>
