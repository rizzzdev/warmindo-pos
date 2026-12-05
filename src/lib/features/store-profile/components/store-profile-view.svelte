<script lang="ts">
  import Icon from '$lib/components/atoms/icon.svelte';
  import Button from '$lib/components/atoms/button.svelte';
  import FormField from '$lib/components/molecules/form-field.svelte';
  import Input from '$lib/components/atoms/input.svelte';
  import ThermalReceipt from '$lib/components/molecules/thermal-receipt.svelte';
  import { posDb } from '$lib/features/pos-db.svelte';
  import { toastStore } from '$lib/shared/stores';
  import { SEED_STORE_PROFILE } from '$lib/features/pos-db.types';

  let name = $state(posDb.storeProfile.name);
  let address = $state(posDb.storeProfile.address);
  let phone = $state(posDb.storeProfile.phone);
  let footerMessage = $state(posDb.storeProfile.footerMessage);

  $effect(() => {
    name = posDb.storeProfile.name;
    address = posDb.storeProfile.address;
    phone = posDb.storeProfile.phone;
    footerMessage = posDb.storeProfile.footerMessage;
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
    toastStore.success(`Profil warung \"${name}\" berhasil disimpan!`);
  }

  async function handleResetDefault() {
    name = SEED_STORE_PROFILE.name;
    address = SEED_STORE_PROFILE.address;
    phone = SEED_STORE_PROFILE.phone;
    footerMessage = SEED_STORE_PROFILE.footerMessage;

    await posDb.updateStoreProfile({ ...SEED_STORE_PROFILE });
    toastStore.success('Profil warung dikembalikan ke pengaturan bawaan.');
  }

  function handleTestPrint() {
    if (typeof window !== 'undefined') {
      window.print();
    }
  }
</script>

<div class="w-full">
  <!-- Standard View Header Bar -->
  <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-5">
    <div>
      <h2 class="text-lg font-extrabold text-slate-900">Profil & Identitas Nota Warung</h2>
      <p class="text-xs text-slate-500">
        Atur nama outlet, alamat operasional, kontak, dan pesan footer pada struk kasir thermal.
      </p>
    </div>

    <div class="flex items-center gap-2">
      <Button
        variant="outline"
        size="sm"
        icon="refresh"
        onclick={handleResetDefault}
      >
        Reset Default
      </Button>
      <Button
        variant="slate"
        size="sm"
        icon="print"
        onclick={handleTestPrint}
      >
        Uji Cetak Struk
      </Button>
    </div>
  </div>

  <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
    <!-- Formulir Identitas (Col 7) -->
    <div class="lg:col-span-7 bg-white p-5 rounded-xl border border-slate-200 shadow-card space-y-4">
      <div class="pb-3 border-b border-slate-100 flex items-center gap-2.5">
        <div class="w-8 h-8 rounded-lg bg-red-50 text-brand-red flex items-center justify-center">
          <Icon name="storefront" class="text-lg" />
        </div>
        <div>
          <h3 class="text-sm font-bold text-slate-900">Formulir Identitas Outlet</h3>
          <p class="text-[11px] text-slate-400">Data ini akan otomatis muncul pada Top Navbar dan struk thermal kasir.</p>
        </div>
      </div>

      <form onsubmit={handleSubmit} class="space-y-3.5 pt-1">
        <FormField label="Nama Warung / Brand Outlet:" forId="store-name">
          <Input
            id="store-name"
            type="text"
            required
            placeholder="Cth: Warmindo JOSS Babarsari"
            bind:value={name}
            icon="store"
          />
        </FormField>

        <FormField label="Alamat Lengkap (Dicetak di Struk):" forId="store-address">
          <Input
            id="store-address"
            type="text"
            required
            placeholder="Cth: Jl. Selera Nusantara No. 88, Kota"
            bind:value={address}
            icon="location_on"
          />
        </FormField>

        <FormField label="Nomor Telepon / WhatsApp Warung:" forId="store-phone">
          <Input
            id="store-phone"
            type="text"
            placeholder="Cth: 0812-3456-7890"
            bind:value={phone}
            icon="call"
            class="font-mono"
          />
        </FormField>

        <FormField label="Pesan Kaki / Footer Struk Thermal:" forId="store-footer">
          <Input
            id="store-footer"
            type="text"
            placeholder="Cth: Terima Kasih Atas Kunjungan Anda! • Selamat Menikmati 🍜"
            bind:value={footerMessage}
            icon="chat"
          />
        </FormField>

        <div class="pt-3 border-t border-slate-100 flex items-center justify-end gap-2">
          <Button
            type="submit"
            variant="red"
            size="sm"
            icon="save"
            class="px-5 shadow-card font-bold"
          >
            Simpan Perubahan Profil
          </Button>
        </div>
      </form>
    </div>

    <!-- Live Thermal Receipt Preview Card (Col 5) -->
    <div class="lg:col-span-5 bg-white p-5 rounded-xl border border-slate-200 shadow-card space-y-3">
      <div class="pb-2 border-b border-slate-100 flex items-center justify-between">
        <div class="flex items-center gap-2">
          <div class="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
            <Icon name="preview" class="text-lg" />
          </div>
          <div>
            <h3 class="text-sm font-bold text-slate-900">Live Preview Struk Thermal</h3>
            <p class="text-[11px] text-slate-400">Tampilan nota 58mm / 80mm real-time.</p>
          </div>
        </div>
        <span class="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-mono text-[9.5px] font-bold border border-emerald-200/50">
          Auto Sync
        </span>
      </div>

      <!-- Reusable Thermal Receipt Molecule -->
      <ThermalReceipt
        storeProfile={{
          name: name.trim(),
          address: address.trim(),
          phone: phone.trim(),
          footerMessage: footerMessage.trim()
        }}
      />
    </div>
  </div>
</div>
