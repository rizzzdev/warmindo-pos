<script lang="ts">
  interface Props {
    status: string;
    class?: string;
  }

  let { status, class: className = '' }: Props = $props();

  const getBadgeStyle = (val: string): string => {
    const s = val.toLowerCase();
    if (s === 'aman' || s === 'aktif' || s === 'tersedia' || s === 'pemasukan' || s === 'tunai' || s === 'cashier') {
      return 'bg-emerald-100 text-emerald-800 border-emerald-200';
    }
    if (s === 'menipis' || s === 'sedang dimasak' || s === 'cooker') {
      return 'bg-amber-100 text-amber-900 border-amber-200';
    }
    if (s === 'kritis' || s === 'habis' || s === 'sold_out' || s === 'pengeluaran' || s === 'owner') {
      return 'bg-red-100 text-brand-red border-red-200';
    }
    if (s === 'qris' || s === 'transfer') {
      return 'bg-sky-100 text-sky-800 border-sky-200';
    }
    return 'bg-slate-100 text-slate-700 border-slate-200';
  };
</script>

<span class="inline-flex items-center gap-0.5 px-2 py-0.5 rounded text-[9px] font-bold border {getBadgeStyle(status)} {className}">
  {status}
</span>
