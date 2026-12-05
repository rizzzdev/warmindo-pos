<script lang="ts">
  interface Props {
    name: string;
    fill?: boolean;
    class?: string;
    size?: string;
  }

  let { name, fill = false, class: className = '', size = '' }: Props = $props();
</script>

<span 
  class="material-symbols-outlined {fill ? 'fill' : ''} {size} {className}" 
  aria-hidden="true"
>
  {name}
</span>
