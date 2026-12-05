<script lang="ts">
  import Modal from '$lib/components/molecules/modal.svelte';
  import Button from '$lib/components/atoms/button.svelte';
  import FormField from '$lib/components/molecules/form-field.svelte';
  import Input from '$lib/components/atoms/input.svelte';
  import { posDb } from '$lib/features/pos-db.svelte';
  import { toastStore } from '$lib/shared/stores';

  interface Props {
    open: boolean;
    onclose: () => void;
  }

  let { open = $bindable(false), onclose }: Props = $props();

  let name = $state('');
  let address = $state('');
  let phone = $state('');
  let footerMessage = $state('');

  $effect(() => {
    if (open) {
      name = posDb.storeProfile.name;
      address = posDb.storeProfile.address;
      phone = posDb.storeProfile.phone;
      footerMessage = posDb.storeProfile.footerMessage;
    }
  });

  async function handleSubmit(event: SubmitEvent) {
    event.preventDefault();
    if (!name.trim()) {
      toastStore.error('Nama warung tidak boleh kosong!');
      return;
    }

    await posDb.updateStoreProfile({
      name: name.trim(),
      address: address.trim(),
      phone: phone.trim(),
      footerMessage: footerMessage.trim()
    });
    toastStore.success(`Profil warung \"${name}\" berhasil diperbarui!`);
    onclose();
  }
</script>

<Modal
  {open}
  title="Pengaturan Identitas & Profil Warung"
  icon="storefront"
  {onclose}
  maxWidth="max-w-md"
>
  <form onsubmit={handleSubmit} class="space-y-3">
    <FormField label="Nama Warung / Outlet:">
      <Input
        type="text"
        required
        placeholder="Cth: Warmindo JOSS Babarsari"
        bind:value={name}
      />
    </FormField>

    <FormField label="Alamat Lengkap (Dicetak pada Struk):">
      <Input
        type="text"
        required
        placeholder="Cth: Jl. Selera Nusantara No. 88, Kota"
        bind:value={address}
      />
    </FormField>

    <FormField label="No. Telepon / WhatsApp Warung:">
      <Input
        type="text"
        placeholder="Cth: 0812-3456-7890"
        bind:value={phone}
        class="font-mono"
      />
    </FormField>

    <FormField label="Pesan Kaki / Footer Struk:">
      <Input
        type="text"
        placeholder="Cth: Terima Kasih Atas Kunjungan Anda! • Selamat Menikmati 🍜"
        bind:value={footerMessage}
      />
    </FormField>

    <div class="border-t border-slate-100 pt-3 flex items-center gap-2">
      <Button variant="outline" size="sm" class="w-1/3" onclick={onclose}>
        Batal
      </Button>
      <Button type="submit" variant="red" size="sm" icon="save" class="w-2/3 shadow-card font-bold">
        Simpan Profil
      </Button>
    </div>
  </form>
</Modal>
