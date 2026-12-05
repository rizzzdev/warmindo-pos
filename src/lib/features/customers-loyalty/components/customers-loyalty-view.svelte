<script lang="ts">
  import Icon from '$lib/components/atoms/icon.svelte';
  import Button from '$lib/components/atoms/button.svelte';
  import SearchBar from '$lib/components/molecules/search-bar.svelte';
  import DataTable from '$lib/components/organisms/data-table.svelte';
  import LoyaltyTierModal from './loyalty-tier-modal.svelte';
  import CustomerModal from './customer-modal.svelte';
  import { posDb } from '$lib/features/pos-db.svelte';
  import { toastStore } from '$lib/shared/stores';
  import { formatRupiah } from '$lib/shared/utils';
  import type { LoyaltyTier, CustomerMember } from '$lib/features/pos-db.types';
  import type { AppUserRole } from '$lib/shared/types';

  interface Props {
    role?: AppUserRole;
  }

  let { role = 'owner' }: Props = $props();

  let searchQuery = $state('');
  let tierModalOpen = $state(false);
  let editingTier = $state<LoyaltyTier | null>(null);
  let customerModalOpen = $state(false);
  let editingCustomer = $state<CustomerMember | null>(null);

  const isOwner = $derived(role === 'owner');
  const tiers = $derived(posDb.loyaltyTiers);
  const customers = $derived(posDb.customers);

  const filteredCustomers = $derived(
    customers.filter(c => {
      const q = searchQuery.toLowerCase().trim();
      return c.name.toLowerCase().includes(q) || c.phone.includes(q);
    })
  );

  function openEditTier(tier: LoyaltyTier) {
    editingTier = tier;
    tierModalOpen = true;
  }

  function openAddTier() {
    editingTier = null;
    tierModalOpen = true;
  }

  function openAddCustomer() {
    editingCustomer = null;
    customerModalOpen = true;
  }

  function openEditCustomer(c: CustomerMember) {
    editingCustomer = c;
    customerModalOpen = true;
  }

  async function deleteTier(tierId: string) {
    if (tiers.length <= 1) {
      toastStore.error('Minimal harus ada 1 tier loyalitas terdaftar!');
      return;
    }
    if (confirm('Yakin ingin menghapus tier ini? Member di tier ini akan dialihkan ke tier terdekat.')) {
      posDb.loyaltyTiers = posDb.loyaltyTiers.filter(t => t.id !== tierId);
      const fallbackId = posDb.loyaltyTiers[0]?.id || 'T01';
      posDb.customers.forEach(c => {
        if (c.tierId === tierId) c.tierId = fallbackId;
      });
      toastStore.success('Tier loyalitas dihapus');
    }
  }

  async function deleteCustomer(id: string) {
    if (confirm('Yakin ingin menghapus member ini?')) {
      await posDb.deleteCustomer(id);
      toastStore.success('Member berhasil dihapus');
    }
  }

  function getTierForCustomer(tierId: string): LoyaltyTier | undefined {
    return tiers.find(t => t.id === tierId) || tiers[0];
  }
</script>

