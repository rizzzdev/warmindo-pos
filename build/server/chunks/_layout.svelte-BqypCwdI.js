import { b as attr_class, e as escape_html, d as derived, F as FILENAME } from './index.js-CqOAbHPq.js';
import { p as push_element, a as pop_element } from './dev-JjV5T70m.js';
import { I as Icon } from './icon-BayBWF83.js';
import { t as toastStore } from './toast.store.svelte-BMol59kN.js';
import './auth.store.svelte-BrWShx9m.js';
import './pos-db.svelte-Bd6WnviW.js';
import './client-Bdncrg2f.js';
import 'uuidv7';
import './ingredient.domain-BqtC3Vp8.js';

Toast_container[FILENAME] = "src/lib/components/organisms/toast-container.svelte";
function Toast_container($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      const visible = derived(() => toastStore.visible);
      const message = derived(() => toastStore.message);
      const icon = derived(() => toastStore.icon);
      const type = derived(() => toastStore.type);
      const iconColor = derived(() => type() === "error" ? "text-brand-red" : type() === "info" ? "text-brand-blue" : "text-brand-green");
      $$renderer2.push(`<div${attr_class(`fixed bottom-5 right-5 bg-slate-900 text-white px-3.5 py-2.5 rounded-xl shadow-elevated flex items-center gap-2.5 z-50 transition-all duration-300 text-xs border border-slate-700 pointer-events-none ${visible() ? "translate-y-0 opacity-100" : "translate-y-24 opacity-0"}`)} role="status" aria-live="polite">`);
      push_element($$renderer2, "div", 15, 0);
      Icon($$renderer2, { name: icon(), class: `${iconColor()} text-base` });
      $$renderer2.push(`<!----> <span class="font-medium">`);
      push_element($$renderer2, "span", 21, 2);
      $$renderer2.push(`${escape_html(message())}</span>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
    },
    Toast_container
  );
}
Toast_container.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};
_layout[FILENAME] = "src/routes/+layout.svelte";
function _layout($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let { children } = $$props;
      $$renderer2.push(`<div class="h-full flex flex-col font-sans text-slate-800 antialiased selection:bg-brand-red selection:text-white bg-slate-100/70">`);
      push_element($$renderer2, "div", 20, 0);
      if (children) {
        $$renderer2.push("<!--[0-->");
        children($$renderer2);
        $$renderer2.push(`<!---->`);
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> `);
      Toast_container($$renderer2);
      $$renderer2.push(`<!----></div>`);
      pop_element();
    },
    _layout
  );
}
_layout.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};

export { _layout as default };
//# sourceMappingURL=_layout.svelte-BqypCwdI.js.map
