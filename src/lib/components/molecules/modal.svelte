<script lang="ts">
  import type { Snippet } from 'svelte';
  import Icon from '$lib/components/atoms/icon.svelte';

  interface Props {
    open?: boolean;
    title: string;
    subtitle?: string;
    icon?: string;
    maxWidth?: string;
    onclose: () => void;
    children?: Snippet;
    footer?: Snippet;
  }

  let {
    open = false,
    title,
    subtitle,
    icon,
    maxWidth = 'max-w-sm',
    onclose,
    children,
    footer
  }: Props = $props();

  function handleKeydown(event: KeyboardEvent) {
    if (event.key === 'Escape' && open) {
      onclose();
    }
  }
</script>

<svelte:window onkeydown={handleKeydown} />

{#if open}
  <div
    class="fixed inset-0 bg-slate-900/40 backdrop-blur-xs z-50 flex items-center justify-center p-4"
    role="dialog"
    aria-modal="true"
  >
    <div
      class="bg-white rounded-2xl w-full p-5 shadow-modal border border-slate-200 {maxWidth} max-h-[90vh] overflow-y-auto no-scrollbar"
    >
      <div class="flex items-center justify-between border-b border-slate-100 pb-3">
        <div class="flex items-center gap-2">
          {#if icon}
            <Icon name={icon} class="text-brand-red text-lg" />
          {/if}
          <div>
            {#if subtitle}
              <span class="text-[10px] uppercase font-extrabold text-brand-red tracking-wider block">
                {subtitle}
              </span>
            {/if}
            <h3 class="text-sm font-bold text-slate-900 leading-tight">
              {title}
            </h3>
          </div>
        </div>
        <button
          type="button"
          onclick={onclose}
          aria-label="Tutup Dialog"
          class="w-7 h-7 rounded-lg bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-500 cursor-pointer transition-colors"
        >
          <Icon name="close" class="text-[16px]" />
        </button>
      </div>

      <div class="py-3">
        {#if children}
          {@render children()}
        {/if}
      </div>

      {#if footer}
        <div class="border-t border-slate-100 pt-3">
          {@render footer()}
        </div>
      {/if}
    </div>
  </div>
{/if}
