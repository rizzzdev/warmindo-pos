<script lang="ts">
  import Modal from '$lib/components/molecules/modal.svelte';
  import Button from '$lib/components/atoms/button.svelte';

  interface Props {
    open: boolean;
    title: string;
    message: string;
    confirmText?: string;
    cancelText?: string;
    confirmVariant?: 'red' | 'green' | 'yellow' | 'slate';
    onconfirm: () => void;
    oncancel: () => void;
  }

  let {
    open = $bindable(false),
    title,
    message,
    confirmText = 'Ya, Lanjutkan',
    cancelText = 'Batal',
    confirmVariant = 'red',
    onconfirm,
    oncancel
  }: Props = $props();
</script>

<Modal {open} {title} onclose={oncancel} maxWidth="max-w-xs">
  <p class="text-xs text-slate-600 leading-relaxed">
    {message}
  </p>

  {#snippet footer()}
    <div class="flex items-center gap-2">
      <Button variant="outline" size="sm" class="flex-1" onclick={oncancel}>
        {cancelText}
      </Button>
      <Button variant={confirmVariant} size="sm" class="flex-1" onclick={onconfirm}>
        {confirmText}
      </Button>
    </div>
  {/snippet}
</Modal>
