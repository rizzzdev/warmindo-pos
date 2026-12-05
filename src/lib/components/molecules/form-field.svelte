<script lang="ts">
  import type { Snippet } from 'svelte';

  interface Props {
    label: string;
    forId?: string;
    actionText?: string;
    onaction?: () => void;
    hint?: string;
    error?: string;
    class?: string;
    children?: Snippet;
  }

  let {
    label,
    forId,
    actionText,
    onaction,
    hint,
    error,
    class: className = '',
    children
  }: Props = $props();
</script>

<div class="space-y-1 {className}">
  <div class="flex items-center justify-between">
    <label for={forId} class="block text-xs font-bold text-slate-700">
      {label}
    </label>
    {#if actionText && onaction}
      <button
        type="button"
        onclick={onaction}
        class="text-[11px] font-bold text-brand-red hover:underline cursor-pointer"
      >
        {actionText}
      </button>
    {/if}
  </div>

  {#if children}
    {@render children()}
  {/if}

  {#if hint}
    <p class="text-[10px] text-slate-400 font-medium">{hint}</p>
  {/if}

  {#if error}
    <p class="text-[11px] text-brand-red font-bold">{error}</p>
  {/if}
</div>
