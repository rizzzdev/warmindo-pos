<script lang="ts">
  import Icon from './icon.svelte';

  interface Props {
    id?: string;
    type?: string;
    value?: string | number;
    placeholder?: string;
    required?: boolean;
    disabled?: boolean;
    icon?: string;
    prefix?: string;
    class?: string;
    min?: number | string;
    max?: number | string;
    oninput?: (event: Event) => void;
    onkeyup?: (event: KeyboardEvent) => void;
    onfocus?: (event: FocusEvent) => void;
  }

  let {
    id,
    type = 'text',
    value = $bindable(''),
    placeholder = '',
    required = false,
    disabled = false,
    icon,
    prefix,
    class: className = '',
    min,
    max,
    oninput,
    onkeyup,
    onfocus
  }: Props = $props();
</script>

<div class="relative w-full flex items-center">
  {#if icon}
    <span class="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 flex items-center justify-center pointer-events-none select-none">
      <Icon name={icon} class="text-[17px] leading-none" />
    </span>
  {:else if prefix}
    <span class="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400 pointer-events-none leading-none select-none">
      {prefix}
    </span>
  {/if}

  <input
    {id}
    {type}
    bind:value
    {placeholder}
    {required}
    {disabled}
    {min}
    {max}
    {oninput}
    {onkeyup}
    {onfocus}
    class="w-full py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-brand-red focus:bg-white transition-all disabled:bg-slate-100 disabled:text-slate-400 {icon ? 'pl-10 pr-3' : (prefix ? 'pl-10 pr-3' : 'px-3')} {className}"
  />
</div>
