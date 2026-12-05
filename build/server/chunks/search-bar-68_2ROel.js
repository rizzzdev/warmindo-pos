import { b as attr_class, g as stringify, l as attr, m as bind_props, F as FILENAME } from './index.js-CqOAbHPq.js';
import { I as Icon } from './icon-BayBWF83.js';
import { p as push_element, a as pop_element } from './dev-JjV5T70m.js';

Search_bar[FILENAME] = "src/lib/components/molecules/search-bar.svelte";
function Search_bar($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let {
        id = "search-bar-input",
        placeholder = "Cari... (Tekan /)",
        value = "",
        class: className = "",
        oninput,
        onkeyup
      } = $$props;
      $$renderer2.push(`<div${attr_class(`relative w-full flex items-center ${stringify(className)}`)}>`);
      push_element($$renderer2, "div", 23, 0);
      $$renderer2.push(`<span class="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 flex items-center justify-center pointer-events-none">`);
      push_element($$renderer2, "span", 24, 2);
      Icon($$renderer2, {
        name: "search",
        class: "text-[17px] leading-none select-none"
      });
      $$renderer2.push(`<!----></span>`);
      pop_element();
      $$renderer2.push(` <input${attr("id", id)} type="text"${attr("value", value)}${attr("placeholder", placeholder)} class="w-full pl-9.5 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-brand-red focus:bg-white transition-all"/>`);
      push_element($$renderer2, "input", 27, 2);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      bind_props($$props, { value });
    },
    Search_bar
  );
}
Search_bar.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};

export { Search_bar as S };
//# sourceMappingURL=search-bar-68_2ROel.js.map
