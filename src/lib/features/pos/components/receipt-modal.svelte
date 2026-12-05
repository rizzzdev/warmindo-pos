<script lang="ts">
  import Modal from '$lib/components/molecules/modal.svelte';
  import Button from '$lib/components/atoms/button.svelte';
  import ThermalReceipt from '$lib/components/molecules/thermal-receipt.svelte';
  import { posStore } from '../stores/pos.store.svelte';
  import { posDb } from '$lib/features/pos-db.svelte';

  function handlePrint() {
    if (typeof window !== 'undefined') {
      window.print();
    }
  }
</script>

<Modal
  open={posStore.receiptModalOpen}
  title="Preview Struk Thermal"
  icon="receipt"
  onclose={() => posStore.closeReceiptModal()}
  maxWidth="max-w-xs"
>
  <ThermalReceipt
    storeProfile={posDb.storeProfile}
    transaction={posStore.lastTransaction}
    givenAmount={posStore.lastGivenAmount}
    changeAmount={posStore.lastChangeAmount}
  />

  {#snippet footer()}
    <div class="flex items-center gap-2">
      <Button
        variant="slate"
        size="sm"
        icon="print"
        class="flex-1 py-2 font-bold"
        onclick={handlePrint}
      >
        Cetak Struk
      </Button>
      <Button
        variant="red"
        size="sm"
        icon="check"
        class="flex-1 py-2 font-bold shadow-card"
        onclick={() => posStore.closeReceiptModal()}
      >
        Nota Baru
      </Button>
    </div>
  {/snippet}
</Modal>
