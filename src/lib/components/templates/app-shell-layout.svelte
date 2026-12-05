<script lang="ts">
  import { onMount, type Snippet } from 'svelte';
  import { goto } from '$app/navigation';
  import { page } from '$app/state';
  import HeaderBar from '$lib/components/organisms/header-bar.svelte';
  import SidebarNav from '$lib/components/organisms/sidebar-nav.svelte';
  import MobileDrawer from '$lib/components/organisms/mobile-drawer.svelte';
  import AppLoader from '$lib/components/organisms/app-loader.svelte';
  import { authStore } from '$lib/shared/stores';
  import { posDb } from '$lib/features/pos-db.svelte';
  import type { AppUserRole } from '$lib/shared/types';

  interface Props {
    role: AppUserRole;
    children?: Snippet;
  }

  let { role, children }: Props = $props();

  let mobileDrawerOpen = $state(false);
  const isReady = $derived(authStore.isInitialized && posDb.isLoaded);

  // Synchronize active role in auth store with current route layout
  $effect(() => {
    if (authStore.currentActiveRole !== role && authStore.currentUser?.roles.includes(role)) {
      authStore.currentActiveRole = role;
    }
  });

  onMount(async () => {
    if (typeof window !== 'undefined') {
      if (!authStore.isInitialized) {
        await authStore.initSession();
      }
      if (!posDb.isLoaded) {
        await posDb.initDatabase();
      }
      if (!authStore.currentUser) {
        goto('/login');
      }
    }
  });

  const getPageSubtitle = (path: string): string => {
    if (path.includes('/audit-reports')) return 'Audit Omzet & Kas • Monitoring Pendapatan, Pengeluaran & Setoran Bersih';
    if (path.includes('/shift-schedule')) return 'Jadwal & Shift Kru • Master Jam Shift & Matriks Penugasan 1 Minggu Penuh';
    if (path.includes('/kds')) return 'Antrian Dapur (KDS Live) • Sistem Tiket Pesanan & Checklist Takaran Koki';
    if (path.includes('/pos') || path.includes('/casheer')) return 'Kasir (POS) • Pencatatan Pesanan Kilat & Pemotongan Resep';
    if (path.includes('/history')) return 'Riwayat Nota Shift • Daftar Transaksi Kasir pada Shift Ini';
    if (path.includes('/menu-management')) return 'Kelola Menu & Resep • Manajemen Katalog Menu & Resep Multi-Bahan Dinamis';
    if (path.includes('/customers-loyalty')) return 'Pelanggan & Loyalitas • Database Member, Tiering Kartu & Privilege Reward';
    if (path.includes('/cashier-management')) return 'Kelola Pengguna • Pendaftaran Akun Staf dengan Dukungan Multi-Role';
    if (path.includes('/inventory')) return 'Bahan Baku & Opname • Monitoring Stok Gramasi & Log Penyesuaian Selisih';
    if (path.includes('/cashflow')) return 'Buku Kas Warung • Arus Kas Operasional Harian Warung';
    if (path.includes('/store-profile')) return 'Profil & Nota Warung • Pengaturan Identitas Outlet, Alamat & Format Struk Thermal';
    return 'Terminal Kasir & Manajemen Operasional Warung';
  };

  const currentPath = $derived(page.url.pathname);
  const subtitle = $derived(getPageSubtitle(currentPath));
</script>

{#if !isReady}
  <AppLoader message="Memuat sesi & data WarmindoPOS..." />
{:else}
  <div class="min-h-full flex flex-row w-full bg-slate-100/70 font-sans text-slate-800 antialiased selection:bg-brand-red selection:text-white">
    <!-- Desktop Sidebar -->
    <SidebarNav />

    <!-- Mobile Drawer -->
    <MobileDrawer bind:open={mobileDrawerOpen} onclose={() => mobileDrawerOpen = false} />

    <!-- Main View Wrapper -->
    <div class="flex-1 flex flex-col min-h-screen w-full overflow-x-hidden">
      <!-- Top Header Bar -->
      <HeaderBar {subtitle} onToggleMobileMenu={() => mobileDrawerOpen = true} />

      <!-- Main Dynamic Content Slot -->
      <main class="flex-1 w-full px-4 sm:px-6 lg:px-8 py-5">
        {#if children}
          {@render children()}
        {/if}
      </main>
    </div>
  </div>
{/if}
