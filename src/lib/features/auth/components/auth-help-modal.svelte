<script lang="ts">
  import Modal from '$lib/components/molecules/modal.svelte';
  import Button from '$lib/components/atoms/button.svelte';

  interface Props {
    open: boolean;
    onSelectAccount: (username: string, pin: string) => void;
    onclose: () => void;
  }

  let { open = $bindable(false), onSelectAccount, onclose }: Props = $props();
</script>

<Modal {open} title="Daftar Akun Demo Auth" icon="lock_person" {onclose} maxWidth="max-w-xs">
  <div class="space-y-2 text-xs">
    <div class="p-2.5 bg-red-50/70 border border-red-200 rounded-xl">
      <div class="flex items-center justify-between font-bold text-brand-red text-[11px]">
        <span>👑 Owner (Akses Penuh)</span>
        <button
          type="button"
          onclick={() => onSelectAccount('owner', 'admin123')}
          class="underline text-[10px] cursor-pointer"
        >
          Pilih
        </button>
      </div>
      <p class="text-slate-600 mt-1 text-[11px]">
        User: <code class="font-bold bg-white px-1 py-0.2 rounded border">owner</code> | PIN: <code class="font-bold bg-white px-1 py-0.2 rounded border">admin123</code>
      </p>
    </div>

    <div class="p-2.5 bg-slate-50 border border-slate-200 rounded-xl">
      <div class="flex items-center justify-between font-bold text-slate-800 text-[11px]">
        <span>👨‍🍳 Kasir 1 (Kasir+Cooker)</span>
        <button
          type="button"
          onclick={() => onSelectAccount('kasir1', '1234')}
          class="underline text-brand-red text-[10px] cursor-pointer"
        >
          Pilih
        </button>
      </div>
      <p class="text-slate-600 mt-1 text-[11px]">
        User: <code class="font-bold bg-white px-1 py-0.2 rounded border">kasir1</code> | PIN: <code class="font-bold bg-white px-1 py-0.2 rounded border">1234</code>
      </p>
    </div>

    <div class="p-2.5 bg-slate-50 border border-slate-200 rounded-xl">
      <div class="flex items-center justify-between font-bold text-slate-800 text-[11px]">
        <span>🍳 Cooker (Khusus Dapur)</span>
        <button
          type="button"
          onclick={() => onSelectAccount('cooker1', '1234')}
          class="underline text-brand-red text-[10px] cursor-pointer"
        >
          Pilih
        </button>
      </div>
      <p class="text-slate-600 mt-1 text-[11px]">
        User: <code class="font-bold bg-white px-1 py-0.2 rounded border">cooker1</code> | PIN: <code class="font-bold bg-white px-1 py-0.2 rounded border">1234</code>
      </p>
    </div>
  </div>

  {#snippet footer()}
    <Button variant="slate" size="sm" class="w-full" onclick={onclose}>
      Tutup
    </Button>
  {/snippet}
</Modal>
