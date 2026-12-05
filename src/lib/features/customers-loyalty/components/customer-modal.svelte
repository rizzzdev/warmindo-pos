<script lang="ts">
  import Modal from '$lib/components/molecules/modal.svelte';
  import Button from '$lib/components/atoms/button.svelte';
  import FormField from '$lib/components/molecules/form-field.svelte';
  import Input from '$lib/components/atoms/input.svelte';
  import DropdownSelect from '$lib/components/molecules/dropdown-select.svelte';
  import type { DropdownOption } from '$lib/components/molecules/types';
  import { posDb } from '$lib/features/pos-db.svelte';
  import { toastStore } from '$lib/shared/stores';
  import type { CustomerMember } from '$lib/features/pos-db.types';

  interface Props {
    open: boolean;
    editingCustomer?: CustomerMember | null;
    onclose: () => void;
  }

  let { open = $bindable(false), editingCustomer = null, onclose }: Props = $props();

  let name = $state('');
  let phone = $state('');
  let tierId = $state('T01');

  const tiers = $derived(posDb.loyaltyTiers);

  const tierOptions = $derived<DropdownOption[]>(
    tiers.map(tier => ({
      value: tier.id,
      label: tier.name,
      icon: tier.icon || 'military_tech',
      badge: `Min. ${tier.minVisits} Stempel`,
      subtitle: `Diskon ${tier.discount}% • ${tier.perk}`
    }))
  );

  $effect(() => {
    if (open) {
      if (editingCustomer) {
        name = editingCustomer.name;
        phone = editingCustomer.phone;
        tierId = editingCustomer.tierId;
      } else {
        name = '';
        phone = '';
        tierId = tiers[0]?.id || 'T01';
      }
    }
  });

  async function handleSubmit(event: SubmitEvent) {
    event.preventDefault();
    if (!name.trim() || !phone.trim()) return;

    const defaultTier = {
      id: 'T01',
      name: 'Bronze Member',
      icon: 'military_tech',
      minVisits: 1,
      discount: 0,
      perk: 'Stempel Poin Transaksi Standar'
    };
    const selectedTier = tiers.find(tier => tier.id === tierId) || tiers[0] || defaultTier;

    if (editingCustomer) {
      await posDb.updateCustomer(editingCustomer.id, { name: name.trim(), phoneNumber: phone.trim(), tierId: selectedTier.id });
      toastStore.success(`Data member ${name} berhasil diperbarui!`);
    } else {
      await posDb.addCustomer({ name: name.trim(), phoneNumber: phone.trim(), tierId: selectedTier.id });
      toastStore.success(`Member ${name} berhasil didaftarkan!`);
    }

    onclose();
  }
</script>

<Modal
  {open}
  title={editingCustomer ? 'Edit Data Member' : 'Pendaftaran Member Pelanggan'}
  {onclose}
  maxWidth="max-w-sm"
>
  <form onsubmit={handleSubmit} class="space-y-3">
    <FormField label="Nama Lengkap:">
      <Input
        type="text"
        required
        placeholder="Cth: Kak Dito"
        bind:value={name}
      />
    </FormField>

    <FormField label="No. WhatsApp / HP:">
      <Input
        type="tel"
        required
        placeholder="081234567890"
        bind:value={phone}
        class="font-mono"
      />
    </FormField>

    <FormField label="Tier Loyalitas:">
      <DropdownSelect
        id="customer-tier-select"
        options={tierOptions}
        bind:value={tierId}
        placeholder="Pilih Tier Loyalitas..."
      />
    </FormField>

    <div class="border-t border-slate-100 pt-3 flex items-center gap-2">
      <Button variant="outline" size="sm" class="w-1/3" onclick={onclose}>
        Batal
      </Button>
      <Button type="submit" variant="yellow" size="sm" class="w-2/3 shadow-card font-bold">
        {editingCustomer ? 'Simpan Perubahan' : 'Daftarkan Member'}
      </Button>
    </div>
  </form>
</Modal>