<div class="w-full">
  <!-- Header Bar -->
  <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-5">
    <div>
      <h2 class="text-lg font-extrabold text-slate-900">Pelanggan & Program Loyalitas</h2>
      <p class="text-xs text-slate-500">
        Kelola master tier loyalitas, privilege reward, dan database riwayat belanja member.
      </p>
    </div>
    <div class="flex items-center gap-2">
      {#if isOwner}
        <Button
          variant="outline"
          size="sm"
          icon="workspace_premium"
          onclick={openAddTier}
        >
          + Tier Baru
        </Button>
      {/if}
      <Button
        variant="yellow"
        size="sm"
        icon="person_add"
        class="shadow-card font-bold"
        onclick={openAddCustomer}
      >
        Tambah Member
      </Button>
    </div>
  </div>

  <!-- Loyalty Tiers Cards Grid -->
  <div class="mb-5">
    <h3 class="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 mb-2.5 flex items-center gap-1">
      <Icon name="military_tech" class="text-[14px] text-brand-yellow" />
      Tingkatan (Tier) Kartu Loyalitas & Privilege
    </h3>
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
      {#each tiers as tier}
        {@const count = customers.filter(c => c.tierId === tier.id).length}
        <div class="bg-white rounded-xl p-3.5 border border-slate-200 shadow-subtle flex flex-col justify-between hover:border-slate-300 transition-all">
          <div>
            <div class="flex items-center justify-between mb-2">
              <div class="w-8 h-8 rounded-lg bg-amber-50 text-brand-yellow flex items-center justify-center">
                <Icon name={tier.icon || 'military_tech'} fill class="text-[18px]" />
              </div>
              <span class="px-2 py-0.5 rounded text-[10px] font-extrabold bg-slate-100 text-slate-800 tabular-nums">
                Min. {tier.minVisits} Stempel
              </span>
            </div>
            <h4 class="font-bold text-xs text-slate-900">{tier.name}</h4>
            <div class="mt-2 space-y-1 text-[11px]">
              <div class="flex items-center justify-between text-slate-600">
                <span>Diskon Transaksi:</span>
                <span class="font-mono font-extrabold text-brand-green tabular-nums">{tier.discount}%</span>
              </div>
              <p class="text-slate-500 italic mt-0.5 text-[10px] line-clamp-2">"{tier.perk}"</p>
            </div>
          </div>
          <div class="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between">
            <span class="text-[10px] font-bold text-slate-400">{count} Member</span>
            {#if isOwner}
              <div class="flex items-center gap-1">
                <button
                  type="button"
                  onclick={() => openEditTier(tier)}
                  aria-label="Edit Tier"
                  class="p-1 rounded text-slate-400 hover:text-brand-blue cursor-pointer"
                >
                  <Icon name="edit" class="text-[16px]" />
                </button>
                {#if tiers.length > 1}
                  <button
                    type="button"
                    onclick={() => deleteTier(tier.id)}
                    aria-label="Hapus Tier"
                    class="p-1 rounded text-slate-400 hover:text-brand-red cursor-pointer"
                  >
                    <Icon name="delete" class="text-[16px]" />
                  </button>
                {/if}
              </div>
            {/if}
          </div>
        </div>
      {/each}
    </div>
  </div>

  <!-- Customers Table -->
  <div class="bg-white rounded-xl border border-slate-200 shadow-card overflow-hidden w-full">
    <div class="p-3.5 border-b border-slate-100 flex flex-col sm:flex-row gap-2.5 items-center justify-between bg-slate-50/50">
      <div class="w-full sm:w-72">
        <SearchBar
          id="crud-customer-search"
          placeholder="Cari nama atau No. HP..."
          bind:value={searchQuery}
        />
      </div>
      <span class="text-xs font-bold text-slate-700">
        Total: {filteredCustomers.length} Member Terdaftar
      </span>
    </div>

    <DataTable
      isEmpty={filteredCustomers.length === 0}
      emptyIcon="loyalty"
      emptyTitle="Member Tidak Ditemukan"
      emptySubtitle="Belum ada data member yang terdaftar atau sesuai kata kunci pencarian."
      emptyActionText="Tambah Member Baru"
      onEmptyAction={openAddCustomer}
    >
      {#snippet header()}
        <tr class="border-b border-slate-200 bg-slate-50 text-slate-600 font-bold uppercase text-[10px]">
          <th class="py-3 px-4">Nama Pelanggan</th>
          <th class="py-3 px-4">No. WhatsApp / HP</th>
          <th class="py-3 px-4">Tier Loyalitas</th>
          <th class="py-3 px-4 text-center">Stempel / Kunjungan</th>
          <th class="py-3 px-4">Privilege Reward Aktif</th>
          <th class="py-3 px-4 font-mono text-right">Total Belanja</th>
          <th class="py-3 px-4 text-right">Aksi</th>
        </tr>
      {/snippet}

      {#snippet body()}
        {#each filteredCustomers as c}
          {@const t = getTierForCustomer(c.tierId)}
          <tr class="hover:bg-slate-50 transition-colors">
            <td class="py-3 px-4">
              <div class="font-bold text-slate-900">{c.name}</div>
              <div class="text-[10px] text-slate-400 font-mono">ID: {c.id}</div>
            </td>
            <td class="py-3 px-4 font-mono font-medium text-slate-700">{c.phone}</td>
            <td class="py-3 px-4">
              <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-extrabold bg-amber-50 text-amber-900 border border-amber-200">
                <Icon name={t?.icon || 'military_tech'} fill class="text-[12px] text-brand-yellow" />
                {t?.name || 'Member'}
              </span>
            </td>
            <td class="py-3 px-4 text-center font-mono font-bold text-slate-800 tabular-nums">
              {c.visits} Stempel
            </td>
            <td class="py-3 px-4">
              <div class="text-xs font-bold text-brand-red tabular-nums">
                {t ? `Diskon ${t.discount}%` : '-'}
              </div>
              <div class="text-[10px] text-slate-500">{t?.perk || ''}</div>
            </td>
            <td class="py-3 px-4 font-mono font-extrabold text-slate-900 text-right tabular-nums">
              {formatRupiah(c.totalSpend)}
            </td>
            <td class="py-3 px-4 text-right">
              <div class="flex items-center justify-end gap-1">
                <button
                  type="button"
                  onclick={() => openEditCustomer(c)}
                  aria-label="Edit Member"
                  class="p-1 rounded text-slate-400 hover:text-brand-blue hover:bg-blue-50 cursor-pointer"
                  title="Edit Data Member"
                >
                  <Icon name="edit" class="text-[16px]" />
                </button>
                <button
                  type="button"
                  onclick={() => deleteCustomer(c.id)}
                  aria-label="Hapus Member"
                  class="p-1 rounded text-slate-400 hover:text-brand-red hover:bg-red-50 cursor-pointer"
                  title="Hapus Member"
                >
                  <Icon name="delete" class="text-[16px]" />
                </button>
              </div>
            </td>
          </tr>
        {/each}
      {/snippet}
    </DataTable>
  </div>
</div>

<!-- Modals -->
<LoyaltyTierModal
  bind:open={tierModalOpen}
  {editingTier}
  onclose={() => tierModalOpen = false}
/>

<CustomerModal
  bind:open={customerModalOpen}
  {editingCustomer}
  onclose={() => customerModalOpen = false}
/>
