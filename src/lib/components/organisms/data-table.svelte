<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { AsyncUiState } from '$lib/shared/types';
  import Icon from '$lib/components/atoms/icon.svelte';
  import Button from '$lib/components/atoms/button.svelte';
  import AlertBanner from '$lib/components/atoms/alert-banner.svelte';
  import SkeletonLoader from '$lib/components/atoms/skeleton-loader.svelte';

  interface Props {
    state?: AsyncUiState;
    isEmpty?: boolean;
    errorMessage?: string;
    emptyIcon?: string;
    emptyTitle?: string;
    emptySubtitle?: string;
    emptyActionText?: string;
    onEmptyAction?: () => void;
    onRetry?: () => void;
    class?: string;
    header?: Snippet;
    body?: Snippet;
  }

  let {
    state = 'idle',
    isEmpty = false,
    errorMessage = 'Terjadi kesalahan saat memuat data.',
    emptyIcon = 'inbox',
    emptyTitle = 'Data Belum Tersedia',
    emptySubtitle = 'Belum ada data yang tercatat pada sistem saat ini.',
    emptyActionText,
    onEmptyAction,
    onRetry,
    class: className = '',
    header,
    body
  }: Props = $props();
</script>

<div class="bg-white rounded-xl border border-slate-200 shadow-card overflow-hidden w-full {className}">
  {#if state === 'loading'}
    <div class="p-6 space-y-3">
      <SkeletonLoader lines={1} height="h-6" />
      <SkeletonLoader lines={4} height="h-4" />
    </div>
  {:else if state === 'error'}
    <div class="p-6">
      <AlertBanner variant="error" icon="error" actionText="Coba Lagi" onaction={onRetry}>
        <p class="font-bold">{errorMessage}</p>
      </AlertBanner>
    </div>
  {:else if isEmpty}
    <div class="py-12 px-4 text-center flex flex-col items-center justify-center">
      <div class="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-400 mb-3">
        <Icon name={emptyIcon} class="text-3xl" />
      </div>
      <h3 class="text-xs font-bold text-slate-800">{emptyTitle}</h3>
      <p class="text-[11px] text-slate-400 mt-1 max-w-sm">{emptySubtitle}</p>
      {#if emptyActionText && onEmptyAction}
        <div class="mt-4">
          <Button variant="red" size="sm" icon="add" onclick={onEmptyAction}>
            {emptyActionText}
          </Button>
        </div>
      {/if}
    </div>
  {:else}
    <div class="overflow-x-auto w-full">
      <table class="w-full text-left text-xs">
        {#if header}
          <thead>
            {@render header()}
          </thead>
        {/if}
        {#if body}
          <tbody class="divide-y divide-slate-100 text-slate-700">
            {@render body()}
          </tbody>
        {/if}
      </table>
    </div>
  {/if}
</div>
