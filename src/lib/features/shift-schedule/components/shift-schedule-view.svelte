<script lang="ts">
  import Icon from '$lib/components/atoms/icon.svelte';
  import Button from '$lib/components/atoms/button.svelte';
  import AssignShiftModal from './assign-shift-modal.svelte';
  import ShiftMasterModal from './shift-master-modal.svelte';
  import { posDb } from '$lib/features/pos-db.svelte';
  import { toastStore } from '$lib/shared/stores';
  import type { MasterShift } from '$lib/features/pos-db.types';

  const DAYS_OF_WEEK = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'];

  let assignModalOpen = $state(false);
  let activeShiftId = $state('');
  let activeDay = $state('');

  let masterModalOpen = $state(false);
  let editingShift = $state<MasterShift | null>(null);

  const shifts = $derived(posDb.shifts);
  const users = $derived(posDb.users);
  const roster = $derived(posDb.weeklyRoster);

  function openAssignModal(shiftIdParam: string, day: string) {
    activeShiftId = shiftIdParam;
    activeDay = day;
    assignModalOpen = true;
  }

  function openAddShift() {
    editingShift = null;
    masterModalOpen = true;
  }

  function openEditShift(shift: MasterShift) {
    editingShift = shift;
    masterModalOpen = true;
  }

  async function deleteShift(shiftId: string) {
    if (shifts.length <= 1) {
      toastStore.error('Minimal harus ada 1 shift terdaftar!');
      return;
    }
    if (confirm('Yakin ingin menghapus shift ini?')) {
      posDb.shifts = posDb.shifts.filter(shift => shift.id !== shiftId);
      delete posDb.weeklyRoster[shiftId];
      toastStore.success('Shift berhasil dihapus');
    }
  }

  function getUserShortName(userId: string): { name: string; icon: string } {
    const user = users.find(account => account.id === userId);
    if (!user) return { name: userId, icon: 'person' };
    const icon = user.roles.includes('cashier') ? 'point_of_sale' : (user.roles.includes('cooker') ? 'skillet' : 'admin_panel_settings');
    return { name: user.name.split(' ')[0] || user.name, icon };
  }
</script>

