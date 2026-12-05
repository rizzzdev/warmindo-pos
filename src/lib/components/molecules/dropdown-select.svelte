<script module lang="ts">
  export type { DropdownOption } from './types';
</script>

<script lang="ts">
  import Icon from '$lib/components/atoms/icon.svelte';
  import type { DropdownOption } from './types';

  interface Props {
    options: (DropdownOption | string | number)[];
    value?: string | number | (string | number)[];
    multiple?: boolean;
    searchable?: boolean;
    placeholder?: string;
    searchPlaceholder?: string;
    disabled?: boolean;
    id?: string;
    class?: string;
    onchange?: (val: string | number | (string | number)[]) => void;
  }

  let {
    options = [],
    value = $bindable(),
    multiple = false,
    searchable,
    placeholder = 'Pilih opsi...',
    searchPlaceholder = 'Cari...',
    disabled = false,
    id,
    class: className = '',
    onchange
  }: Props = $props();

  let isOpen = $state(false);
  let searchQuery = $state('');
  let containerRef = $state<HTMLElement | null>(null);

  // Normalize options to DropdownOption[]
  const normalizedOptions = $derived<DropdownOption[]>(
    options.map(opt => {
      if (typeof opt === 'object' && opt !== null && 'value' in opt) {
        return opt as DropdownOption;
      }
      return {
        value: opt,
        label: String(opt)
      };
    })
  );

  // Auto-enable search if more than 10 options or explicitly searchable
  const isSearchable = $derived(
    searchable !== undefined ? searchable : normalizedOptions.length > 10
  );

  // Filtered options based on search query
  const filteredOptions = $derived<DropdownOption[]>(
    normalizedOptions.filter(opt => {
      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase().trim();
      return (
        opt.label.toLowerCase().includes(q) ||
        String(opt.value).toLowerCase().includes(q) ||
        (opt.subtitle && opt.subtitle.toLowerCase().includes(q))
      );
    })
  );

  // Helper to check if a value is selected
  function isSelected(val: string | number): boolean {
    if (multiple) {
      if (Array.isArray(value)) {
        return (value as (string | number)[]).includes(val);
      }
      return false;
    }
    return value === val;
  }

  const selectedOption = $derived.by(() => {
    if (!multiple && value !== undefined && value !== null) {
      return normalizedOptions.find(o => o.value === value) || null;
    }
    return null;
  });

  const selectedMultipleOptions = $derived.by(() => {
    if (multiple && Array.isArray(value)) {
      const arr = value as (string | number)[];
      return normalizedOptions.filter(o => arr.includes(o.value));
    }
    return [];
  });

  function toggleOpen() {
    if (disabled) return;
    isOpen = !isOpen;
    if (isOpen) {
      searchQuery = '';
    }
  }

  function handleSelect(opt: DropdownOption) {
    if (opt.disabled) return;

    if (multiple) {
      let currentArray = Array.isArray(value) ? [...(value as (string | number)[])] : [];
      if (currentArray.includes(opt.value)) {
        currentArray = currentArray.filter(v => v !== opt.value);
      } else {
        currentArray.push(opt.value);
      }
      value = currentArray;
      if (onchange) onchange(currentArray);
    } else {
      value = opt.value;
      isOpen = false;
      if (onchange) onchange(opt.value);
    }
  }

  function removeMultiItem(val: string | number, event: MouseEvent | KeyboardEvent) {
    event.stopPropagation();
    if (multiple && Array.isArray(value)) {
      const updated = (value as (string | number)[]).filter(v => v !== val);
      value = updated;
      if (onchange) onchange(updated);
    }
  }

  function selectAll() {
    if (!multiple) return;
    const allVals = normalizedOptions.filter(o => !o.disabled).map(o => o.value);
    value = allVals;
    if (onchange) onchange(allVals);
  }

  function clearAll(event?: MouseEvent) {
    if (event) event.stopPropagation();
    if (multiple) {
      value = [];
      if (onchange) onchange([]);
    } else {
      value = '';
      if (onchange) onchange('');
    }
  }

  function handleKeydown(event: KeyboardEvent) {
    if (event.key === 'Escape' && isOpen) {
      isOpen = false;
    }
  }

  function handleClickOutside(event: MouseEvent) {
    if (containerRef && !containerRef.contains(event.target as Node)) {
      isOpen = false;
    }
  }
