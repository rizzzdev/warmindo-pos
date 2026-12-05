<script lang="ts">
  import Icon from '$lib/components/atoms/icon.svelte';
  import { formatRupiah } from '$lib/shared/utils';
  import { posDb } from '$lib/features/pos-db.svelte';
  import type { TransactionRecord, StoreProfile } from '$lib/features/pos-db.types';

  interface Props {
    storeProfile?: Partial<StoreProfile>;
    transaction?: TransactionRecord | null;
    givenAmount?: number;
    changeAmount?: number;
  }

  let {
    storeProfile,
    transaction,
    givenAmount = 0,
    changeAmount = 0
  }: Props = $props();

  const activeProfile = $derived({
    name: storeProfile?.name || posDb.storeProfile?.name || 'WARMINDO JOSS',
    address: storeProfile?.address ?? posDb.storeProfile?.address ?? 'Jl. Selera Nusantara No. 88, Kota',
    phone: storeProfile?.phone ?? posDb.storeProfile?.phone ?? '',
    footerMessage: storeProfile?.footerMessage ?? posDb.storeProfile?.footerMessage ?? 'Terima Kasih Atas Kunjungan Anda!'
  });

  const tx = $derived(
    transaction || {
      invoice: 'WM-0830-001',
      time: '21:35',
      customerName: 'Kak Dito Pratama',
      cashierName: 'Siti Rahma (Shift 2)',
      items: '2x Indomie Goreng + Telur, 1x Es Teh Manis, 1x Kerupuk',
      method: 'QRIS / Tunai',
      total: 32000
    }
  );

  const displayGiven = $derived(givenAmount || (transaction ? tx.total : 50000));
  const displayChange = $derived(changeAmount || (transaction ? 0 : 18000));
</script>

<div id="receipt-print-area" class="bg-slate-50 p-4 rounded-xl border border-slate-200 font-mono text-xs text-slate-800 space-y-2.5 shadow-inner">
  <!-- Header Store Identity -->
  <div class="text-center pb-2 border-b border-dashed border-slate-300">
    <div class="flex items-center justify-center gap-1 font-bold text-sm text-slate-900">
      <Icon name="ramen_dining" class="text-base" /> {activeProfile.name.toUpperCase()}
    </div>
    <p class="text-[9px] text-slate-500 mt-0.5">{activeProfile.address}</p>
    {#if activeProfile.phone}
      <p class="text-[8.5px] text-slate-500">Telp/WA: {activeProfile.phone}</p>
    {/if}
  </div>

  <!-- Meta Info -->
  <div class="text-[10px] space-y-0.5 border-b border-dashed border-slate-300 pb-2">
    <div class="flex justify-between">
      <span>No. Nota:</span>
      <span class="font-bold">#{tx.invoice}</span>
    </div>
    <div class="flex justify-between">
      <span>Waktu:</span>
      <span>29/08/2026 {tx.time}</span>
    </div>
    <div class="flex justify-between">
      <span>Pelanggan:</span>
      <span class="font-bold">{tx.customerName || 'Umum'}</span>
    </div>
    <div class="flex justify-between">
      <span>Kasir:</span>
      <span>{tx.cashierName || 'Kasir'}</span>
    </div>
  </div>

  <!-- Items List -->
  <div class="space-y-1 border-b border-dashed border-slate-300 pb-2 text-[10px]">
    <div class="flex justify-between font-bold">
      <span>Pesanan</span>
      <span>Nominal</span>
    </div>
    <div class="text-slate-700 leading-relaxed">{tx.items}</div>
  </div>

  <!-- Total & Payment Breakdown -->
  <div class="space-y-0.5 text-[10px] border-b border-dashed border-slate-300 pb-2 font-bold">
    <div class="flex justify-between">
      <span>Total:</span>
      <span>{formatRupiah(tx.total)}</span>
    </div>
    <div class="flex justify-between text-slate-600 font-normal">
      <span>Bayar ({tx.method || 'Tunai'}):</span>
      <span>{formatRupiah(displayGiven)}</span>
    </div>
    <div class="flex justify-between text-slate-600 font-normal">
      <span>Kembalian:</span>
      <span>{formatRupiah(displayChange)}</span>
    </div>
  </div>

  <!-- Footer Message -->
  <div class="text-center pt-1 text-[9px] text-slate-500">
    <p>{activeProfile.footerMessage || 'Terima Kasih Atas Kunjungan Anda!'}</p>
  </div>
</div>
