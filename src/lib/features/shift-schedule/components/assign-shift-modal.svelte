<script lang="ts">
  import Modal from '$lib/components/molecules/modal.svelte';
  import Button from '$lib/components/atoms/button.svelte';
  import Icon from '$lib/components/atoms/icon.svelte';
  import DropdownSelect from '$lib/components/molecules/dropdown-select.svelte';
  import type { DropdownOption } from '$lib/components/molecules/types';
  import { posDb } from '$lib/features/pos-db.svelte';
  import { toastStore } from '$lib/shared/stores';
  import type { AppUserRole } from '$lib/shared/types';

  interface Props {
    open: boolean;
    shiftId: string;
    day: string;
    onclose: () => void;
  }

  let { open = $bindable(false), shiftId, day, onclose }: Props = $props();

  interface CrewAssignmentRow {
    userId: string;
    role: AppUserRole;
  }

  let crewRows = $state<CrewAssignmentRow[]>([]);

  const currentShift = $derived(posDb.shifts.find(shiftItem => shiftItem.id === shiftId));
  const allUsers = $derived(posDb.users);

  const userDropdownOptions = $derived<DropdownOption[]>(
    allUsers.map(user => ({
      value: user.id,
      label: user.name,
      icon: user.roles.includes('cashier') ? 'point_of_sale' : (user.roles.includes('cooker') ? 'skillet' : 'admin_panel_settings'),
      badge: user.username,
      subtitle: user.roles.map(role => role === 'owner' ? 'Owner' : (role === 'cashier' ? 'Kasir' : 'Cooker')).join(', ')
    }))
  );

  const roleDutyOptions: DropdownOption[] = [
    { value: 'cashier', label: '👨‍💼 Kasir (Point of Sale)', icon: 'point_of_sale', badge: 'Front Desk' },
    { value: 'cooker', label: '🍳 Cooker (Dapur & KDS)', icon: 'skillet', badge: 'Kitchen' },
    { value: 'owner', label: '👑 Owner / Supervisor Jaga', icon: 'admin_panel_settings', badge: 'Leader' }
  ];

  $effect(() => {
    if (open && shiftId && day) {
      const assigned = posDb.weeklyRoster[shiftId]?.[day] || [];
      if (assigned.length > 0) {
        crewRows = assigned.map(userId => {
          const user = allUsers.find(account => account.id === userId);
          const defaultRole: AppUserRole = user?.roles.includes('cashier')
            ? 'cashier'
            : (user?.roles.includes('cooker') ? 'cooker' : 'owner');
          return { userId, role: defaultRole };
        });
      } else {
        const defaultUser = allUsers[0]?.id || 'U01';
        crewRows = [{ userId: defaultUser, role: 'cashier' }];
      }
    }
  });

  function addCrewRow() {
    // Pick an unused user if possible
    const usedIds = crewRows.map(row => row.userId);
    const unusedUser = allUsers.find(user => !usedIds.includes(user.id));
    const nextUserId = unusedUser ? unusedUser.id : (allUsers[0]?.id || 'U01');
    const user = allUsers.find(account => account.id === nextUserId);
    const defaultRole: AppUserRole = user?.roles.includes('cooker') ? 'cooker' : 'cashier';
    
    crewRows.push({
      userId: nextUserId,
      role: defaultRole
    });
  }

  function removeCrewRow(indexToRemove: number) {
    crewRows = crewRows.filter((_, index) => index !== indexToRemove);
  }

  async function handleSave() {
    if (!shiftId || !day) return;

    if (!posDb.weeklyRoster[shiftId]) {
      posDb.weeklyRoster[shiftId] = {};
    }

    // Filter unique valid user IDs
    const uniqueUserIds = Array.from(new Set(crewRows.filter(row => row.userId).map(row => row.userId)));
    await posDb.updateRoster(shiftId, day, uniqueUserIds);

    toastStore.success(`Penugasan ${day} diperbarui! (${uniqueUserIds.length} kru bertugas)`);
    onclose();
  }
</script>

<Modal
  {open}
  title={currentShift ? `${currentShift.name} (${currentShift.start} - ${currentShift.end})` : 'Penugasan Shift'}
  subtitle="Hari {day} • Penugasan Kru & Peran Tugas"
  {onclose}
  maxWidth="max-w-lg"
