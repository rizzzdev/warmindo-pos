<script lang="ts">
  import type { Snippet } from 'svelte';
  import AppShellLayout from '$lib/components/templates/app-shell-layout.svelte';

  interface Props {
    children?: Snippet;
  }

  let { children }: Props = $props();
</script>

<AppShellLayout role="cashier">
  {#if children}
    {@render children()}
  {/if}
</AppShellLayout>
