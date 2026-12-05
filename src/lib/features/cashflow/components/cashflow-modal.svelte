<script lang="ts">
  import Modal from '$lib/components/molecules/modal.svelte';
  import Button from '$lib/components/atoms/button.svelte';
  import FormField from '$lib/components/molecules/form-field.svelte';
  import Input from '$lib/components/atoms/input.svelte';
  import Icon from '$lib/components/atoms/icon.svelte';
  import DropdownSelect, { type DropdownOption } from '$lib/components/molecules/dropdown-select.svelte';
  import { posDb } from '$lib/features/pos-db.svelte';
  import { authStore, toastStore } from '$lib/shared/stores';
  import { formatDateShort, formatTimeShort } from '$lib/shared/utils';
  import type { CashflowEntry } from '$lib/features/pos-db.types';

  interface Props {
    open: boolean;
    editingEntry?: CashflowEntry | null;
    onclose: () => void;
  }

  let { open = $bindable(false), editingEntry = null, onclose }: Props = $props();

  let transactionType = $state<'Pengeluaran' | 'Pemasukan'>('Pengeluaran');
  let category = $state('Belanja Bahan Baku');
  let amount = $state<number | ''>('');
  let desc = $state('');

  const categoryOptions: DropdownOption[] = [
    { value: 'Belanja Bahan Baku', label: 'Belanja Bahan Baku', icon: 'shopping_cart' },
    { value: 'Operasional / Gas / Listrik', label: 'Gas Elpiji / Es Batu / Listrik', icon: 'bolt' },
    { value: 'Gaji / Uang Makan', label: 'Uang Makan / Gaji Kasir', icon: 'payments' },
    { value: 'Modal Awal Kasir', label: 'Setoran Modal Awal', icon: 'account_balance_wallet' },
    { value: 'Lain-lain', label: 'Pengeluaran Lainnya', icon: 'receipt_long' }
  ];

  $effect(() => {
    if (open) {
      if (editingEntry) {
        transactionType = editingEntry.type;
        category = editingEntry.category;
        amount = editingEntry.amount;
        desc = editingEntry.desc;
      } else {
        transactionType = 'Pengeluaran';
        category = 'Belanja Bahan Baku';
        amount = '';
        desc = '';
      }
    }
  });

  async function handleSubmit(event: SubmitEvent) {
    event.preventDefault();
    const numAmount = Number(amount);
    if (!numAmount || numAmount <= 0) {
      toastStore.error('Silakan masukkan nominal kas yang valid!');
      return;
    }

    const fallbackUser = {
      id: 'U01',
      name: 'Owner',
      shift: 'Semua Shift'
    };
    const user = authStore.currentUser
      ? { id: authStore.currentUser.id, name: authStore.currentUser.name ?? authStore.currentUser.fullName ?? 'Petugas', shift: authStore.currentUser.shift }
      : fallbackUser;

    const typeMap: Record<string, 'income' | 'expense'> = { 'Pemasukan': 'income', 'Pengeluaran': 'expense' };
    const catMap: Record<string, string> = {
      'Belanja Bahan Baku': 'raw_material_purchase',
      'Operasional / Gas / Listrik': 'operational_utilities',
      'Gaji / Uang Makan': 'staff_meal_salary',
      'Modal Awal Kasir': 'other_income',
      'Lain-lain': 'other_expense'
    };

    if (editingEntry) {
      const idx = posDb.cashflow.indexOf(editingEntry);
      if (idx !== -1) {
        posDb.cashflow[idx] = {
          ...editingEntry,
          type: transactionType,
          category,
          desc: desc.trim() || category,
          amount: numAmount
        };
        toastStore.success('Catatan kas berhasil diperbarui!');
      }
    } else {
      await posDb.addCashflow({
        type: typeMap[transactionType] ?? 'expense',
        category: (catMap[category] ?? 'other_expense') as 'raw_material_purchase',
        amount: numAmount,
        description: desc.trim() || category,
        cashierId: user.id,
        cashierName: user.name,
        shift: user.shift as 'morning'
      });
      toastStore.success('Catatan kas berhasil disimpan!');
    }
    onclose();
  }
</script>

<Modal
  {open}
  title={editingEntry ? 'Edit Catatan Arus Kas' : 'Catat Arus Kas Masuk / Keluar'}
  icon="account_balance_wallet"
  {onclose}
  maxWidth="max-w-sm"
>
  <form onsubmit={handleSubmit} class="space-y-3">
    <!-- Transaction Type Selector -->
    <div>
      <div class="text-[11px] font-bold text-slate-800 block mb-1">Jenis Transaksi:</div>
      <div class="grid grid-cols-2 gap-1.5">
        <button
          type="button"
          onclick={() => transactionType = 'Pengeluaran'}
          class="p-1.5 rounded-lg font-bold text-xs flex items-center justify-center gap-1 cursor-pointer transition-all {transactionType === 'Pengeluaran' ? 'border-2 border-brand-red bg-red-50/50 text-brand-red' : 'border border-slate-200 hover:bg-slate-50 text-slate-600 font-semibold'}"
        >
          <Icon name="arrow_circle_up" class="text-[14px]" /> Pengeluaran
        </button>
        <button
          type="button"
          onclick={() => transactionType = 'Pemasukan'}
          class="p-1.5 rounded-lg font-bold text-xs flex items-center justify-center gap-1 cursor-pointer transition-all {transactionType === 'Pemasukan' ? 'border-2 border-brand-green bg-emerald-50/50 text-brand-green' : 'border border-slate-200 hover:bg-slate-50 text-slate-600 font-semibold'}"
        >
          <Icon name="arrow_circle_down" class="text-[14px]" /> Pemasukan Lain
        </button>
      </div>
    </div>

    <!-- Category -->
    <FormField label="Kategori:">
      <DropdownSelect
        id="cashflow-category-select"
        options={categoryOptions}
        bind:value={category}
        placeholder="Pilih kategori arus kas..."
      />
    </FormField>

    <!-- Amount -->
    <FormField label="Nominal (Rp):">
      <Input
        type="number"
        required
        placeholder="0"
        bind:value={amount}
        class="font-mono font-bold"
      />
    </FormField>

    <!-- Description -->
    <FormField label="Keterangan:">
      <Input
        type="text"
        placeholder="Cth: Beli Gas Elpiji 3kg"
        bind:value={desc}
      />
    </FormField>

    <div class="border-t border-slate-100 pt-3 flex items-center gap-2">
      <Button variant="outline" size="sm" class="w-1/3" onclick={onclose}>
        Batal
      </Button>
      <Button type="submit" variant="red" size="sm" icon="save" class="w-2/3 shadow-card font-bold">
        {editingEntry ? 'Simpan Perubahan' : 'Simpan Catatan'}
      </Button>
    </div>
  </form>
</Modal>