</script>

<svelte:window onkeydown={handleKeydown} onclick={handleClickOutside} />

<div
  bind:this={containerRef}
  class="relative w-full text-left {className}"
  {id}
>
  <!-- Trigger Container -->
  <div
    role="button"
    tabindex={disabled ? -1 : 0}
    onclick={toggleOpen}
    onkeydown={(e) => (e.key === 'Enter' || e.key === ' ') && toggleOpen()}
    aria-haspopup="listbox"
    aria-expanded={isOpen}
    class="w-full min-h-[34px] px-2.5 py-1.5 bg-slate-50 hover:bg-slate-100/80 border border-slate-200 focus:border-brand-red focus:bg-white rounded-xl text-xs font-semibold text-slate-800 transition-all flex items-center justify-between gap-1.5 cursor-pointer select-none shadow-2xs {disabled ? 'bg-slate-100 text-slate-400 cursor-not-allowed opacity-60' : ''} {isOpen ? 'ring-2 ring-brand-red/20 border-brand-red bg-white' : ''}"
  >
    <div class="flex items-center gap-1.5 overflow-hidden flex-1 flex-wrap">
      {#if multiple}
        {#if selectedMultipleOptions.length === 0}
          <span class="text-slate-400 text-xs font-normal truncate">{placeholder}</span>
        {:else if selectedMultipleOptions.length <= 2}
          {#each selectedMultipleOptions as opt}
            <span class="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-white border border-slate-200 text-slate-800 text-[10px] font-bold shadow-2xs">
              {#if opt.icon}
                <Icon name={opt.icon} class="text-[12px] text-brand-red" />
              {/if}
              <span class="truncate max-w-[100px]">{opt.label}</span>
              <span
                role="button"
                tabindex="0"
                onclick={(e) => removeMultiItem(opt.value, e)}
                onkeydown={(e) => (e.key === 'Enter' || e.key === ' ') && removeMultiItem(opt.value, e)}
                class="hover:text-brand-red text-slate-400 cursor-pointer flex items-center"
                aria-label="Hapus item"
              >
                <Icon name="close" class="text-[10px]" />
              </span>
            </span>
          {/each}
        {:else}
          <span class="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-red-50 border border-red-200 text-brand-red text-[10px] font-bold">
            {selectedMultipleOptions.length} Dipilih
          </span>
          <span class="text-slate-600 text-xs truncate">
            {selectedMultipleOptions.slice(0, 2).map(o => o.label).join(', ')}...
          </span>
        {/if}
      {:else}
        {#if selectedOption}
          {#if selectedOption.icon}
            <Icon name={selectedOption.icon} class="text-[15px] text-brand-red shrink-0" />
          {/if}
          <span class="truncate font-semibold text-slate-900">{selectedOption.label}</span>
          {#if selectedOption.badge}
            <span class="px-1.5 py-0.2 rounded bg-slate-200 text-slate-700 text-[9px] font-bold shrink-0 ml-1">
              {selectedOption.badge}
            </span>
          {/if}
        {:else if value !== undefined && value !== null && value !== ''}
          <span class="truncate font-semibold text-slate-900">{value}</span>
        {:else}
          <span class="text-slate-400 text-xs font-normal truncate">{placeholder}</span>
        {/if}
      {/if}
    </div>

    <!-- Right Controls (Clear & Chevron) -->
    <div class="flex items-center gap-1 shrink-0 text-slate-400">
      {#if ((multiple && Array.isArray(value) && (value as (string | number)[]).length > 0) || (!multiple && value !== undefined && value !== null && value !== '')) && !disabled}
        <span
          role="button"
          tabindex="0"
          onclick={clearAll}
          onkeydown={(e) => (e.key === 'Enter' || e.key === ' ') && clearAll()}
          class="p-0.5 rounded hover:bg-slate-200 hover:text-slate-700 transition-colors cursor-pointer flex items-center"
          title="Kosongkan pilihan"
        >
          <Icon name="close" class="text-[12px]" />
        </span>
      {/if}
      <Icon
        name="expand_more"
        class="text-[16px] transition-transform duration-200 {isOpen ? 'rotate-180 text-brand-red' : 'text-slate-400'}"
      />
    </div>
  </div>

  <!-- Dropdown Floating Panel -->
  {#if isOpen}
    <div
      class="absolute left-0 right-0 top-full mt-1 bg-white border border-slate-200 rounded-xl shadow-elevated z-50 overflow-hidden flex flex-col max-h-64 animate-in fade-in zoom-in-95 duration-100"
    >
      <!-- Optional Search Bar (Auto if > 10 options) -->
      {#if isSearchable}
        <div class="p-2 border-b border-slate-100 bg-slate-50/70">
          <div class="relative flex items-center">
            <span class="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none flex items-center">
              <Icon name="search" class="text-[15px]" />
            </span>
            <input
              type="text"
              bind:value={searchQuery}
              placeholder={searchPlaceholder}
              class="w-full pl-8.5 pr-7 py-1 bg-white border border-slate-200 rounded-lg text-xs font-medium focus:outline-none focus:ring-1 focus:ring-brand-red focus:border-brand-red transition-all"
            />
            {#if searchQuery}
              <button
                type="button"
                onclick={() => searchQuery = ''}
                class="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                <Icon name="close" class="text-[12px]" />
              </button>
            {/if}
          </div>
        </div>
      {/if}

      <!-- Multi-select Helper Actions -->
      {#if multiple}
        <div class="px-2.5 py-1 bg-slate-50 border-b border-slate-100 flex items-center justify-between text-[10px] font-bold text-slate-500">
          <span>{selectedMultipleOptions.length} dari {normalizedOptions.length} dipilih</span>
          <div class="flex items-center gap-2">
            <button
              type="button"
              onclick={selectAll}
              class="text-brand-red hover:underline cursor-pointer"
            >
              Pilih Semua
            </button>
            <span>•</span>
            <button
              type="button"
              onclick={() => clearAll()}
              class="text-slate-500 hover:underline cursor-pointer"
            >
              Reset
            </button>
          </div>
        </div>
      {/if}

      <!-- Options List -->
      <div class="overflow-y-auto p-1 space-y-0.5 flex-1 no-scrollbar">
        {#if filteredOptions.length === 0}
          <div class="py-4 text-center text-xs text-slate-400">
            <Icon name="search_off" class="text-xl mb-1 text-slate-300 block mx-auto" />
            Tidak ada opsi yang cocok
          </div>
        {:else}
          {#each filteredOptions as opt}
            {@const selected = isSelected(opt.value)}
            <button
              type="button"
              onclick={() => handleSelect(opt)}
              disabled={opt.disabled}
              class="w-full px-2.5 py-1.5 rounded-lg text-xs flex items-center justify-between gap-2 transition-colors text-left cursor-pointer {selected ? 'bg-red-50 text-brand-red font-bold' : 'hover:bg-slate-50 text-slate-700'} {opt.disabled ? 'opacity-40 cursor-not-allowed' : ''}"
            >
              <div class="flex items-center gap-2 overflow-hidden flex-1">
                {#if multiple}
                  <span class="w-3.5 h-3.5 rounded border flex items-center justify-center shrink-0 transition-colors {selected ? 'bg-brand-red border-brand-red text-white' : 'border-slate-300 bg-white'}">
                    {#if selected}
                      <Icon name="check" class="text-[11px]" />
                    {/if}
                  </span>
                {/if}

                {#if opt.icon}
                  <Icon name={opt.icon} class="text-[16px] shrink-0 {selected ? 'text-brand-red' : 'text-slate-400'}" />
                {/if}

                <div class="truncate">
                  <div class="truncate leading-snug">{opt.label}</div>
                  {#if opt.subtitle}
                    <div class="text-[10px] text-slate-400 font-normal truncate">{opt.subtitle}</div>
                  {/if}
                </div>
              </div>

              {#if opt.badge}
                <span class="px-1.5 py-0.2 rounded text-[9px] font-bold shrink-0 {selected ? 'bg-brand-red text-white' : 'bg-slate-100 text-slate-600'}">
                  {opt.badge}
                </span>
              {:else if !multiple && selected}
                <Icon name="check" class="text-[14px] text-brand-red shrink-0" />
              {/if}
            </button>
          {/each}
        {/if}
      </div>
    </div>
  {/if}
</div>
