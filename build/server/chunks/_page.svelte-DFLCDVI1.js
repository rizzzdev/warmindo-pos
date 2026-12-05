import { p as prevent_snippet_stringification, F as FILENAME } from './index.js-CqOAbHPq.js';
import { p as push_element, a as pop_element } from './dev-JjV5T70m.js';
import { I as Icon } from './icon-BayBWF83.js';
import { B as Button } from './button-DpViPgLF.js';
import { F as Form_field, I as Input } from './input-ICgykIYl.js';
import { T as Thermal_receipt } from './thermal-receipt-CBd35vwx.js';
import { p as posDb } from './pos-db.svelte-Bd6WnviW.js';
import { t as toastStore } from './toast.store.svelte-BMol59kN.js';
import './auth.store.svelte-BrWShx9m.js';
import './currency.util-OStsh6Uh.js';
import 'uuidv7';
import './ingredient.domain-BqtC3Vp8.js';
import './client-Bdncrg2f.js';

const SEED_STORE_PROFILE = {
  name: "Warmindo JOSS",
  address: "Jl. Selera Nusantara No. 88, Kota",
  phone: "0812-3456-7890",
  footerMessage: "Terima Kasih Atas Kunjungan Anda! • Selamat Menikmati 🍜"
};
Store_profile_view[FILENAME] = "src/lib/features/store-profile/components/store-profile-view.svelte";
function Store_profile_view($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let name = posDb.storeProfile.name;
      let address = posDb.storeProfile.address;
      let phone = posDb.storeProfile.phone;
      let footerMessage = posDb.storeProfile.footerMessage;
      async function handleResetDefault() {
        name = SEED_STORE_PROFILE.name;
        address = SEED_STORE_PROFILE.address;
        phone = SEED_STORE_PROFILE.phone;
        footerMessage = SEED_STORE_PROFILE.footerMessage;
        await posDb.updateStoreProfile({ ...SEED_STORE_PROFILE });
        toastStore.success("Profil warung dikembalikan ke pengaturan bawaan.");
      }
      function handleTestPrint() {
        if (typeof window !== "undefined") {
          window.print();
        }
      }
      let $$settled = true;
      let $$inner_renderer;
      function $$render_inner($$renderer3) {
        $$renderer3.push(`<div class="w-full">`);
        push_element($$renderer3, "div", 56, 0);
        $$renderer3.push(`<div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-5">`);
        push_element($$renderer3, "div", 58, 2);
        $$renderer3.push(`<div>`);
        push_element($$renderer3, "div", 59, 4);
        $$renderer3.push(`<h2 class="text-lg font-extrabold text-slate-900">`);
        push_element($$renderer3, "h2", 60, 6);
        $$renderer3.push(`Profil &amp; Identitas Nota Warung</h2>`);
        pop_element();
        $$renderer3.push(` <p class="text-xs text-slate-500">`);
        push_element($$renderer3, "p", 61, 6);
        $$renderer3.push(`Atur nama outlet, alamat operasional, kontak, dan pesan footer pada struk kasir thermal.</p>`);
        pop_element();
        $$renderer3.push(`</div>`);
        pop_element();
        $$renderer3.push(` <div class="flex items-center gap-2">`);
        push_element($$renderer3, "div", 66, 4);
        Button($$renderer3, {
          variant: "outline",
          size: "sm",
          icon: "refresh",
          onclick: handleResetDefault,
          children: prevent_snippet_stringification(($$renderer4) => {
            $$renderer4.push(`<!---->Reset Default`);
          })
        });
        $$renderer3.push(`<!----> `);
        Button($$renderer3, {
          variant: "slate",
          size: "sm",
          icon: "print",
          onclick: handleTestPrint,
          children: prevent_snippet_stringification(($$renderer4) => {
            $$renderer4.push(`<!---->Uji Cetak Struk`);
          })
        });
        $$renderer3.push(`<!----></div>`);
        pop_element();
        $$renderer3.push(`</div>`);
        pop_element();
        $$renderer3.push(` <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">`);
        push_element($$renderer3, "div", 86, 2);
        $$renderer3.push(`<div class="lg:col-span-7 bg-white p-5 rounded-xl border border-slate-200 shadow-card space-y-4">`);
        push_element($$renderer3, "div", 88, 4);
        $$renderer3.push(`<div class="pb-3 border-b border-slate-100 flex items-center gap-2.5">`);
        push_element($$renderer3, "div", 89, 6);
        $$renderer3.push(`<div class="w-8 h-8 rounded-lg bg-red-50 text-brand-red flex items-center justify-center">`);
        push_element($$renderer3, "div", 90, 8);
        Icon($$renderer3, { name: "storefront", class: "text-lg" });
        $$renderer3.push(`<!----></div>`);
        pop_element();
        $$renderer3.push(` <div>`);
        push_element($$renderer3, "div", 93, 8);
        $$renderer3.push(`<h3 class="text-sm font-bold text-slate-900">`);
        push_element($$renderer3, "h3", 94, 10);
        $$renderer3.push(`Formulir Identitas Outlet</h3>`);
        pop_element();
        $$renderer3.push(` <p class="text-[11px] text-slate-400">`);
        push_element($$renderer3, "p", 95, 10);
        $$renderer3.push(`Data ini akan otomatis muncul pada Top Navbar dan struk thermal kasir.</p>`);
        pop_element();
        $$renderer3.push(`</div>`);
        pop_element();
        $$renderer3.push(`</div>`);
        pop_element();
        $$renderer3.push(` <form class="space-y-3.5 pt-1">`);
        push_element($$renderer3, "form", 99, 6);
        Form_field($$renderer3, {
          label: "Nama Warung / Brand Outlet:",
          forId: "store-name",
          children: prevent_snippet_stringification(($$renderer4) => {
            Input($$renderer4, {
              id: "store-name",
              type: "text",
              required: true,
              placeholder: "Cth: Warmindo JOSS Babarsari",
              icon: "store",
              get value() {
                return name;
              },
              set value($$value) {
                name = $$value;
                $$settled = false;
              }
            });
          })
        });
        $$renderer3.push(`<!----> `);
        Form_field($$renderer3, {
          label: "Alamat Lengkap (Dicetak di Struk):",
          forId: "store-address",
          children: prevent_snippet_stringification(($$renderer4) => {
            Input($$renderer4, {
              id: "store-address",
              type: "text",
              required: true,
              placeholder: "Cth: Jl. Selera Nusantara No. 88, Kota",
              icon: "location_on",
              get value() {
                return address;
              },
              set value($$value) {
                address = $$value;
                $$settled = false;
              }
            });
          })
        });
        $$renderer3.push(`<!----> `);
        Form_field($$renderer3, {
          label: "Nomor Telepon / WhatsApp Warung:",
          forId: "store-phone",
          children: prevent_snippet_stringification(($$renderer4) => {
            Input($$renderer4, {
              id: "store-phone",
              type: "text",
              placeholder: "Cth: 0812-3456-7890",
              icon: "call",
              class: "font-mono",
              get value() {
                return phone;
              },
              set value($$value) {
                phone = $$value;
                $$settled = false;
              }
            });
          })
        });
        $$renderer3.push(`<!----> `);
        Form_field($$renderer3, {
          label: "Pesan Kaki / Footer Struk Thermal:",
          forId: "store-footer",
          children: prevent_snippet_stringification(($$renderer4) => {
            Input($$renderer4, {
              id: "store-footer",
              type: "text",
              placeholder: "Cth: Terima Kasih Atas Kunjungan Anda! • Selamat Menikmati 🍜",
              icon: "chat",
              get value() {
                return footerMessage;
              },
              set value($$value) {
                footerMessage = $$value;
                $$settled = false;
              }
            });
          })
        });
        $$renderer3.push(`<!----> <div class="pt-3 border-t border-slate-100 flex items-center justify-end gap-2">`);
        push_element($$renderer3, "div", 143, 8);
        Button($$renderer3, {
          type: "submit",
          variant: "red",
          size: "sm",
          icon: "save",
          class: "px-5 shadow-card font-bold",
          children: prevent_snippet_stringification(($$renderer4) => {
            $$renderer4.push(`<!---->Simpan Perubahan Profil`);
          })
        });
        $$renderer3.push(`<!----></div>`);
        pop_element();
        $$renderer3.push(`</form>`);
        pop_element();
        $$renderer3.push(`</div>`);
        pop_element();
        $$renderer3.push(` <div class="lg:col-span-5 bg-white p-5 rounded-xl border border-slate-200 shadow-card space-y-3">`);
        push_element($$renderer3, "div", 158, 4);
        $$renderer3.push(`<div class="pb-2 border-b border-slate-100 flex items-center justify-between">`);
        push_element($$renderer3, "div", 159, 6);
        $$renderer3.push(`<div class="flex items-center gap-2">`);
        push_element($$renderer3, "div", 160, 8);
        $$renderer3.push(`<div class="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">`);
        push_element($$renderer3, "div", 161, 10);
        Icon($$renderer3, { name: "preview", class: "text-lg" });
        $$renderer3.push(`<!----></div>`);
        pop_element();
        $$renderer3.push(` <div>`);
        push_element($$renderer3, "div", 164, 10);
        $$renderer3.push(`<h3 class="text-sm font-bold text-slate-900">`);
        push_element($$renderer3, "h3", 165, 12);
        $$renderer3.push(`Live Preview Struk Thermal</h3>`);
        pop_element();
        $$renderer3.push(` <p class="text-[11px] text-slate-400">`);
        push_element($$renderer3, "p", 166, 12);
        $$renderer3.push(`Tampilan nota 58mm / 80mm real-time.</p>`);
        pop_element();
        $$renderer3.push(`</div>`);
        pop_element();
        $$renderer3.push(`</div>`);
        pop_element();
        $$renderer3.push(` <span class="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-mono text-[9.5px] font-bold border border-emerald-200/50">`);
        push_element($$renderer3, "span", 169, 8);
        $$renderer3.push(`Auto Sync</span>`);
        pop_element();
        $$renderer3.push(`</div>`);
        pop_element();
        $$renderer3.push(` `);
        Thermal_receipt($$renderer3, {
          storeProfile: {
            name: name.trim(),
            address: address.trim(),
            phone: phone.trim(),
            footerMessage: footerMessage.trim()
          }
        });
        $$renderer3.push(`<!----></div>`);
        pop_element();
        $$renderer3.push(`</div>`);
        pop_element();
        $$renderer3.push(`</div>`);
        pop_element();
      }
      do {
        $$settled = true;
        $$inner_renderer = $$renderer2.copy();
        $$render_inner($$inner_renderer);
      } while (!$$settled);
      $$renderer2.subsume($$inner_renderer);
    },
    Store_profile_view
  );
}
Store_profile_view.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};
_page[FILENAME] = "src/routes/owner/store-profile/+page.svelte";
function _page($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      Store_profile_view($$renderer2);
    },
    _page
  );
}
_page.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};

export { _page as default };
//# sourceMappingURL=_page.svelte-DFLCDVI1.js.map
