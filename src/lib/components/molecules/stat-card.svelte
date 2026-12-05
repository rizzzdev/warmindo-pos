<script lang="ts">
  import Icon from '$lib/components/atoms/icon.svelte';
  import { formatRupiah } from '$lib/shared/utils';

  interface Props {
    title: string;
    amount: number;
    icon: string;
    subtitle?: string;
    variant?: 'green' | 'red' | 'blue';
    class?: string;
  }

  let {
    title,
    amount,
    icon,
    subtitle,
    variant = 'green',
    class: className = ''
  }: Props = $props();

  const colorStyles: Record<string, { text: string; icon: string; border?: string; bg?: string }> = {
    green: {
      text: 'text-brand-green',
      icon: 'text-brand-green',
      bg: 'bg-white'
    },
    red: {
      text: 'text-brand-red',
      icon: 'text-brand-red',
      bg: 'bg-white'
    },
    blue: {
      text: 'text-brand-blue',
      icon: 'text-brand-blue',
      bg: 'bg-gradient-to-br from-white via-white to-blue-50/40'
    }
  };

  const style = $derived(colorStyles[variant]);
</script>

<div class="p-4 rounded-xl border border-slate-200 shadow-card {style.bg} {className}">
  <div class="flex items-center justify-between text-slate-500 text-xs font-semibold mb-1">
    <span>{title}</span>
    <Icon name={icon} class="{style.icon} text-xl" />
  </div>
  <p class="text-xl sm:text-2xl font-extrabold font-mono tabular-nums {style.text}">
    {formatRupiah(amount)}
  </p>
  {#if subtitle}
    <span class="text-[11px] text-slate-400 mt-1 block">
      {subtitle}
    </span>
  {/if}
</div>
