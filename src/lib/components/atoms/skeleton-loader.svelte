<script lang="ts">
  interface Props {
    lines?: number;
    height?: string;
    class?: string;
  }

  let { lines = 1, height = 'h-4', class: className = '' }: Props = $props();
</script>

<div class="space-y-2 w-full animate-pulse {className}">
  {#each Array(lines) as _, idx}
    <div class="bg-slate-200 rounded-lg {height} {idx === lines - 1 && lines > 1 ? 'w-3/4' : 'w-full'}"></div>
  {/each}
</div>
