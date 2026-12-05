import { p as prevent_snippet_stringification, F as FILENAME } from './index.js-CqOAbHPq.js';
import { p as push_element, a as pop_element } from './dev-JjV5T70m.js';
import './client-Bdncrg2f.js';
import { I as Icon } from './icon-BayBWF83.js';
import { B as Button } from './button-DpViPgLF.js';
import { F as Form_field, I as Input } from './input-ICgykIYl.js';
import './auth.store.svelte-BrWShx9m.js';

Login_view[FILENAME] = "src/lib/features/auth/components/login-view.svelte";
function Login_view($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let username = "";
      let pin = "";
      let loading = false;
      let $$settled = true;
      let $$inner_renderer;
      function $$render_inner($$renderer3) {
        $$renderer3.push(`<section class="min-h-full flex items-center justify-center p-4 sm:p-6">`);
        push_element($$renderer3, "section", 47, 0);
        $$renderer3.push(`<div class="max-w-sm w-full">`);
        push_element($$renderer3, "div", 48, 2);
        $$renderer3.push(`<div class="text-center mb-6">`);
        push_element($$renderer3, "div", 50, 4);
        $$renderer3.push(`<div class="inline-flex relative items-center justify-center w-14 h-14 rounded-2xl bg-brand-red text-white shadow-elevated mb-3">`);
        push_element($$renderer3, "div", 51, 6);
        Icon($$renderer3, { name: "ramen_dining", fill: true, class: "text-3xl" });
        $$renderer3.push(`<!----> <span class="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-brand-yellow border-2 border-white">`);
        push_element($$renderer3, "span", 53, 8);
        $$renderer3.push(`</span>`);
        pop_element();
        $$renderer3.push(` <span class="absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full bg-brand-green border-2 border-white">`);
        push_element($$renderer3, "span", 54, 8);
        $$renderer3.push(`</span>`);
        pop_element();
        $$renderer3.push(`</div>`);
        pop_element();
        $$renderer3.push(` <h1 class="text-xl font-extrabold text-slate-900 tracking-tight">`);
        push_element($$renderer3, "h1", 56, 6);
        $$renderer3.push(`Warmindo<span class="text-brand-red">`);
        push_element($$renderer3, "span", 57, 16);
        $$renderer3.push(`POS</span>`);
        pop_element();
        $$renderer3.push(`</h1>`);
        pop_element();
        $$renderer3.push(` <p class="text-xs text-slate-500 font-medium mt-0.5">`);
        push_element($$renderer3, "p", 59, 6);
        $$renderer3.push(`Terminal Kasir &amp; Manajemen Operasional Warung</p>`);
        pop_element();
        $$renderer3.push(`</div>`);
        pop_element();
        $$renderer3.push(` <div class="bg-white rounded-2xl p-6 border border-slate-200 shadow-card">`);
        push_element($$renderer3, "div", 65, 4);
        $$renderer3.push(`<div class="mb-5 pb-3 border-b border-slate-100">`);
        push_element($$renderer3, "div", 66, 6);
        $$renderer3.push(`<h2 class="text-sm font-bold text-slate-900">`);
        push_element($$renderer3, "h2", 67, 8);
        $$renderer3.push(`Masuk Akun Petugas</h2>`);
        pop_element();
        $$renderer3.push(` <p class="text-xs text-slate-400">`);
        push_element($$renderer3, "p", 68, 8);
        $$renderer3.push(`Gunakan akun Owner, Kasir, atau Cooker Dapur.</p>`);
        pop_element();
        $$renderer3.push(`</div>`);
        pop_element();
        $$renderer3.push(` `);
        {
          $$renderer3.push("<!--[-1-->");
        }
        $$renderer3.push(`<!--]--> <form class="space-y-3.5">`);
        push_element($$renderer3, "form", 78, 6);
        Form_field($$renderer3, {
          label: "Username / ID Akun",
          forId: "login-username",
          children: prevent_snippet_stringification(($$renderer4) => {
            Input($$renderer4, {
              id: "login-username",
              type: "text",
              icon: "person",
              required: true,
              placeholder: "superowner / kasir1 / cooker1",
              get value() {
                return username;
              },
              set value($$value) {
                username = $$value;
                $$settled = false;
              }
            });
          })
        });
        $$renderer3.push(`<!----> `);
        Form_field($$renderer3, {
          label: "PIN Akses",
          forId: "login-password",
          children: prevent_snippet_stringification(($$renderer4) => {
            Input($$renderer4, {
              id: "login-password",
              type: "password",
              icon: "lock",
              required: true,
              placeholder: "••••••••",
              class: "font-mono font-bold",
              get value() {
                return pin;
              },
              set value($$value) {
                pin = $$value;
                $$settled = false;
              }
            });
          })
        });
        $$renderer3.push(`<!----> <div class="flex items-center justify-between pt-1">`);
        push_element($$renderer3, "div", 102, 8);
        $$renderer3.push(`<span class="text-[11px] text-slate-400 flex items-center gap-1.5">`);
        push_element($$renderer3, "span", 103, 10);
        $$renderer3.push(`<span class="w-2 h-2 rounded-full bg-brand-green">`);
        push_element($$renderer3, "span", 104, 12);
        $$renderer3.push(`</span>`);
        pop_element();
        $$renderer3.push(` Sesi tersimpan otomatis</span>`);
        pop_element();
        $$renderer3.push(`</div>`);
        pop_element();
        $$renderer3.push(` `);
        Button($$renderer3, {
          type: "submit",
          variant: "red",
          size: "md",
          icon: "login",
          loading,
          class: "w-full py-2.5 shadow-card",
          children: prevent_snippet_stringification(($$renderer4) => {
            $$renderer4.push(`<!---->Masuk ke Sistem`);
          })
        });
        $$renderer3.push(`<!----></form>`);
        pop_element();
        $$renderer3.push(`</div>`);
        pop_element();
        $$renderer3.push(` <div class="text-center mt-4 text-[11px] text-slate-400">`);
        push_element($$renderer3, "div", 122, 4);
        $$renderer3.push(`<p>`);
        push_element($$renderer3, "p", 123, 6);
        $$renderer3.push(`WarmindoPOS v3.3 • Craft Edition</p>`);
        pop_element();
        $$renderer3.push(`</div>`);
        pop_element();
        $$renderer3.push(`</div>`);
        pop_element();
        $$renderer3.push(`</section>`);
        pop_element();
      }
      do {
        $$settled = true;
        $$inner_renderer = $$renderer2.copy();
        $$render_inner($$inner_renderer);
      } while (!$$settled);
      $$renderer2.subsume($$inner_renderer);
    },
    Login_view
  );
}
Login_view.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};
_page[FILENAME] = "src/routes/login/+page.svelte";
function _page($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      Login_view($$renderer2);
    },
    _page
  );
}
_page.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};

export { _page as default };
//# sourceMappingURL=_page.svelte-jDKrBZxA.js.map
