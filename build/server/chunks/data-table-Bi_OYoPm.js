import { b as attr_class, g as stringify, p as prevent_snippet_stringification, e as escape_html, k as ensure_array_like, d as derived, F as FILENAME } from './index.js-CqOAbHPq.js';
import { I as Icon } from './icon-BayBWF83.js';
import { B as Button } from './button-DpViPgLF.js';
import { p as push_element, a as pop_element } from './dev-JjV5T70m.js';

Alert_banner[FILENAME] = "src/lib/components/atoms/alert-banner.svelte";
function Alert_banner($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let {
        variant = "warning",
        icon,
        actionText,
        onaction,
        class: className = "",
        children
      } = $$props;
      const variantStyles = {
        warning: {
          bg: "bg-amber-50 border-amber-200 text-amber-900",
          iconColor: "text-brand-yellow",
          defaultIcon: "warning"
        },
        error: {
          bg: "bg-brand-redSoft border-brand-red/20 text-brand-red",
          iconColor: "text-brand-red",
          defaultIcon: "error"
        },
        info: {
          bg: "bg-blue-50 border-blue-200 text-blue-900",
          iconColor: "text-brand-blue",
          defaultIcon: "info"
        },
        success: {
          bg: "bg-emerald-50 border-emerald-200 text-emerald-900",
          iconColor: "text-brand-green",
          defaultIcon: "check_circle"
        }
      };
      const current = derived(() => variantStyles[variant]);
      $$renderer2.push(`<div${attr_class(`p-3 rounded-xl border flex items-center justify-between text-xs ${stringify(current().bg)} ${stringify(className)}`)}>`);
      push_element($$renderer2, "div", 49, 0);
      $$renderer2.push(`<div class="flex items-center gap-2">`);
      push_element($$renderer2, "div", 50, 2);
      Icon($$renderer2, {
        name: icon || current().defaultIcon,
        class: `${stringify(current().iconColor)} text-lg fill`
      });
      $$renderer2.push(`<!----> <div>`);
      push_element($$renderer2, "div", 52, 4);
      if (children) {
        $$renderer2.push("<!--[0-->");
        children($$renderer2);
        $$renderer2.push(`<!---->`);
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--></div>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` `);
      if (actionText && onaction) {
        $$renderer2.push(`<!--[0--><button type="button" class="text-xs font-bold hover:underline shrink-0 ml-2 cursor-pointer">`);
        push_element($$renderer2, "button", 60, 4);
        $$renderer2.push(`${escape_html(actionText)}</button>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--></div>`);
      pop_element();
    },
    Alert_banner
  );
}
Alert_banner.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};
Skeleton_loader[FILENAME] = "src/lib/components/atoms/skeleton-loader.svelte";
function Skeleton_loader($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let { lines = 1, height = "h-4", class: className = "" } = $$props;
      $$renderer2.push(`<div${attr_class(`space-y-2 w-full animate-pulse ${stringify(className)}`)}>`);
      push_element($$renderer2, "div", 11, 0);
      $$renderer2.push(`<!--[-->`);
      const each_array = ensure_array_like(Array(lines));
      for (let idx = 0, $$length = each_array.length; idx < $$length; idx++) {
        each_array[idx];
        $$renderer2.push(`<div${attr_class(`bg-slate-200 rounded-lg ${stringify(height)} ${idx === lines - 1 && lines > 1 ? "w-3/4" : "w-full"}`)}>`);
        push_element($$renderer2, "div", 13, 4);
        $$renderer2.push(`</div>`);
        pop_element();
      }
      $$renderer2.push(`<!--]--></div>`);
      pop_element();
    },
    Skeleton_loader
  );
}
Skeleton_loader.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};
Data_table[FILENAME] = "src/lib/components/organisms/data-table.svelte";
function Data_table($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let {
        state = "idle",
        isEmpty = false,
        errorMessage = "Terjadi kesalahan saat memuat data.",
        emptyIcon = "inbox",
        emptyTitle = "Data Belum Tersedia",
        emptySubtitle = "Belum ada data yang tercatat pada sistem saat ini.",
        emptyActionText,
        onEmptyAction,
        onRetry,
        class: className = "",
        header,
        body
      } = $$props;
      $$renderer2.push(`<div${attr_class(`bg-white rounded-xl border border-slate-200 shadow-card overflow-hidden w-full ${stringify(className)}`)}>`);
      push_element($$renderer2, "div", 40, 0);
      if (state === "loading") {
        $$renderer2.push(`<!--[0--><div class="p-6 space-y-3">`);
        push_element($$renderer2, "div", 42, 4);
        Skeleton_loader($$renderer2, { lines: 1, height: "h-6" });
        $$renderer2.push(`<!----> `);
        Skeleton_loader($$renderer2, { lines: 4, height: "h-4" });
        $$renderer2.push(`<!----></div>`);
        pop_element();
      } else if (state === "error") {
        $$renderer2.push(`<!--[1--><div class="p-6">`);
        push_element($$renderer2, "div", 47, 4);
        Alert_banner($$renderer2, {
          variant: "error",
          icon: "error",
          actionText: "Coba Lagi",
          onaction: onRetry,
          children: prevent_snippet_stringification(($$renderer3) => {
            $$renderer3.push(`<p class="font-bold">`);
            push_element($$renderer3, "p", 49, 8);
            $$renderer3.push(`${escape_html(errorMessage)}</p>`);
            pop_element();
          })
        });
        $$renderer2.push(`<!----></div>`);
        pop_element();
      } else if (isEmpty) {
        $$renderer2.push(`<!--[2--><div class="py-12 px-4 text-center flex flex-col items-center justify-center">`);
        push_element($$renderer2, "div", 53, 4);
        $$renderer2.push(`<div class="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-400 mb-3">`);
        push_element($$renderer2, "div", 54, 6);
        Icon($$renderer2, { name: emptyIcon, class: "text-3xl" });
        $$renderer2.push(`<!----></div>`);
        pop_element();
        $$renderer2.push(` <h3 class="text-xs font-bold text-slate-800">`);
        push_element($$renderer2, "h3", 57, 6);
        $$renderer2.push(`${escape_html(emptyTitle)}</h3>`);
        pop_element();
        $$renderer2.push(` <p class="text-[11px] text-slate-400 mt-1 max-w-sm">`);
        push_element($$renderer2, "p", 58, 6);
        $$renderer2.push(`${escape_html(emptySubtitle)}</p>`);
        pop_element();
        $$renderer2.push(` `);
        if (emptyActionText && onEmptyAction) {
          $$renderer2.push(`<!--[0--><div class="mt-4">`);
          push_element($$renderer2, "div", 60, 8);
          Button($$renderer2, {
            variant: "red",
            size: "sm",
            icon: "add",
            onclick: onEmptyAction,
            children: prevent_snippet_stringification(($$renderer3) => {
              $$renderer3.push(`<!---->${escape_html(emptyActionText)}`);
            })
          });
          $$renderer2.push(`<!----></div>`);
          pop_element();
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]--></div>`);
        pop_element();
      } else {
        $$renderer2.push(`<!--[-1--><div class="overflow-x-auto w-full">`);
        push_element($$renderer2, "div", 68, 4);
        $$renderer2.push(`<table class="w-full text-left text-xs">`);
        push_element($$renderer2, "table", 69, 6);
        if (header) {
          $$renderer2.push(`<!--[0--><thead>`);
          push_element($$renderer2, "thead", 71, 10);
          header($$renderer2);
          $$renderer2.push(`<!----></thead>`);
          pop_element();
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]-->`);
        if (body) {
          $$renderer2.push(`<!--[0--><tbody class="divide-y divide-slate-100 text-slate-700">`);
          push_element($$renderer2, "tbody", 76, 10);
          body($$renderer2);
          $$renderer2.push(`<!----></tbody>`);
          pop_element();
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]--></table>`);
        pop_element();
        $$renderer2.push(`</div>`);
        pop_element();
      }
      $$renderer2.push(`<!--]--></div>`);
      pop_element();
    },
    Data_table
  );
}
Data_table.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};

export { Data_table as D };
//# sourceMappingURL=data-table-Bi_OYoPm.js.map
