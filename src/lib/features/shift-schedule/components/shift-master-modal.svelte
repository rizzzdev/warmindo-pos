<script lang="ts">
  import Modal from '$lib/components/molecules/modal.svelte';
  import Button from '$lib/components/atoms/button.svelte';
  import FormField from '$lib/components/molecules/form-field.svelte';
  import Input from '$lib/components/atoms/input.svelte';
  import { posDb } from '$lib/features/pos-db.svelte';
  import { toastStore } from '$lib/shared/stores';
  import type { MasterShift } from '$lib/features/pos-db.types';

  interface Props {
    open: boolean;
    editingShift?: MasterShift | null;
    onclose: () => void;
  }

  let { open = $bindable(false), editingShift = null, onclose }: Props = $props();

  let name = $state('');
  let start = $state('08:00');
  let end = $state('16:00');

  $effect(() => {
    if (open) {
      if (editingShift) {
        name = editingShift.name;
        start = editingShift.start;
        end = editingShift.end;
      } else {
        name = '';
        start = '08:00';
        end = '16:00';
      }
    }
  });

  async function handleSubmit(event: SubmitEvent) {
    event.preventDefault();
    if (!name.trim()) return;

    if (editingShift) {
      const found = posDb.shifts.find(shift => shift.id === editingShift.id);
      if (found) {
        found.name = name.trim();
        found.start = start;
        found.end = end;
        toastStore.success(`Data Shift ${name} diperbarui!`);
      }
    } else {
      await posDb.addShift({ name: name.trim(), startTime: start, endTime: end, totalHours: '8 Jam' });
      toastStore.success(`Shift ${name} berhasil ditambahkan!`);
    }

    onclose();
  }
</script>

<Modal
  {open}
  title={editingShift ? 'Edit Data Master Shift' : 'Tambah Jam Kerja Shift'}
  {onclose}
  maxWidth="max-w-xs"
>
  <form onsubmit={handleSubmit} class="space-y-3">
    <FormField label="Nama Shift:">
      <Input
        type="text"
        required
        placeholder="Cth: Shift 3 (Subuh)"
        bind:value={name}
      />
    </FormField>

    <div class="grid grid-cols-2 gap-2.5">
      <FormField label="Mulai:">
        <Input
          type="time"
          required
          bind:value={start}
          class="font-mono font-bold text-center"
        />
      </FormField>
      <FormField label="Selesai:">
        <Input
          type="time"
          required
          bind:value={end}
          class="font-mono font-bold text-center"
        />
      </FormField>
    </div>

    <div class="border-t border-slate-100 pt-3 flex items-center gap-2">
      <Button variant="outline" size="sm" class="w-1/3" onclick={onclose}>
        Batal
      </Button>
      <Button type="submit" variant="red" size="sm" class="w-2/3 shadow-card font-bold">
        {editingShift ? 'Simpan Perubahan' : 'Simpan Shift'}
      </Button>
    </div>
  </form>
</Modal>
