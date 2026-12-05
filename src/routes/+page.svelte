<script lang="ts">
  import { onMount } from 'svelte';
  import { goto } from '$app/navigation';
  import { authStore } from '$lib/shared/stores';

  onMount(() => {
    authStore.initSession();
    if (!authStore.currentUser) {
      goto('/login');
    } else {
      const role = authStore.currentActiveRole;
      if (role === 'owner') {
        goto('/owner/audit-reports');
      } else if (role === 'cashier') {
        goto('/cashier/pos');
      } else {
        goto('/cooker/kds');
      }
    }
  });
</script>

<div class="min-h-screen flex items-center justify-center bg-slate-100">
  <div class="text-xs font-bold text-slate-400 animate-pulse">
    Memuat WarmindoPOS...
  </div>
</div>
