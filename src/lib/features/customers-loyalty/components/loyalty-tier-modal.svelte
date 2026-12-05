<script lang="ts">
  import Modal from '$lib/components/molecules/modal.svelte';
  import Button from '$lib/components/atoms/button.svelte';
  import FormField from '$lib/components/molecules/form-field.svelte';
  import Input from '$lib/components/atoms/input.svelte';
  import DropdownSelect, { type DropdownOption } from '$lib/components/molecules/dropdown-select.svelte';
  import { posDb } from '$lib/features/pos-db.svelte';
  import { toastStore } from '$lib/shared/stores';
  import type { LoyaltyTier } from '$lib/features/pos-db.types';

  interface Props {
    open: boolean;
    editingTier?: LoyaltyTier | null;
    onclose: () => void;
  }

  let { open = $bindable(false), editingTier = null, onclose }: Props = $props();

  let name = $state('');
  let icon = $state('military_tech');
  let minVisits = $state(15);
  let discount = $state(15);
  let perk = $state('');

  const iconOptions: DropdownOption[] = [
    { value: 'military_tech', label: 'Medali', icon: 'military_tech' },
    { value: 'workspace_premium', label: 'Mahkota', icon: 'workspace_premium' },
    { value: 'diamond', label: 'Diamond', icon: 'diamond' },
    { value: 'star', label: 'Bintang', icon: 'star' }
  ];

  $effect(() => {
    if (open) {
      if (editingTier) {
        name = editingTier.name;
        icon = editingTier.icon || 'military_tech';
        minVisits = editingTier.minVisits;
        discount = editingTier.discount;
        perk = editingTier.perk;
      } else {
        name = '';
        icon = 'military_tech';
        minVisits = 15;
        discount = 15;
        perk = '';
      }
    }
  });

  function handleSubmit(event: SubmitEvent) {
    event.preventDefault();
    if (!name.trim()) return;

    if (editingTier) {
      const found = posDb.loyaltyTiers.find(t => t.id === editingTier.id);
      if (found) {
        found.name = name.trim();
        found.icon = icon;
        found.minVisits = minVisits;
        found.discount = discount;
        found.perk = perk.trim();
        toastStore.success(`Tier ${name} berhasil diperbarui!`);
      }
    } else {
      const newId = `T${String(posDb.loyaltyTiers.length + 1).padStart(2, '0')}`;
      posDb.loyaltyTiers.push({
        id: newId,
        name: name.trim(),
        icon,
        minVisits,
        discount,
        perk: perk.trim(),
        color: 'amber'
      });
      toastStore.success(`Tier ${name} berhasil ditambahkan!`);
    }

    posDb.save();
    onclose();
  }
</script>

<Modal
  {open}
  title={editingTier ? 'Edit Tier Loyalitas' : 'Tambah Tier Loyalitas Baru'}
  {onclose}
  maxWidth="max-w-sm"
>
  <form onsubmit={handleSubmit} class="space-y-3">
    <div class="grid grid-cols-3 gap-2.5">
      <div class="col-span-2">
        <FormField label="Nama Tier:">
          <Input
            type="text"
            required
            placeholder="Cth: Platinum Member"
            bind:value={name}
            class="font-bold"
          />
        </FormField>
      </div>
      <div>
        <FormField label="Ikon Vektor:">
          <DropdownSelect
            id="tier-icon-select"
            options={iconOptions}
            bind:value={icon}
            placeholder="Pilih ikon..."
          />
        </FormField>
      </div>
    </div>

    <div class="grid grid-cols-2 gap-2.5">
      <FormField label="Min. Stempel:">
        <Input
          type="number"
          required
          min={1}
          placeholder="15"
          bind:value={minVisits}
          class="font-mono font-bold"
        />
      </FormField>
      <FormField label="Diskon (%):">
        <Input
          type="number"
          required
          min={0}
          max={100}
          placeholder="15"
          bind:value={discount}
          class="font-mono font-bold"
        />
      </FormField>
    </div>

    <FormField label="Deskripsi Privilege / Hadiah:">
      <Input
        type="text"
        required
        placeholder="Cth: Diskon 15% + Bebas 2 Topping"
        bind:value={perk}
      />
    </FormField>

    <div class="border-t border-slate-100 pt-3 flex items-center gap-2">
      <Button variant="outline" size="sm" class="w-1/3" onclick={onclose}>
        Batal
      </Button>
      <Button type="submit" variant="yellow" size="sm" icon="save" class="w-2/3 shadow-card font-bold">
        Simpan Tier
      </Button>
    </div>
  </form>
</Modal>
