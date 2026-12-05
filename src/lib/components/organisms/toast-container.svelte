<script lang="ts">
  import Icon from '$lib/components/atoms/icon.svelte';
  import { toastStore } from '$lib/shared/stores';

  const visible = $derived(toastStore.visible);
  const message = $derived(toastStore.message);
  const icon = $derived(toastStore.icon);
  const type = $derived(toastStore.type);

  const iconColor = $derived(
    type === 'error' ? 'text-brand-red' : (type === 'info' ? 'text-brand-blue' : 'text-brand-green')
  );
</script>

<div
  class="fixed bottom-5 right-5 bg-slate-900 text-white px-3.5 py-2.5 rounded-xl shadow-elevated flex items-center gap-2.5 z-50 transition-all duration-300 text-xs border border-slate-700 pointer-events-none {visible ? 'translate-y-0 opacity-100' : 'translate-y-24 opacity-0'}"
  role="status"
  aria-live="polite"
>
  <Icon name={icon} class="{iconColor} text-base" />
  <span class="font-medium">{message}</span>
</div>
