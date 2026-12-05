<script lang="ts">
  import Icon from '$lib/components/atoms/icon.svelte';

  interface Props {
    message?: string;
  }

  let { message = 'Memuat data sistem & sesi WarmindoPOS...' }: Props = $props();
</script>

<div class="fixed inset-0 z-50 bg-slate-100/90 backdrop-blur-md flex flex-col items-center justify-center p-4 transition-all duration-300">
  <div class="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-modal flex flex-col items-center max-w-xs text-center space-y-4 animate-in fade-in zoom-in-95 duration-200">
    <!-- Brand Logo Container with Warmindo styling -->
    <div class="relative flex items-center justify-center w-16 h-16 rounded-2xl bg-brand-red text-white shadow-card">
      <Icon name="ramen_dining" fill class="text-3xl animate-bounce" />
      <span class="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-brand-yellow border-2 border-white animate-ping"></span>
      <span class="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-brand-green border-2 border-white"></span>
    </div>

    <!-- App Title -->
    <div>
      <h1 class="text-xl font-black text-slate-900 tracking-tight">
        Warmindo<span class="text-brand-red">POS</span>
      </h1>
      <p class="text-xs text-slate-500 font-medium mt-1">
        Sistem Kasir & Operasional Cepat Warung
      </p>
    </div>

    <!-- Loading Spinner & Label (Light Theme) -->
    <div class="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-700 shadow-2xs">
      <div class="w-3.5 h-3.5 border-2 border-brand-red border-t-transparent rounded-full animate-spin"></div>
      <span class="text-[11px] font-medium text-slate-600">{message}</span>
    </div>
  </div>
</div>
