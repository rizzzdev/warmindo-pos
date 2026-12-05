<script lang="ts">
  import type { Snippet } from 'svelte';
  import Icon from './icon.svelte';

  interface Props {
    variant?: 'red' | 'green' | 'yellow' | 'blue' | 'slate' | 'amber' | 'emerald';
    size?: 'sm' | 'md';
    icon?: string;
    class?: string;
    children?: Snippet;
  }

  let {
    variant = 'red',
    size = 'sm',
    icon,
    class: className = '',
    children
  }: Props = $props();

  const variantStyles: Record<string, string> = {
    red: 'bg-brand-red text-white shadow-subtle',
    green: 'bg-brand-green text-white shadow-subtle',
    yellow: 'bg-brand-yellow text-white shadow-subtle',
    blue: 'bg-sky-100 text-sky-800 border border-sky-200',
    slate: 'bg-slate-100 text-slate-700 border border-slate-200',
    amber: 'bg-amber-100 text-amber-900 border border-amber-200',
    emerald: 'bg-emerald-100 text-emerald-800 border border-emerald-200'
  };

  const sizeStyles: Record<string, string> = {
    sm: 'px-2 py-0.5 text-[9px] font-extrabold uppercase rounded-full tracking-wider',
    md: 'px-2.5 py-0.5 text-[10px] font-extrabold uppercase rounded-full tracking-wider'
  };
</script>

<span class="inline-flex items-center gap-1 shrink-0 {variantStyles[variant]} {sizeStyles[size]} {className}">
  {#if icon}
    <Icon name={icon} class="text-[12px]" />
  {/if}
  {#if children}
    {@render children()}
  {/if}
</span>