>
  <div class="py-2 space-y-3.5">
    <!-- Header Section -->
    <div class="flex items-center justify-between">
      <div>
        <span class="text-xs font-bold text-slate-800">
          Daftar Kru Bertugas ({crewRows.length} orang):
        </span>
        <p class="text-[11px] text-slate-400">
          Tentukan staf dan peran yang dijalankan pada slot shift ini.
        </p>
      </div>
      <button
        type="button"
        onclick={addCrewRow}
        class="px-3 py-1.5 rounded-lg bg-brand-red text-white text-xs font-bold flex items-center gap-1 cursor-pointer shadow-subtle hover:bg-brand-redHover transition-colors shrink-0"
      >
        <Icon name="person_add" class="text-[15px]" /> + Tambah Kru
      </button>
    </div>

    <!-- Crew Cards Stack (Vertical flex-col per crew) -->
    <div class="space-y-3 max-h-[380px] overflow-y-auto no-scrollbar pr-0.5">
      {#if crewRows.length === 0}
        <div class="bg-slate-50 border border-slate-200 rounded-xl p-6 text-center text-xs text-slate-400">
          <Icon name="person_off" class="text-2xl text-slate-300 mb-1" />
          <p>Belum ada kru yang ditugaskan pada slot shift ini.</p>
          <button
            type="button"
            onclick={addCrewRow}
            class="mt-2 text-xs font-bold text-brand-red hover:underline cursor-pointer"
          >
            + Tambah Kru Pertama
          </button>
        </div>
      {:else}
        {#each crewRows as row, index}
          <div class="bg-slate-50/70 p-3.5 rounded-xl border border-slate-200 flex flex-col gap-3 transition-all hover:border-slate-300">
            <!-- Card Header -->
            <div class="flex items-center justify-between border-b border-slate-200/70 pb-2">
              <div class="flex items-center gap-2">
                <div class="w-5 h-5 rounded-md bg-brand-red text-white text-[11px] font-extrabold flex items-center justify-center">
                  {index + 1}
                </div>
                <span class="text-xs font-bold text-slate-800">
                  Petugas / Kru #{index + 1}
                </span>
              </div>

              {#if crewRows.length > 1}
                <button
                  type="button"
                  onclick={() => removeCrewRow(index)}
                  class="flex items-center gap-1 text-[11px] font-bold text-slate-400 hover:text-brand-red px-1.5 py-0.5 rounded hover:bg-red-50 transition-colors cursor-pointer"
                  title="Hapus baris kru ini"
                >
                  <Icon name="delete" class="text-[14px]" /> Hapus
                </button>
              {/if}
            </div>

            <!-- Field 1: Dropdown Kru / Staf -->
            <div class="flex flex-col gap-1">
              <label for="shift-crew-{index}" class="text-[11px] font-bold text-slate-700">
                Nama Staf / Petugas:
              </label>
              <DropdownSelect
                id="shift-crew-{index}"
                options={userDropdownOptions}
                bind:value={row.userId}
                placeholder="Pilih nama staf..."
                searchPlaceholder="Cari nama atau username..."
              />
            </div>

            <!-- Field 2: Dropdown Peran Tugas -->
            <div class="flex flex-col gap-1">
              <label for="shift-role-{index}" class="text-[11px] font-bold text-slate-700">
                Tugas / Peran di Shift Ini:
              </label>
              <DropdownSelect
                id="shift-role-{index}"
                options={roleDutyOptions}
                bind:value={row.role}
                placeholder="Pilih peran tugas..."
              />
            </div>
          </div>
        {/each}
      {/if}
    </div>

    <!-- Quick Helper Tip -->
    <div class="p-2.5 rounded-xl bg-amber-50/70 border border-amber-200 text-[11px] text-amber-900 flex items-start gap-2">
      <Icon name="info" class="text-[16px] text-brand-yellow shrink-0 mt-0.5" />
      <span>
        Setiap kru akan dicatat secara spesifik untuk slot shift ini beserta peran tugasnya di dapur atau kasir.
      </span>
    </div>
  </div>

  {#snippet footer()}
    <div class="flex items-center gap-2">
      <Button variant="outline" size="sm" class="w-1/3" onclick={onclose}>
        Batal
      </Button>
      <Button variant="red" size="sm" icon="check" class="w-2/3 shadow-card font-bold" onclick={handleSave}>
        Simpan Penugasan ({crewRows.length} Kru)
      </Button>
    </div>
  {/snippet}
</Modal>
