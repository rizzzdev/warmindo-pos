import { b as attr_class, g as stringify, e as escape_html, F as FILENAME } from './index.js-CqOAbHPq.js';
import { I as Icon } from './icon-BayBWF83.js';
import { p as push_element, a as pop_element } from './dev-JjV5T70m.js';

Modal[FILENAME] = "src/lib/components/molecules/modal.svelte";
function Modal($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let {
        open = false,
        title,
        subtitle,
        icon,
        maxWidth = "max-w-sm",
        onclose,
        children,
        footer
      } = $$props;
      if (open) {
        $$renderer2.push(`<!--[0--><div class="fixed inset-0 bg-slate-900/40 backdrop-blur-xs z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true">`);
        push_element($$renderer2, "div", 37, 2);
        $$renderer2.push(`<div${attr_class(`bg-white rounded-2xl w-full p-5 shadow-modal border border-slate-200 ${stringify(maxWidth)} max-h-[90vh] overflow-y-auto no-scrollbar`)}>`);
        push_element($$renderer2, "div", 42, 4);
        $$renderer2.push(`<div class="flex items-center justify-between border-b border-slate-100 pb-3">`);
        push_element($$renderer2, "div", 45, 6);
        $$renderer2.push(`<div class="flex items-center gap-2">`);
        push_element($$renderer2, "div", 46, 8);
        if (icon) {
          $$renderer2.push("<!--[0-->");
          Icon($$renderer2, { name: icon, class: "text-brand-red text-lg" });
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]--> <div>`);
        push_element($$renderer2, "div", 50, 10);
        if (subtitle) {
          $$renderer2.push(`<!--[0--><span class="text-[10px] uppercase font-extrabold text-brand-red tracking-wider block">`);
          push_element($$renderer2, "span", 52, 14);
          $$renderer2.push(`${escape_html(subtitle)}</span>`);
          pop_element();
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]--> <h3 class="text-sm font-bold text-slate-900 leading-tight">`);
        push_element($$renderer2, "h3", 56, 12);
        $$renderer2.push(`${escape_html(title)}</h3>`);
        pop_element();
        $$renderer2.push(`</div>`);
        pop_element();
        $$renderer2.push(`</div>`);
        pop_element();
        $$renderer2.push(` <button type="button" aria-label="Tutup Dialog" class="w-7 h-7 rounded-lg bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-500 cursor-pointer transition-colors">`);
        push_element($$renderer2, "button", 61, 8);
        Icon($$renderer2, { name: "close", class: "text-[16px]" });
        $$renderer2.push(`<!----></button>`);
        pop_element();
        $$renderer2.push(`</div>`);
        pop_element();
        $$renderer2.push(` <div class="py-3">`);
        push_element($$renderer2, "div", 71, 6);
        if (children) {
          $$renderer2.push("<!--[0-->");
          children($$renderer2);
          $$renderer2.push(`<!---->`);
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]--></div>`);
        pop_element();
        $$renderer2.push(` `);
        if (footer) {
          $$renderer2.push(`<!--[0--><div class="border-t border-slate-100 pt-3">`);
          push_element($$renderer2, "div", 78, 8);
          footer($$renderer2);
          $$renderer2.push(`<!----></div>`);
          pop_element();
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]--></div>`);
        pop_element();
        $$renderer2.push(`</div>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]-->`);
    },
    Modal
  );
}
Modal.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};

export { Modal as M };
//# sourceMappingURL=modal-C3C2HU5l.js.map
