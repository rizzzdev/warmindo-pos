<script lang="ts">
  import Modal from '$lib/components/molecules/modal.svelte';
  import Button from '$lib/components/atoms/button.svelte';
  import FormField from '$lib/components/molecules/form-field.svelte';
  import Input from '$lib/components/atoms/input.svelte';
  import DropdownSelect, { type DropdownOption } from '$lib/components/molecules/dropdown-select.svelte';
  import { posDb } from '$lib/features/pos-db.svelte';
  import { toastStore } from '$lib/shared/stores';
  import type { AppUserRole } from '$lib/shared/types';
  import type { PosUser } from '$lib/features/pos-db.types';

  interface Props {
    open: boolean;
    editingUser?: PosUser | null;
    onclose: () => void;
  }

  let { open = $bindable(false), editingUser = null, onclose }: Props = $props();

  let selectedRoles = $state<string[]>(['cashier']);
  let name = $state('');
  let username = $state('');
  let pin = $state('');
  let shift = $state('Shift 1 (Pagi 08:00 - 16:00)');
  let status = $state('Aktif');

  const roleDropdownOptions: DropdownOption[] = [
    { value: 'owner', label: '👑 Owner (Pemilik & Manajer)', icon: 'admin_panel_settings', badge: 'Full Access' },
    { value: 'cashier', label: '👨‍💼 Kasir (Point of Sale)', icon: 'point_of_sale', badge: 'Front' },
    { value: 'cooker', label: '🍳 Cooker (Dapur & KDS)', icon: 'skillet', badge: 'Kitchen' }
  ];

  const shiftOptions: DropdownOption[] = [
    { value: 'Semua Shift', label: 'Semua Shift (Owner / Fleksibel)', icon: 'schedule' },
    { value: 'Shift 1 (Pagi 08:00 - 16:00)', label: 'Shift 1 (Pagi 08:00 - 16:00)', icon: 'wb_sunny' },
    { value: 'Shift 2 (Malam 16:00 - 24:00)', label: 'Shift 2 (Malam 16:00 - 24:00)', icon: 'bedtime' }
  ];

  const statusOptions: DropdownOption[] = [
    { value: 'Aktif', label: 'Aktif (Bisa Login)', icon: 'check_circle' },
    { value: 'Nonaktif', label: 'Nonaktif (Dibekukan)', icon: 'block' }
  ];

  $effect(() => {
    if (open) {
      if (editingUser) {
        selectedRoles = [...editingUser.roles];
        name = editingUser.name;
        username = editingUser.username;
        pin = editingUser.pin || '';
        shift = editingUser.shift;
        status = editingUser.status || 'Aktif';
      } else {
        selectedRoles = ['cashier'];
        name = '';
        username = '';
        pin = '1234';
        shift = 'Shift 1 (Pagi 08:00 - 16:00)';
        status = 'Aktif';
      }
    }
  });

  async function handleSubmit(event: SubmitEvent) {
    event.preventDefault();

    if (selectedRoles.length === 0) {
      toastStore.error('Silakan pilih minimal 1 role untuk akun ini!');
      return;
    }

    const cleanUsername = username.trim().toLowerCase();
    const rolesTyped = selectedRoles as AppUserRole[];

    if (editingUser) {
      // Check username duplicate against other users
      const duplicate = posDb.users.some(u => u.id !== editingUser?.id && u.username.toLowerCase() === cleanUsername);
      if (duplicate) {
        toastStore.error('Username ini sudah digunakan akun lain!');
        return;
      }

      const found = posDb.users.find(u => u.id === editingUser?.id);
      if (found) {
        found.name = name.trim();
        found.username = cleanUsername;
        found.roles = rolesTyped;
        found.shift = shift;
        found.status = status;
        if (pin.trim()) {
          found.pin = pin.trim();
        }
        await posDb.updateUser(editingUser.id, { fullName: name.trim(), currentShift: shift });
        toastStore.success(`Akun ${name} berhasil diperbarui!`);
      }
    } else {
      if (posDb.users.some(u => u.username.toLowerCase() === cleanUsername)) {
        toastStore.error('Username ini sudah digunakan!');
        return;
      }

      const newId = `U${String(posDb.users.length + 1).padStart(2, '0')}`;
      const newUser: PosUser = {
        id: newId,
        username: cleanUsername,
        pin: pin.trim() || '1234',
        name: name.trim(),
        roles: rolesTyped,
        shift,
        status
      };

      await posDb.addUser({ username: cleanUsername, fullName: name.trim(), pin: pin.trim() || '1234', role: rolesTyped[0] as 'owner' | 'cashier' | 'cook', currentShift: shift });
      toastStore.success(`Akun ${name} berhasil didaftarkan!`);
    }

    onclose();
  }
</script>

<Modal
  {open}
  title={editingUser ? 'Edit Data Akun Pengguna' : 'Tambah Akun Pengguna Baru'}
  {onclose}
  maxWidth="max-w-md"
>
  <form onsubmit={handleSubmit} class="space-y-3">
    <!-- Hak Akses (Reusable Dropdown Multi-Select) -->
    <div>
      <label for="user-roles-select" class="block text-[11px] font-bold text-slate-700 mb-1">
        Pilih Hak Akses Peran (Multi-Role):
      </label>
      <DropdownSelect
        id="user-roles-select"
        options={roleDropdownOptions}
        bind:value={selectedRoles}
        multiple={true}
        placeholder="Pilih satu atau beberapa role..."
      />
    </div>

    <FormField label="Nama Lengkap:">
      <Input
        type="text"
        required
        placeholder="Cth: Budi Santoso"
        bind:value={name}
      />
    </FormField>

    <div class="grid grid-cols-2 gap-2.5">
      <FormField label="Username Login:">
        <Input
          type="text"
          required
          placeholder="budi1"
          bind:value={username}
          class="font-mono"
        />
      </FormField>
      <FormField label="PIN Akses (4-8 Angka):">
        <Input
          type="password"
          required={!editingUser}
          placeholder={editingUser ? 'Biarkan jika tidak diubah' : '1234'}
          bind:value={pin}
          class="font-mono"
        />
      </FormField>
    </div>

    <div class="grid grid-cols-2 gap-2.5">
      <FormField label="Shift Pokok:">
        <DropdownSelect
          id="user-shift-select"
          options={shiftOptions}
          bind:value={shift}
          placeholder="Pilih Shift Pokok..."
        />
      </FormField>

      <FormField label="Status Akun:">
        <DropdownSelect
          id="user-status-select"
          options={statusOptions}
          bind:value={status}
          placeholder="Pilih status..."
        />
      </FormField>
    </div>

    <div class="border-t border-slate-100 pt-3 flex items-center gap-2">
      <Button variant="outline" size="sm" class="w-1/3" onclick={onclose}>
        Batal
      </Button>
      <Button type="submit" variant="green" size="sm" icon="save" class="w-2/3 shadow-card font-bold">
        {editingUser ? 'Simpan Perubahan' : 'Simpan Akun Baru'}
      </Button>
    </div>
  </form>
</Modal>
