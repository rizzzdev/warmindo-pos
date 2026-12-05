<script lang="ts">
  import '../app.css';
  import ToastContainer from '$lib/components/organisms/toast-container.svelte';
  import { onMount, type Snippet } from 'svelte';
  import { authStore } from '$lib/shared/stores';
  import { posDb } from '$lib/features/pos-db.svelte';

  interface Props {
    children?: Snippet;
  }

  let { children }: Props = $props();

  onMount(async () => {
    await authStore.initSession();
    await posDb.initDatabase();
  });
</script>

<div class="h-full flex flex-col font-sans text-slate-800 antialiased selection:bg-brand-red selection:text-white bg-slate-100/70">
  {#if children}
    {@render children()}
  {/if}

  <!-- Global Toast Notification Container -->
  <ToastContainer />
</div>
