import { l as attr, b as attr_class, g as stringify, F as FILENAME } from './index.js-CqOAbHPq.js';
import { I as Icon } from './icon-BayBWF83.js';
import { p as push_element, a as pop_element } from './dev-JjV5T70m.js';

Button[FILENAME] = "src/lib/components/atoms/button.svelte";
function Button($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let {
        variant = "red",
        size = "md",
        type = "button",
        disabled = false,
        loading = false,
        icon,
        class: className = "",
        onclick,
        children
      } = $$props;
      const variantStyles = {
        red: "bg-brand-red hover:bg-brand-redHover text-white shadow-card disabled:bg-slate-200 disabled:text-slate-400",
        green: "bg-brand-green hover:bg-brand-greenHover text-white shadow-card disabled:bg-slate-200 disabled:text-slate-400",
        yellow: "bg-brand-yellow hover:bg-amber-700 text-white shadow-card disabled:bg-slate-200 disabled:text-slate-400",
        slate: "bg-slate-900 hover:bg-slate-800 text-white shadow-card disabled:bg-slate-200 disabled:text-slate-400",
        outline: "bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 shadow-subtle",
        ghost: "bg-transparent hover:bg-slate-100 text-slate-700",
        "danger-light": "bg-red-50 hover:bg-brand-red hover:text-white text-brand-red border border-red-200 hover:border-brand-red"
      };
      const sizeStyles = {
        sm: "py-1 px-2.5 text-xs rounded-lg gap-1",
        md: "py-2 px-3.5 text-xs rounded-xl gap-1.5 font-bold",
        lg: "py-3 px-4 text-sm rounded-xl gap-2 font-bold"
      };
      $$renderer2.push(`<button${attr("type", type)}${attr("disabled", disabled || loading, true)}${attr_class(`inline-flex items-center justify-center transition-all cursor-pointer disabled:cursor-not-allowed select-none ${stringify(variantStyles[variant])} ${stringify(sizeStyles[size])} ${stringify(className)}`)}>`);
      push_element($$renderer2, "button", 46, 0);
      if (loading) {
        $$renderer2.push("<!--[0-->");
        Icon($$renderer2, { name: "progress_activity", class: "animate-spin text-[18px]" });
      } else if (icon) {
        $$renderer2.push("<!--[1-->");
        Icon($$renderer2, { name: icon, class: "text-[18px]" });
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> `);
      if (children) {
        $$renderer2.push("<!--[0-->");
        children($$renderer2);
        $$renderer2.push(`<!---->`);
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--></button>`);
      pop_element();
    },
    Button
  );
}
Button.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};

export { Button as B };
//# sourceMappingURL=button-DpViPgLF.js.map
