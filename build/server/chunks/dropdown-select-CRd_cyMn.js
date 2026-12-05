import { b as attr_class, g as stringify, l as attr, e as escape_html, k as ensure_array_like, m as bind_props, d as derived, F as FILENAME } from './index.js-CqOAbHPq.js';
import { I as Icon } from './icon-BayBWF83.js';
import { p as push_element, a as pop_element } from './dev-JjV5T70m.js';

Dropdown_select[FILENAME] = "src/lib/components/molecules/dropdown-select.svelte";
function Dropdown_select($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let {
        options = [],
        value = void 0,
        multiple = false,
        searchable,
        placeholder = "Pilih opsi...",
        searchPlaceholder = "Cari...",
        disabled = false,
        id,
        class: className = "",
        onchange
      } = $$props;
      let isOpen = false;
      const normalizedOptions = derived(() => options.map((opt) => {
        if (typeof opt === "object" && opt !== null && "value" in opt) {
          return opt;
        }
        return { value: opt, label: String(opt) };
      }));
      const selectedOption = derived(() => {
        if (!multiple && value !== void 0 && value !== null) {
          return normalizedOptions().find((o) => o.value === value) || null;
        }
        return null;
      });
      const selectedMultipleOptions = derived(() => {
        if (multiple && Array.isArray(value)) {
          const arr = value;
          return normalizedOptions().filter((o) => arr.includes(o.value));
        }
        return [];
      });
      $$renderer2.push(`<div${attr_class(`relative w-full text-left ${stringify(className)}`)}${attr("id", id)}>`);
      push_element($$renderer2, "div", 165, 0);
      $$renderer2.push(`<div role="button"${attr("tabindex", disabled ? -1 : 0)} aria-haspopup="listbox"${attr("aria-expanded", isOpen)}${attr_class(`w-full min-h-[34px] px-2.5 py-1.5 bg-slate-50 hover:bg-slate-100/80 border border-slate-200 focus:border-brand-red focus:bg-white rounded-xl text-xs font-semibold text-slate-800 transition-all flex items-center justify-between gap-1.5 cursor-pointer select-none shadow-2xs ${disabled ? "bg-slate-100 text-slate-400 cursor-not-allowed opacity-60" : ""} ${""}`)}>`);
      push_element($$renderer2, "div", 171, 2);
      $$renderer2.push(`<div class="flex items-center gap-1.5 overflow-hidden flex-1 flex-wrap">`);
      push_element($$renderer2, "div", 180, 4);
      if (multiple) {
        $$renderer2.push("<!--[0-->");
        if (selectedMultipleOptions().length === 0) {
          $$renderer2.push(`<!--[0--><span class="text-slate-400 text-xs font-normal truncate">`);
          push_element($$renderer2, "span", 183, 10);
          $$renderer2.push(`${escape_html(placeholder)}</span>`);
          pop_element();
        } else if (selectedMultipleOptions().length <= 2) {
          $$renderer2.push(`<!--[1--><!--[-->`);
          const each_array = ensure_array_like(selectedMultipleOptions());
          for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
            let opt = each_array[$$index];
            $$renderer2.push(`<span class="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-white border border-slate-200 text-slate-800 text-[10px] font-bold shadow-2xs">`);
            push_element($$renderer2, "span", 186, 12);
            if (opt.icon) {
              $$renderer2.push("<!--[0-->");
              Icon($$renderer2, { name: opt.icon, class: "text-[12px] text-brand-red" });
            } else {
              $$renderer2.push("<!--[-1-->");
            }
            $$renderer2.push(`<!--]--> <span class="truncate max-w-[100px]">`);
            push_element($$renderer2, "span", 190, 14);
            $$renderer2.push(`${escape_html(opt.label)}</span>`);
            pop_element();
            $$renderer2.push(` <span role="button" tabindex="0" class="hover:text-brand-red text-slate-400 cursor-pointer flex items-center" aria-label="Hapus item">`);
            push_element($$renderer2, "span", 191, 14);
            Icon($$renderer2, { name: "close", class: "text-[10px]" });
            $$renderer2.push(`<!----></span>`);
            pop_element();
            $$renderer2.push(`</span>`);
            pop_element();
          }
          $$renderer2.push(`<!--]-->`);
        } else {
          $$renderer2.push(`<!--[-1--><span class="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-red-50 border border-red-200 text-brand-red text-[10px] font-bold">`);
          push_element($$renderer2, "span", 204, 10);
          $$renderer2.push(`${escape_html(selectedMultipleOptions().length)} Dipilih</span>`);
          pop_element();
          $$renderer2.push(` <span class="text-slate-600 text-xs truncate">`);
          push_element($$renderer2, "span", 207, 10);
          $$renderer2.push(`${escape_html(selectedMultipleOptions().slice(0, 2).map((o) => o.label).join(", "))}...</span>`);
          pop_element();
        }
        $$renderer2.push(`<!--]-->`);
      } else {
        $$renderer2.push("<!--[-1-->");
        if (selectedOption()) {
          $$renderer2.push("<!--[0-->");
          if (selectedOption().icon) {
            $$renderer2.push("<!--[0-->");
            Icon($$renderer2, {
              name: selectedOption().icon,
              class: "text-[15px] text-brand-red shrink-0"
            });
          } else {
            $$renderer2.push("<!--[-1-->");
          }
          $$renderer2.push(`<!--]--> <span class="truncate font-semibold text-slate-900">`);
          push_element($$renderer2, "span", 216, 10);
          $$renderer2.push(`${escape_html(selectedOption().label)}</span>`);
          pop_element();
          $$renderer2.push(` `);
          if (selectedOption().badge) {
            $$renderer2.push(`<!--[0--><span class="px-1.5 py-0.2 rounded bg-slate-200 text-slate-700 text-[9px] font-bold shrink-0 ml-1">`);
            push_element($$renderer2, "span", 218, 12);
            $$renderer2.push(`${escape_html(selectedOption().badge)}</span>`);
            pop_element();
          } else {
            $$renderer2.push("<!--[-1-->");
          }
          $$renderer2.push(`<!--]-->`);
        } else if (value !== void 0 && value !== null && value !== "") {
          $$renderer2.push(`<!--[1--><span class="truncate font-semibold text-slate-900">`);
          push_element($$renderer2, "span", 223, 10);
          $$renderer2.push(`${escape_html(value)}</span>`);
          pop_element();
        } else {
          $$renderer2.push(`<!--[-1--><span class="text-slate-400 text-xs font-normal truncate">`);
          push_element($$renderer2, "span", 225, 10);
          $$renderer2.push(`${escape_html(placeholder)}</span>`);
          pop_element();
        }
        $$renderer2.push(`<!--]-->`);
      }
      $$renderer2.push(`<!--]--></div>`);
      pop_element();
      $$renderer2.push(` <div class="flex items-center gap-1 shrink-0 text-slate-400">`);
      push_element($$renderer2, "div", 231, 4);
      if ((multiple && Array.isArray(value) && value.length > 0 || !multiple && value !== void 0 && value !== null && value !== "") && !disabled) {
        $$renderer2.push(`<!--[0--><span role="button" tabindex="0" class="p-0.5 rounded hover:bg-slate-200 hover:text-slate-700 transition-colors cursor-pointer flex items-center" title="Kosongkan pilihan">`);
        push_element($$renderer2, "span", 233, 8);
        Icon($$renderer2, { name: "close", class: "text-[12px]" });
        $$renderer2.push(`<!----></span>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> `);
      Icon($$renderer2, {
        name: "expand_more",
        class: `text-[16px] transition-transform duration-200 ${"text-slate-400"}`
      });
      $$renderer2.push(`<!----></div>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` `);
      {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--></div>`);
      pop_element();
      bind_props($$props, { value });
    },
    Dropdown_select
  );
}
Dropdown_select.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};

export { Dropdown_select as D };
//# sourceMappingURL=dropdown-select-CRd_cyMn.js.map
