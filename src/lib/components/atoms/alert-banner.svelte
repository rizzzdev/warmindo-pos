<script lang="ts">
  import type { Snippet } from 'svelte';
  import Icon from './icon.svelte';

  interface Props {
    variant?: 'warning' | 'error' | 'info' | 'success';
    icon?: string;
    actionText?: string;
    onaction?: () => void;
    class?: string;
    children?: Snippet;
  }

  let {
    variant = 'warning',
    icon,
    actionText,
    onaction,
    class: className = '',
    children
  }: Props = $props();

  const variantStyles: Record<string, { bg: string; iconColor: string; defaultIcon: string }> = {
    warning: {
      bg: 'bg-amber-50 border-amber-200 text-amber-900',
      iconColor: 'text-brand-yellow',
      defaultIcon: 'warning'
    },
    error: {
      bg: 'bg-brand-redSoft border-brand-red/20 text-brand-red',
      iconColor: 'text-brand-red',
      defaultIcon: 'error'
    },
    info: {
      bg: 'bg-blue-50 border-blue-200 text-blue-900',
      iconColor: 'text-brand-blue',
      defaultIcon: 'info'
    },
    success: {
      bg: 'bg-emerald-50 border-emerald-200 text-emerald-900',
      iconColor: 'text-brand-green',
      defaultIcon: 'check_circle'
    }
  };

  const current = $derived(variantStyles[variant]);
</script>

<div class="p-3 rounded-xl border flex items-center justify-between text-xs {current.bg} {className}">
  <div class="flex items-center gap-2">
    <Icon name={icon || current.defaultIcon} class="{current.iconColor} text-lg fill" />
    <div>
      {#if children}
        {@render children()}
      {/if}
    </div>
  </div>

  {#if actionText && onaction}
    <button
      type="button"
      onclick={onaction}
      class="text-xs font-bold hover:underline shrink-0 ml-2 cursor-pointer"
    >
      {actionText}
    </button>
  {/if}
</div>
