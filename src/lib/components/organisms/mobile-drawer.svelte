<script lang="ts">
  import { page } from '$app/state';
  import Icon from '$lib/components/atoms/icon.svelte';
  import { authStore, toastStore } from '$lib/shared/stores';

  interface Props {
    open: boolean;
    onclose: () => void;
  }

  let { open = $bindable(false), onclose }: Props = $props();

  const user = $derived(authStore.currentUser);
  const currentPath = $derived(page.url.pathname);
  const routeRole = $derived(
    currentPath.startsWith('/owner') ? 'owner' : (currentPath.startsWith('/cooker') ? 'cooker' : (currentPath.startsWith('/cashier') ? 'cashier' : authStore.currentActiveRole))
  );
  const activeRole = $derived(routeRole || authStore.currentActiveRole);
  const navItems = $derived(authStore.getNavItems());

  function handleRoleSwitch(targetRole: 'owner' | 'cashier' | 'cooker') {
    onclose();
    authStore.switchRole(targetRole);
    toastStore.success(`Beralih ke mode ${authStore.getRoleLabel(targetRole)}`);
  }

  function handleLogout() {
    onclose();
    authStore.logout();
    toastStore.success('Berhasil keluar dari sistem');
  }
</script>

<!-- Mobile Overlay Backdrop -->
{#if open}
  <div
    onclick={onclose}
    onkeydown={(e) => e.key === 'Escape' && onclose()}
    role="button"
    tabindex="0"
    aria-label="Tutup Menu"
    class="fixed inset-0 bg-slate-900/40 backdrop-blur-xs z-50 md:hidden transition-opacity"
  ></div>
{/if}

<!-- Mobile Drawer Sidebar -->
<aside
  class="fixed top-0 left-0 bottom-0 w-72 bg-white z-50 shadow-2xl flex flex-col transition-transform duration-300 md:hidden border-r border-slate-200 {open ? 'translate-x-0' : '-translate-x-full'}"
>
  <div class="p-4 border-b border-slate-100 flex items-center justify-between">
    <div class="flex items-center gap-2.5">
      <div class="w-9 h-9 rounded-xl bg-brand-red text-white flex items-center justify-center shadow-subtle">
        <Icon name="ramen_dining" fill class="text-lg" />
      </div>
      <div>
        <span class="font-extrabold text-sm tracking-tight text-slate-900">
          Warmindo<span class="text-brand-red">POS</span>
        </span>
        <p class="text-[10px] text-slate-400 font-medium">
          {authStore.getRoleLabel(activeRole)}
        </p>
      </div>
    </div>
    <button
      type="button"
      onclick={onclose}
      aria-label="Tutup Menu"
      class="w-7 h-7 rounded-lg bg-slate-100 flex items-center justify-center text-slate-500 cursor-pointer"
    >
      <Icon name="close" class="text-[16px]" />
    </button>
  </div>

  <div class="flex-1 overflow-y-auto p-3 space-y-1 no-scrollbar">
    {#each navItems as item}
      {#if item.type === 'header'}
        <div class="px-2.5 pt-3 pb-1 text-[10px] font-extrabold text-slate-400 tracking-wider uppercase">
          {item.label}
        </div>
      {:else if item.type === 'role_switch'}
        <button
          type="button"
          onclick={() => handleRoleSwitch(item.targetRole)}
          class="w-full px-2.5 py-2 rounded-lg text-xs font-bold text-brand-red bg-red-50 hover:bg-brand-red hover:text-white border border-red-200/60 transition-all flex items-center gap-2 group my-0.5 cursor-pointer"
        >
          <Icon name={item.icon} class="text-[18px] text-brand-red group-hover:text-white transition-colors" />
          <span class="truncate text-xs font-bold">{item.label}</span>
          <Icon name="swap_horiz" class="text-[14px] ml-auto group-hover:translate-x-0.5 transition-transform" />
        </button>
      {:else}
        {@const isActive = currentPath === item.path || currentPath === `${item.path}/` || (item.id === 'pos' && currentPath.includes('/casheer'))}
        <a
          href={item.path}
          onclick={onclose}
          class="w-full px-2.5 py-2 rounded-lg text-xs transition-all flex items-center gap-2 group {isActive ? 'font-bold text-white bg-brand-red shadow-subtle' : 'font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-100'}"
        >
          <Icon name={item.icon} class="text-[18px] transition-colors {isActive ? '!text-white' : '!text-slate-400 group-hover:!text-slate-600'}" />
          <span class="truncate text-xs {isActive ? 'text-white' : 'text-slate-700'}">{item.label}</span>
        </a>
      {/if}
    {/each}
  </div>

  <div class="p-3 border-t border-slate-100 bg-slate-50 flex flex-col gap-2.5">
    <div class="flex items-center gap-2.5 overflow-hidden">
      <div class="w-8 h-8 rounded-lg bg-brand-redLight text-brand-red flex items-center justify-center font-extrabold text-xs shrink-0">
        {user?.name ? user.name.charAt(0).toUpperCase() : 'U'}
      </div>
      <div class="overflow-hidden flex-1">
        <h4 class="text-xs font-bold text-slate-900 truncate">
          {user?.name || 'Nama Pengguna'}
        </h4>
        <p class="text-[10px] text-slate-400 truncate">
          {user?.shift || 'Shift 1'}
        </p>
      </div>
    </div>
    <button
      type="button"
      onclick={handleLogout}
      class="w-full py-1.5 rounded-lg bg-red-50 hover:bg-brand-red hover:text-white text-brand-red border border-red-200 text-xs font-bold flex items-center justify-center gap-1.5 transition-all group cursor-pointer"
    >
      <Icon name="logout" class="text-[16px] group-hover:text-white transition-colors" />
      <span>Keluar</span>
    </button>
  </div>
</aside>
