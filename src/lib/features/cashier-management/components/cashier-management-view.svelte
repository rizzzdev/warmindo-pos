<script lang="ts">
  import Icon from '$lib/components/atoms/icon.svelte';
  import Button from '$lib/components/atoms/button.svelte';
  import DataTable from '$lib/components/organisms/data-table.svelte';
  import UserModal from './user-modal.svelte';
  import { posDb } from '$lib/features/pos-db.svelte';
  import { toastStore } from '$lib/shared/stores';
  import type { PosUser } from '$lib/features/pos-db.types';

  let modalOpen = $state(false);
  let editingUser = $state<PosUser | null>(null);

  const users = $derived(posDb.users);

  function openAddUser() {
    editingUser = null;
    modalOpen = true;
  }

  function openEditUser(u: PosUser) {
    editingUser = u;
    modalOpen = true;
  }

  async function deleteUser(user: PosUser) {
    if (user.id === 'U01') {
      toastStore.error('Akun Owner utama tidak dapat dihapus!');
      return;
    }
    if (confirm(`Yakin ingin menghapus akun ${user.name}?`)) {
      await posDb.deleteUser(user.id);
      toastStore.success(`Akun ${user.name} dihapus`);
    }
  }
</script>

<div class="w-full">
  <!-- Header Bar -->
  <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-5">
    <div>
      <h2 class="text-lg font-extrabold text-slate-900">Manajemen Akun Pengguna & Multi-Role</h2>
      <p class="text-xs text-slate-500">
        Daftarkan dan edit akun staf dengan multi-role (Kasir, Cooker Dapur, maupun Owner) serta PIN akses.
      </p>
    </div>
    <Button
      variant="green"
      size="sm"
      icon="person_add"
      class="shadow-card font-bold"
      onclick={openAddUser}
    >
      Tambah Akun Baru
    </Button>
  </div>

  <!-- Users Table -->
  <div class="bg-white rounded-xl border border-slate-200 shadow-card overflow-hidden w-full">
    <DataTable isEmpty={users.length === 0} emptyTitle="Belum Ada Pengguna">
      {#snippet header()}
        <tr class="border-b border-slate-200 bg-slate-50 text-slate-600 font-bold uppercase text-[10px]">
          <th class="py-3 px-4">Nama Pengguna</th>
          <th class="py-3 px-4">Role Ditugaskan</th>
          <th class="py-3 px-4">Username Login</th>
          <th class="py-3 px-4">Penugasan Shift</th>
          <th class="py-3 px-4">PIN Akses</th>
          <th class="py-3 px-4">Status</th>
          <th class="py-3 px-4 text-right">Aksi</th>
        </tr>
      {/snippet}

      {#snippet body()}
        {#each users as u}
          <tr class="hover:bg-slate-50 transition-colors">
            <td class="py-3 px-4">
              <div class="font-bold text-slate-900">{u.name}</div>
              <div class="text-[10px] text-slate-400 font-mono">ID: {u.id}</div>
            </td>
            <td class="py-3 px-4 space-x-1">
              {#each u.roles as r}
                {#if r === 'owner'}
                  <span class="inline-flex items-center gap-0.5 px-2 py-0.5 rounded text-[9px] font-bold bg-red-100 text-brand-red border border-red-200">
                    Owner
                  </span>
                {:else if r === 'cashier'}
                  <span class="inline-flex items-center gap-0.5 px-2 py-0.5 rounded text-[9px] font-bold bg-emerald-100 text-emerald-800">
                    Kasir
                  </span>
                {:else}
                  <span class="inline-flex items-center gap-0.5 px-2 py-0.5 rounded text-[9px] font-bold bg-amber-100 text-amber-800">
                    Cooker
                  </span>
                {/if}
              {/each}
            </td>
            <td class="py-3 px-4 font-mono font-bold text-brand-red">{u.username}</td>
            <td class="py-3 px-4 font-medium text-slate-600">{u.shift}</td>
            <td class="py-3 px-4 font-mono text-slate-400">••••</td>
            <td class="py-3 px-4">
              <span class="px-2 py-0.5 rounded text-[10px] font-bold {u.status === 'Aktif' ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-600'}">
                {u.status}
              </span>
            </td>
            <td class="py-3 px-4 text-right">
              <div class="flex items-center justify-end gap-1">
                <button
                  type="button"
                  onclick={() => openEditUser(u)}
                  aria-label="Edit Akun"
                  class="p-1 rounded text-slate-400 hover:text-brand-blue hover:bg-blue-50 cursor-pointer"
                  title="Edit Data Akun"
                >
                  <Icon name="edit" class="text-[16px]" />
                </button>
                {#if u.id !== 'U01'}
                  <button
                    type="button"
                    onclick={() => deleteUser(u)}
                    aria-label="Hapus Akun"
                    class="p-1 rounded text-slate-400 hover:text-brand-red hover:bg-red-50 cursor-pointer"
                    title="Hapus Akun"
                  >
                    <Icon name="delete" class="text-[16px]" />
                  </button>
                {/if}
              </div>
            </td>
          </tr>
        {/each}
      {/snippet}
    </DataTable>
  </div>
</div>

<!-- User Modal -->
<UserModal
  bind:open={modalOpen}
  {editingUser}
  onclose={() => modalOpen = false}
/>
