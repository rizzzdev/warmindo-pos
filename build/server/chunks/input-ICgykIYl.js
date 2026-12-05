import { b as attr_class, g as stringify, l as attr, e as escape_html, m as bind_props, F as FILENAME } from './index.js-CqOAbHPq.js';
import { p as push_element, a as pop_element } from './dev-JjV5T70m.js';
import { I as Icon } from './icon-BayBWF83.js';

Form_field[FILENAME] = "src/lib/components/molecules/form-field.svelte";
function Form_field($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let {
        label,
        forId,
        actionText,
        onaction,
        hint,
        error,
        class: className = "",
        children
      } = $$props;
      $$renderer2.push(`<div${attr_class(`space-y-1 ${stringify(className)}`)}>`);
      push_element($$renderer2, "div", 27, 0);
      $$renderer2.push(`<div class="flex items-center justify-between">`);
      push_element($$renderer2, "div", 28, 2);
      $$renderer2.push(`<label${attr("for", forId)} class="block text-xs font-bold text-slate-700">`);
      push_element($$renderer2, "label", 29, 4);
      $$renderer2.push(`${escape_html(label)}</label>`);
      pop_element();
      $$renderer2.push(` `);
      if (actionText && onaction) {
        $$renderer2.push(`<!--[0--><button type="button" class="text-[11px] font-bold text-brand-red hover:underline cursor-pointer">`);
        push_element($$renderer2, "button", 33, 6);
        $$renderer2.push(`${escape_html(actionText)}</button>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--></div>`);
      pop_element();
      $$renderer2.push(` `);
      if (children) {
        $$renderer2.push("<!--[0-->");
        children($$renderer2);
        $$renderer2.push(`<!---->`);
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> `);
      if (hint) {
        $$renderer2.push(`<!--[0--><p class="text-[10px] text-slate-400 font-medium">`);
        push_element($$renderer2, "p", 48, 4);
        $$renderer2.push(`${escape_html(hint)}</p>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> `);
      if (error) {
        $$renderer2.push(`<!--[0--><p class="text-[11px] text-brand-red font-bold">`);
        push_element($$renderer2, "p", 52, 4);
        $$renderer2.push(`${escape_html(error)}</p>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--></div>`);
      pop_element();
    },
    Form_field
  );
}
Form_field.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};
Input[FILENAME] = "src/lib/components/atoms/input.svelte";
function Input($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let {
        id,
        type = "text",
        value = "",
        placeholder = "",
        required = false,
        disabled = false,
        icon,
        prefix,
        class: className = "",
        min,
        max,
        oninput,
        onkeyup,
        onfocus
      } = $$props;
      $$renderer2.push(`<div class="relative w-full flex items-center">`);
      push_element($$renderer2, "div", 39, 0);
      if (icon) {
        $$renderer2.push(`<!--[0--><span class="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 flex items-center justify-center pointer-events-none select-none">`);
        push_element($$renderer2, "span", 41, 4);
        Icon($$renderer2, { name: icon, class: "text-[17px] leading-none" });
        $$renderer2.push(`<!----></span>`);
        pop_element();
      } else if (prefix) {
        $$renderer2.push(`<!--[1--><span class="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400 pointer-events-none leading-none select-none">`);
        push_element($$renderer2, "span", 45, 4);
        $$renderer2.push(`${escape_html(prefix)}</span>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> <input${attr("id", id)}${attr("type", type)}${attr("value", value)}${attr("placeholder", placeholder)}${attr("required", required, true)}${attr("disabled", disabled, true)}${attr("min", min)}${attr("max", max)}${attr_class(`w-full py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-brand-red focus:bg-white transition-all disabled:bg-slate-100 disabled:text-slate-400 ${icon ? "pl-10 pr-3" : prefix ? "pl-10 pr-3" : "px-3"} ${stringify(className)}`)}/>`);
      push_element($$renderer2, "input", 50, 2);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      bind_props($$props, { value });
    },
    Input
  );
}
Input.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};

export { Form_field as F, Input as I };
//# sourceMappingURL=input-ICgykIYl.js.map
