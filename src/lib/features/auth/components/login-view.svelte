<script lang="ts">
  import { goto } from '$app/navigation';
  import Icon from '$lib/components/atoms/icon.svelte';
  import Button from '$lib/components/atoms/button.svelte';
  import Input from '$lib/components/atoms/input.svelte';
  import FormField from '$lib/components/molecules/form-field.svelte';
  import { authStore, toastStore } from '$lib/shared/stores';
  import { simulateNetworkDelay } from '$lib/shared/utils/delay.util';

  let username = $state('');
  let pin = $state('');
  let errorMessage = $state('');
  let loading = $state(false);

  async function handleSubmit(event: SubmitEvent) {
    event.preventDefault();
    errorMessage = '';

    if (!username.trim() || !pin.trim()) {
      errorMessage = 'Username dan PIN wajib diisi.';
      return;
    }

    loading = true;
    await simulateNetworkDelay(250, 450);
    const result = await authStore.login(username, pin);
    loading = false;

    if (!result.success) {
      errorMessage = result.message || 'Username atau PIN tidak valid.';
      return;
    }

    const role = authStore.currentActiveRole;
    toastStore.success(`Selamat Datang, ${authStore.currentUser?.name}!`);

    if (role === 'owner') {
      goto('/owner/audit-reports');
    } else if (role === 'cashier') {
      goto('/cashier/pos');
    } else {
      goto('/cooker/kds');
    }
  }
</script>

<section class="min-h-full flex items-center justify-center p-4 sm:p-6">
  <div class="max-w-sm w-full">
    <!-- Brand Header -->
    <div class="text-center mb-6">
      <div class="inline-flex relative items-center justify-center w-14 h-14 rounded-2xl bg-brand-red text-white shadow-elevated mb-3">
        <Icon name="ramen_dining" fill class="text-3xl" />
        <span class="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-brand-yellow border-2 border-white"></span>
        <span class="absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full bg-brand-green border-2 border-white"></span>
      </div>
      <h1 class="text-xl font-extrabold text-slate-900 tracking-tight">
        Warmindo<span class="text-brand-red">POS</span>
      </h1>
      <p class="text-xs text-slate-500 font-medium mt-0.5">
        Terminal Kasir & Manajemen Operasional Warung
      </p>
    </div>

    <!-- Login Form Card -->
    <div class="bg-white rounded-2xl p-6 border border-slate-200 shadow-card">
      <div class="mb-5 pb-3 border-b border-slate-100">
        <h2 class="text-sm font-bold text-slate-900">Masuk Akun Petugas</h2>
        <p class="text-xs text-slate-400">Gunakan akun Owner, Kasir, atau Cooker Dapur.</p>
      </div>

      {#if errorMessage}
        <div class="mb-4 p-2.5 rounded-xl bg-brand-redSoft border border-brand-red/20 text-xs text-brand-red flex items-center gap-2">
          <Icon name="error" class="text-[18px]" />
          <span>{errorMessage}</span>
        </div>
      {/if}

      <form onsubmit={handleSubmit} class="space-y-3.5">
        <FormField label="Username / ID Akun" forId="login-username">
          <Input
            id="login-username"
            type="text"
            icon="person"
            required
            placeholder="superowner / kasir1 / cooker1"
            bind:value={username}
          />
        </FormField>

        <FormField label="PIN Akses" forId="login-password">
          <Input
            id="login-password"
            type="password"
            icon="lock"
            required
            placeholder="••••••••"
            bind:value={pin}
            class="font-mono font-bold"
          />
        </FormField>

        <div class="flex items-center justify-between pt-1">
          <span class="text-[11px] text-slate-400 flex items-center gap-1.5">
            <span class="w-2 h-2 rounded-full bg-brand-green"></span> Sesi tersimpan otomatis
          </span>
        </div>

        <Button
          type="submit"
          variant="red"
          size="md"
          icon="login"
          {loading}
          class="w-full py-2.5 shadow-card"
        >
          Masuk ke Sistem
        </Button>
      </form>
    </div>

    <!-- Footer Copyright -->
    <div class="text-center mt-4 text-[11px] text-slate-400">
      <p>WarmindoPOS v3.3 • Craft Edition</p>
    </div>
  </div>
</section>
