<script lang="ts">
  import Icon from '$lib/components/atoms/icon.svelte';

  interface Props {
    id?: string;
    placeholder?: string;
    value?: string;
    class?: string;
    oninput?: (event: Event) => void;
    onkeyup?: (event: KeyboardEvent) => void;
  }

  let {
    id = 'search-bar-input',
    placeholder = 'Cari... (Tekan /)',
    value = $bindable(''),
    class: className = '',
    oninput,
    onkeyup
  }: Props = $props();
</script>

<div class="relative w-full flex items-center {className}">
  <span class="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 flex items-center justify-center pointer-events-none">
    <Icon name="search" class="text-[17px] leading-none select-none" />
  </span>
  <input
    {id}
    type="text"
    bind:value
    {placeholder}
    {oninput}
    {onkeyup}
    class="w-full pl-9.5 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-brand-red focus:bg-white transition-all"
  />
</div>
