<script lang="ts">
  import type { Snippet } from 'svelte';
  import Icon from './icon.svelte';

  interface Props {
    variant?: 'red' | 'green' | 'yellow' | 'slate' | 'outline' | 'ghost' | 'danger-light';
    size?: 'sm' | 'md' | 'lg';
    type?: 'button' | 'submit' | 'reset';
    disabled?: boolean;
    loading?: boolean;
    icon?: string;
    class?: string;
    onclick?: (event: MouseEvent) => void;
    children?: Snippet;
  }

  let {
    variant = 'red',
    size = 'md',
    type = 'button',
    disabled = false,
    loading = false,
    icon,
    class: className = '',
    onclick,
    children
  }: Props = $props();

  const variantStyles: Record<string, string> = {
    red: 'bg-brand-red hover:bg-brand-redHover text-white shadow-card disabled:bg-slate-200 disabled:text-slate-400',
    green: 'bg-brand-green hover:bg-brand-greenHover text-white shadow-card disabled:bg-slate-200 disabled:text-slate-400',
    yellow: 'bg-brand-yellow hover:bg-amber-700 text-white shadow-card disabled:bg-slate-200 disabled:text-slate-400',
    slate: 'bg-slate-900 hover:bg-slate-800 text-white shadow-card disabled:bg-slate-200 disabled:text-slate-400',
    outline: 'bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 shadow-subtle',
    ghost: 'bg-transparent hover:bg-slate-100 text-slate-700',
    'danger-light': 'bg-red-50 hover:bg-brand-red hover:text-white text-brand-red border border-red-200 hover:border-brand-red'
  };

  const sizeStyles: Record<string, string> = {
    sm: 'py-1 px-2.5 text-xs rounded-lg gap-1',
    md: 'py-2 px-3.5 text-xs rounded-xl gap-1.5 font-bold',
    lg: 'py-3 px-4 text-sm rounded-xl gap-2 font-bold'
  };
</script>

<button
  {type}
  disabled={disabled || loading}
  {onclick}
  class="inline-flex items-center justify-center transition-all cursor-pointer disabled:cursor-not-allowed select-none {variantStyles[variant]} {sizeStyles[size]} {className}"
>
  {#if loading}
    <Icon name="progress_activity" class="animate-spin text-[18px]" />
  {:else if icon}
    <Icon name={icon} class="text-[18px]" />
  {/if}
  {#if children}
    {@render children()}
  {/if}
</button>
