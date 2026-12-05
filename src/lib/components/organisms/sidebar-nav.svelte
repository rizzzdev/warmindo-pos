<script lang="ts">
  import { page } from "$app/state";
  import Icon from "$lib/components/atoms/icon.svelte";
  import Badge from "$lib/components/atoms/badge.svelte";
  import { authStore, toastStore } from "$lib/shared/stores";

  const user = $derived(authStore.currentUser);
  const currentPath = $derived(page.url.pathname);
  const routeRole = $derived(
    currentPath.startsWith("/owner")
      ? "owner"
      : currentPath.startsWith("/cooker")
        ? "cooker"
        : currentPath.startsWith("/cashier")
          ? "cashier"
          : authStore.currentActiveRole,
  );
  const activeRole = $derived(routeRole || authStore.currentActiveRole);
  const navItems = $derived(authStore.getNavItems());

  const roleBadgeVariant = $derived(
    activeRole === "owner"
      ? "red"
      : activeRole === "cashier"
        ? "green"
        : "yellow",
  );
  const roleBadgeText = $derived(
    activeRole === "owner"
      ? "Owner"
      : activeRole === "cashier"
        ? "Kasir"
        : "Cooker",
  );

  function handleRoleSwitch(targetRole: "owner" | "cashier" | "cooker") {
    authStore.switchRole(targetRole);
    toastStore.success(`Beralih ke mode ${authStore.getRoleLabel(targetRole)}`);
  }

  function handleLogout() {
    authStore.logout();
    toastStore.success("Berhasil keluar dari sistem");
  }
</script>

<aside
  class="hidden md:flex flex-col w-64 bg-white border-r border-slate-200 shrink-0 sticky top-0 h-screen z-30 shadow-subtle"
>
  <!-- Brand Header -->
  <div
    class="p-4 border-b border-slate-100 flex items-center justify-between gap-2"
  >
    <div class="flex items-center gap-2.5 overflow-hidden">
      <div
        class="relative flex items-center justify-center w-9 h-9 rounded-xl bg-brand-red text-white shadow-subtle shrink-0"
      >
        <Icon name="ramen_dining" fill class="text-lg" />
        <span
          class="absolute -top-0.5 -right-0.5 w-3 h-3 rounded-full bg-brand-yellow border-2 border-white"
        ></span>
        <span
          class="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-brand-green border-2 border-white"
        ></span>
      </div>
      <div class="overflow-hidden flex flex-col">
        <span class="font-extrabold text-sm tracking-tight text-slate-900">
          Warmindo<span class="text-brand-red">POS</span>
        </span>
        <Badge variant={roleBadgeVariant} size="sm" class="w-fit">
          {roleBadgeText}
        </Badge>
      </div>
    </div>
  </div>

  <!-- Navigation Links -->
  <div class="flex-1 overflow-y-auto p-3 space-y-1 no-scrollbar">
    {#each navItems as item}
      {#if item.type === "header"}
        <div
          class="px-2.5 pt-3 pb-1 text-[10px] font-extrabold text-slate-400 tracking-wider uppercase"
        >
          {item.label}
        </div>
      {:else if item.type === "role_switch"}
        <button
          type="button"
          onclick={() => handleRoleSwitch(item.targetRole)}
          class="w-full px-2.5 py-2 rounded-lg text-xs font-bold text-brand-red bg-red-50 hover:bg-brand-red hover:text-white border border-red-200/60 transition-all flex items-center gap-2 group my-0.5 cursor-pointer"
        >
          <Icon
            name={item.icon}
            class="text-[18px] text-brand-red group-hover:text-white transition-colors"
          />
          <span class="truncate text-xs font-bold">{item.label}</span>
          <Icon
            name="swap_horiz"
            class="text-[14px] ml-auto group-hover:translate-x-0.5 transition-transform"
          />
        </button>
      {:else}
        {@const isActive =
          currentPath === item.path ||
          currentPath === `${item.path}/` ||
          (item.id === "pos" && currentPath.includes("/casheer"))}
        <a
          href={item.path}
          class="w-full px-2.5 py-2 rounded-lg text-xs transition-all flex items-center gap-2 group {isActive
            ? 'font-bold text-white bg-brand-red shadow-subtle'
            : 'font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-100'}"
        >
          <Icon
            name={item.icon}
            class="text-[18px] transition-colors {isActive
              ? '!text-white'
              : '!text-slate-400 group-hover:!text-slate-600'}"
          />
          <span
            class="truncate text-xs {isActive
              ? 'text-white'
              : 'text-slate-700'}">{item.label}</span
          >
        </a>
      {/if}
    {/each}
  </div>

  <!-- Sidebar User Profile & Dedicated Logout -->
  <div class="p-3 border-t border-slate-100 bg-slate-50 flex flex-col gap-2.5">
    <div class="flex items-center gap-2.5 overflow-hidden">
      <div
        class="w-8 h-8 rounded-lg bg-brand-redLight text-brand-red flex items-center justify-center font-extrabold text-xs shrink-0"
      >
        {user?.name ? user.name.charAt(0).toUpperCase() : "U"}
      </div>
      <div class="overflow-hidden flex-1">
        <h4 class="text-xs font-bold text-slate-900 truncate">
          {user?.name || "Nama Pengguna"}
        </h4>
        <p class="text-[10px] text-slate-400 truncate font-medium">
          {authStore.getRoleLabel(activeRole)} • {user?.shift || "Semua Shift"}
        </p>
      </div>
    </div>

    <button
      type="button"
      onclick={handleLogout}
      title="Keluar dari Akun"
      class="w-full py-1.5 px-3 rounded-lg bg-red-50 hover:bg-brand-red hover:text-white text-brand-red border border-red-200 hover:border-brand-red flex items-center justify-center gap-1.5 text-xs font-bold transition-all group cursor-pointer"
    >
      <Icon
        name="logout"
        class="text-[16px] group-hover:text-white transition-colors"
      />
      <span>Keluar</span>
    </button>
  </div>
</aside>