<div class="w-full">
  <!-- Header Bar -->
  <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-5">
    <div>
      <h2 class="text-lg font-extrabold text-slate-900">Jadwal Shift Kru Mingguan</h2>
      <p class="text-xs text-slate-500">
        Klik pada kotak hari untuk menugaskan staf dan peran (Kasir / Cooker / Owner).
      </p>
    </div>
    <Button
      variant="red"
      size="sm"
      icon="add_circle"
      class="shadow-card font-bold"
      onclick={openAddShift}
    >
      Tambah Master Shift
    </Button>
  </div>

  <!-- Weekly Shift Roster Matrix Table -->
  <div class="bg-white rounded-xl border border-slate-200 shadow-card overflow-hidden mb-5 w-full">
    <div class="p-3.5 border-b border-slate-100 bg-slate-50/70 flex items-center justify-between">
      <div class="flex items-center gap-2">
        <Icon name="calendar_month" class="text-brand-red text-lg" />
        <h3 class="font-bold text-slate-900 text-xs sm:text-sm">Matriks Penugasan Shift (Senin - Minggu)</h3>
      </div>
      <span class="text-[11px] text-brand-green font-bold">💡 Klik sel hari untuk ubah kru & peran</span>
    </div>

    <div class="overflow-x-auto w-full">
      <table class="w-full text-left text-xs border-collapse min-w-[800px]">
        <thead>
          <tr class="border-b border-slate-200 bg-slate-100 text-slate-700 font-bold uppercase text-[10px]">
            <th class="py-3 px-3 w-36">Slot Shift</th>
            <th class="py-3 px-2 text-center">Senin</th>
            <th class="py-3 px-2 text-center">Selasa</th>
            <th class="py-3 px-2 text-center">Rabu</th>
            <th class="py-3 px-2 text-center">Kamis</th>
            <th class="py-3 px-2 text-center">Jumat</th>
            <th class="py-3 px-2 text-center bg-amber-50/70 text-amber-900">Sabtu</th>
            <th class="py-3 px-2 text-center bg-red-50/70 text-brand-red">Minggu</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-slate-200">
          {#each shifts as shift}
            <tr class="hover:bg-slate-50 border-b border-slate-200 text-xs">
              <td class="py-2.5 px-3 font-bold text-slate-900 bg-slate-50/60 border-r border-slate-200">
                <div class="font-extrabold text-xs">{shift.name}</div>
                <span class="text-[10px] font-mono text-slate-500 tabular-nums">{shift.start} - {shift.end}</span>
              </td>
              {#each DAYS_OF_WEEK as day}
                {@const shiftRoster = roster[shift.id]}
                {@const userIds: string[] = (shiftRoster && shiftRoster[day]) ? shiftRoster[day] : []}
                <td
                  onclick={() => openAssignModal(shift.id, day)}
                  role="button"
                  tabindex="0"
                  onkeydown={(event) => event.key === 'Enter' && openAssignModal(shift.id, day)}
                  class="p-1.5 text-center cursor-pointer hover:bg-red-50/50 transition-colors border-r border-slate-100 last:border-r-0"
                >
                  <div class="flex flex-wrap items-center justify-center gap-0.5 min-h-[34px] p-1 rounded-lg border border-dashed border-slate-200 hover:border-brand-red hover:bg-white transition-all">
                    {#if userIds.length === 0}
                      <span class="text-[10px] text-slate-400 italic">Kosong</span>
                    {:else}
                      {#each userIds as userId}
                        {@const info = getUserShortName(userId)}
                        <span class="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-white border border-slate-200 text-slate-800 text-[10px] font-bold shadow-subtle m-0.5 truncate max-w-full">
                          <Icon name={info.icon} class="text-[12px] text-slate-600" />
                          <span class="truncate">{info.name}</span>
                        </span>
                      {/each}
                    {/if}
                  </div>
                </td>
              {/each}
            </tr>
          {/each}
        </tbody>
      </table>
    </div>
  </div>

  <!-- Master Shifts Table -->
  <div class="bg-white rounded-xl border border-slate-200 shadow-card overflow-hidden w-full">
    <div class="p-3.5 border-b border-slate-100 flex items-center justify-between">
      <h3 class="font-bold text-slate-900 text-xs sm:text-sm">Daftar Jam Kerja Master Shift</h3>
      <span class="text-[11px] text-slate-400">{shifts.length} Shift Terdaftar</span>
    </div>

    <div class="overflow-x-auto w-full">
      <table class="w-full text-left text-xs">
        <thead>
          <tr class="border-b border-slate-200 bg-slate-50 text-slate-600 font-bold uppercase text-[10px]">
            <th class="py-3 px-4">Kode</th>
            <th class="py-3 px-4">Nama Shift</th>
            <th class="py-3 px-4">Jam Mulai</th>
            <th class="py-3 px-4">Jam Selesai</th>
            <th class="py-3 px-4">Total Jam</th>
            <th class="py-3 px-4 text-right">Aksi</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-slate-100 text-slate-700">
          {#each shifts as shift}
            <tr class="hover:bg-slate-50">
              <td class="py-3 px-4 font-mono font-bold text-brand-red">{shift.id}</td>
              <td class="py-3 px-4 font-bold text-slate-900">{shift.name}</td>
              <td class="py-3 px-4 font-mono font-bold text-slate-700 tabular-nums">{shift.start}</td>
              <td class="py-3 px-4 font-mono font-bold text-slate-700 tabular-nums">{shift.end}</td>
              <td class="py-3 px-4 text-slate-500 font-medium">{shift.totalHours}</td>
              <td class="py-3 px-4 text-right">
                <div class="flex items-center justify-end gap-1">
                  <button
                    type="button"
                    onclick={() => openEditShift(shift)}
                    aria-label="Edit Shift"
                    class="p-1 rounded text-slate-400 hover:text-brand-blue hover:bg-blue-50 cursor-pointer"
                    title="Edit Data Shift"
                  >
                    <Icon name="edit" class="text-[16px]" />
                  </button>
                  <button
                    type="button"
                    onclick={() => deleteShift(shift.id)}
                    aria-label="Hapus Shift"
                    class="p-1 rounded text-slate-400 hover:text-brand-red hover:bg-red-50 cursor-pointer"
                    title="Hapus Shift"
                  >
                    <Icon name="delete" class="text-[16px]" />
                  </button>
                </div>
              </td>
            </tr>
          {/each}
        </tbody>
      </table>
    </div>
  </div>
</div>

<!-- Modals -->
<AssignShiftModal
  bind:open={assignModalOpen}
  shiftId={activeShiftId}
  day={activeDay}
  onclose={() => assignModalOpen = false}
/>

<ShiftMasterModal
  bind:open={masterModalOpen}
  {editingShift}
  onclose={() => masterModalOpen = false}
/>
