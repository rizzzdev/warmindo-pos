import { p as prevent_snippet_stringification, k as ensure_array_like, e as escape_html, d as derived, m as bind_props, F as FILENAME } from './index.js-CqOAbHPq.js';
import { I as Icon } from './icon-BayBWF83.js';
import { B as Button } from './button-DpViPgLF.js';
import { S as Search_bar } from './search-bar-68_2ROel.js';
import { D as Data_table } from './data-table-Bi_OYoPm.js';
import { M as Modal } from './modal-C3C2HU5l.js';
import { F as Form_field, I as Input } from './input-ICgykIYl.js';
import { D as Dropdown_select } from './dropdown-select-CRd_cyMn.js';
import { p as posDb } from './pos-db.svelte-Bd6WnviW.js';
import './auth.store.svelte-BrWShx9m.js';
import { p as push_element, a as pop_element, v as validate_snippet_args } from './dev-JjV5T70m.js';
import { f as formatRupiah } from './currency.util-OStsh6Uh.js';

Loyalty_tier_modal[FILENAME] = "src/lib/features/customers-loyalty/components/loyalty-tier-modal.svelte";
function Loyalty_tier_modal($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let { open = false, editingTier = null, onclose } = $$props;
      let name = "";
      let icon = "military_tech";
      let minVisits = 15;
      let discount = 15;
      let perk = "";
      const iconOptions = [
        {
          value: "military_tech",
          label: "Medali",
          icon: "military_tech"
        },
        {
          value: "workspace_premium",
          label: "Mahkota",
          icon: "workspace_premium"
        },
        { value: "diamond", label: "Diamond", icon: "diamond" },
        { value: "star", label: "Bintang", icon: "star" }
      ];
      let $$settled = true;
      let $$inner_renderer;
      function $$render_inner($$renderer3) {
        Modal($$renderer3, {
          open,
          title: editingTier ? "Edit Tier Loyalitas" : "Tambah Tier Loyalitas Baru",
          onclose,
          maxWidth: "max-w-sm",
          children: prevent_snippet_stringification(($$renderer4) => {
            $$renderer4.push(`<form class="space-y-3">`);
            push_element($$renderer4, "form", 89, 2);
            $$renderer4.push(`<div class="grid grid-cols-3 gap-2.5">`);
            push_element($$renderer4, "div", 90, 4);
            $$renderer4.push(`<div class="col-span-2">`);
            push_element($$renderer4, "div", 91, 6);
            Form_field($$renderer4, {
              label: "Nama Tier:",
              children: prevent_snippet_stringification(($$renderer5) => {
                Input($$renderer5, {
                  type: "text",
                  required: true,
                  placeholder: "Cth: Platinum Member",
                  class: "font-bold",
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
            $$renderer4.push(`<!----></div>`);
            pop_element();
            $$renderer4.push(` <div>`);
            push_element($$renderer4, "div", 102, 6);
            Form_field($$renderer4, {
              label: "Ikon Vektor:",
              children: prevent_snippet_stringification(($$renderer5) => {
                Dropdown_select($$renderer5, {
                  id: "tier-icon-select",
                  options: iconOptions,
                  placeholder: "Pilih ikon...",
                  get value() {
                    return icon;
                  },
                  set value($$value) {
                    icon = $$value;
                    $$settled = false;
                  }
                });
              })
            });
            $$renderer4.push(`<!----></div>`);
            pop_element();
            $$renderer4.push(`</div>`);
            pop_element();
            $$renderer4.push(` <div class="grid grid-cols-2 gap-2.5">`);
            push_element($$renderer4, "div", 114, 4);
            Form_field($$renderer4, {
              label: "Min. Stempel:",
              children: prevent_snippet_stringification(($$renderer5) => {
                Input($$renderer5, {
                  type: "number",
                  required: true,
                  min: 1,
                  placeholder: "15",
                  class: "font-mono font-bold",
                  get value() {
                    return minVisits;
                  },
                  set value($$value) {
                    minVisits = $$value;
                    $$settled = false;
                  }
                });
              })
            });
            $$renderer4.push(`<!----> `);
            Form_field($$renderer4, {
              label: "Diskon (%):",
              children: prevent_snippet_stringification(($$renderer5) => {
                Input($$renderer5, {
                  type: "number",
                  required: true,
                  min: 0,
                  max: 100,
                  placeholder: "15",
                  class: "font-mono font-bold",
                  get value() {
                    return discount;
                  },
                  set value($$value) {
                    discount = $$value;
                    $$settled = false;
                  }
                });
              })
            });
            $$renderer4.push(`<!----></div>`);
            pop_element();
            $$renderer4.push(` `);
            Form_field($$renderer4, {
              label: "Deskripsi Privilege / Hadiah:",
              children: prevent_snippet_stringification(($$renderer5) => {
                Input($$renderer5, {
                  type: "text",
                  required: true,
                  placeholder: "Cth: Diskon 15% + Bebas 2 Topping",
                  get value() {
                    return perk;
                  },
                  set value($$value) {
                    perk = $$value;
                    $$settled = false;
                  }
                });
              })
            });
            $$renderer4.push(`<!----> <div class="border-t border-slate-100 pt-3 flex items-center gap-2">`);
            push_element($$renderer4, "div", 147, 4);
            Button($$renderer4, {
              variant: "outline",
              size: "sm",
              class: "w-1/3",
              onclick: onclose,
              children: prevent_snippet_stringification(($$renderer5) => {
                $$renderer5.push(`<!---->Batal`);
              })
            });
            $$renderer4.push(`<!----> `);
            Button($$renderer4, {
              type: "submit",
              variant: "yellow",
              size: "sm",
              icon: "save",
              class: "w-2/3 shadow-card font-bold",
              children: prevent_snippet_stringification(($$renderer5) => {
                $$renderer5.push(`<!---->Simpan Tier`);
              })
            });
            $$renderer4.push(`<!----></div>`);
            pop_element();
            $$renderer4.push(`</form>`);
            pop_element();
          })
        });
      }
      do {
        $$settled = true;
        $$inner_renderer = $$renderer2.copy();
        $$render_inner($$inner_renderer);
      } while (!$$settled);
      $$renderer2.subsume($$inner_renderer);
      bind_props($$props, { open });
    },
    Loyalty_tier_modal
  );
}
Loyalty_tier_modal.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};
Customer_modal[FILENAME] = "src/lib/features/customers-loyalty/components/customer-modal.svelte";
function Customer_modal($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let { open = false, editingCustomer = null, onclose } = $$props;
      let name = "";
      let phone = "";
      let tierId = "T01";
      const tiers = derived(() => posDb.loyaltyTiers);
      const tierOptions = derived(() => tiers().map((tier) => ({
        value: tier.id,
        label: tier.name,
        icon: tier.icon || "military_tech",
        badge: `Min. ${tier.minVisits} Stempel`,
        subtitle: `Diskon ${tier.discount}% • ${tier.perk}`
      })));
      let $$settled = true;
      let $$inner_renderer;
      function $$render_inner($$renderer3) {
        Modal($$renderer3, {
          open,
          title: editingCustomer ? "Edit Data Member" : "Pendaftaran Member Pelanggan",
          onclose,
          maxWidth: "max-w-sm",
          children: prevent_snippet_stringification(($$renderer4) => {
            $$renderer4.push(`<form class="space-y-3">`);
            push_element($$renderer4, "form", 82, 2);
            Form_field($$renderer4, {
              label: "Nama Lengkap:",
              children: prevent_snippet_stringification(($$renderer5) => {
                Input($$renderer5, {
                  type: "text",
                  required: true,
                  placeholder: "Cth: Kak Dito",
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
            $$renderer4.push(`<!----> `);
            Form_field($$renderer4, {
              label: "No. WhatsApp / HP:",
              children: prevent_snippet_stringification(($$renderer5) => {
                Input($$renderer5, {
                  type: "tel",
                  required: true,
                  placeholder: "081234567890",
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
            $$renderer4.push(`<!----> `);
            Form_field($$renderer4, {
              label: "Tier Loyalitas:",
              children: prevent_snippet_stringification(($$renderer5) => {
                Dropdown_select($$renderer5, {
                  id: "customer-tier-select",
                  options: tierOptions(),
                  placeholder: "Pilih Tier Loyalitas...",
                  get value() {
                    return tierId;
                  },
                  set value($$value) {
                    tierId = $$value;
                    $$settled = false;
                  }
                });
              })
            });
            $$renderer4.push(`<!----> <div class="border-t border-slate-100 pt-3 flex items-center gap-2">`);
            push_element($$renderer4, "div", 111, 4);
            Button($$renderer4, {
              variant: "outline",
              size: "sm",
              class: "w-1/3",
              onclick: onclose,
              children: prevent_snippet_stringification(($$renderer5) => {
                $$renderer5.push(`<!---->Batal`);
              })
            });
            $$renderer4.push(`<!----> `);
            Button($$renderer4, {
              type: "submit",
              variant: "yellow",
              size: "sm",
              class: "w-2/3 shadow-card font-bold",
              children: prevent_snippet_stringification(($$renderer5) => {
                $$renderer5.push(`<!---->${escape_html(editingCustomer ? "Simpan Perubahan" : "Daftarkan Member")}`);
              })
            });
            $$renderer4.push(`<!----></div>`);
            pop_element();
            $$renderer4.push(`</form>`);
            pop_element();
          })
        });
      }
      do {
        $$settled = true;
        $$inner_renderer = $$renderer2.copy();
        $$render_inner($$inner_renderer);
      } while (!$$settled);
      $$renderer2.subsume($$inner_renderer);
      bind_props($$props, { open });
    },
    Customer_modal
  );
}
Customer_modal.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};
Customers_loyalty_view[FILENAME] = "src/lib/features/customers-loyalty/components/customers-loyalty-view.svelte";
function Customers_loyalty_view($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let { role = "owner" } = $$props;
      let searchQuery = "";
      let tierModalOpen = false;
      let editingTier = null;
      let customerModalOpen = false;
      let editingCustomer = null;
      const isOwner = derived(() => role === "owner");
      const tiers = derived(() => posDb.loyaltyTiers);
      const customers = derived(() => posDb.customers);
      const filteredCustomers = derived(() => customers().filter((c) => {
        const q = searchQuery.toLowerCase().trim();
        return c.name.toLowerCase().includes(q) || c.phone.includes(q);
      }));
      function openAddTier() {
        editingTier = null;
        tierModalOpen = true;
      }
      function openAddCustomer() {
        editingCustomer = null;
        customerModalOpen = true;
      }
      function getTierForCustomer(tierId) {
        return tiers().find((t) => t.id === tierId) || tiers()[0];
      }
      let $$settled = true;
      let $$inner_renderer;
      function $$render_inner($$renderer3) {
        $$renderer3.push(`<div class="w-full">`);
        push_element($$renderer3, "div", 84, 0);
        $$renderer3.push(`<div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-5">`);
        push_element($$renderer3, "div", 86, 2);
        $$renderer3.push(`<div>`);
        push_element($$renderer3, "div", 87, 4);
        $$renderer3.push(`<h2 class="text-lg font-extrabold text-slate-900">`);
        push_element($$renderer3, "h2", 88, 6);
        $$renderer3.push(`Pelanggan &amp; Program Loyalitas</h2>`);
        pop_element();
        $$renderer3.push(` <p class="text-xs text-slate-500">`);
        push_element($$renderer3, "p", 89, 6);
        $$renderer3.push(`Kelola master tier loyalitas, privilege reward, dan database riwayat belanja member.</p>`);
        pop_element();
        $$renderer3.push(`</div>`);
        pop_element();
        $$renderer3.push(` <div class="flex items-center gap-2">`);
        push_element($$renderer3, "div", 93, 4);
        if (isOwner()) {
          $$renderer3.push("<!--[0-->");
          Button($$renderer3, {
            variant: "outline",
            size: "sm",
            icon: "workspace_premium",
            onclick: openAddTier,
            children: prevent_snippet_stringification(($$renderer4) => {
              $$renderer4.push(`<!---->+ Tier Baru`);
            })
          });
        } else {
          $$renderer3.push("<!--[-1-->");
        }
        $$renderer3.push(`<!--]--> `);
        Button($$renderer3, {
          variant: "yellow",
          size: "sm",
          icon: "person_add",
          class: "shadow-card font-bold",
          onclick: openAddCustomer,
          children: prevent_snippet_stringification(($$renderer4) => {
            $$renderer4.push(`<!---->Tambah Member`);
          })
        });
        $$renderer3.push(`<!----></div>`);
        pop_element();
        $$renderer3.push(`</div>`);
        pop_element();
        $$renderer3.push(` <div class="mb-5">`);
        push_element($$renderer3, "div", 117, 2);
        $$renderer3.push(`<h3 class="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 mb-2.5 flex items-center gap-1">`);
        push_element($$renderer3, "h3", 118, 4);
        Icon($$renderer3, {
          name: "military_tech",
          class: "text-[14px] text-brand-yellow"
        });
        $$renderer3.push(`<!----> Tingkatan (Tier) Kartu Loyalitas &amp; Privilege</h3>`);
        pop_element();
        $$renderer3.push(` <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">`);
        push_element($$renderer3, "div", 122, 4);
        $$renderer3.push(`<!--[-->`);
        const each_array = ensure_array_like(tiers());
        for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
          let tier = each_array[$$index];
          const count = customers().filter((c) => c.tierId === tier.id).length;
          $$renderer3.push(`<div class="bg-white rounded-xl p-3.5 border border-slate-200 shadow-subtle flex flex-col justify-between hover:border-slate-300 transition-all">`);
          push_element($$renderer3, "div", 125, 8);
          $$renderer3.push(`<div>`);
          push_element($$renderer3, "div", 126, 10);
          $$renderer3.push(`<div class="flex items-center justify-between mb-2">`);
          push_element($$renderer3, "div", 127, 12);
          $$renderer3.push(`<div class="w-8 h-8 rounded-lg bg-amber-50 text-brand-yellow flex items-center justify-center">`);
          push_element($$renderer3, "div", 128, 14);
          Icon($$renderer3, {
            name: tier.icon || "military_tech",
            fill: true,
            class: "text-[18px]"
          });
          $$renderer3.push(`<!----></div>`);
          pop_element();
          $$renderer3.push(` <span class="px-2 py-0.5 rounded text-[10px] font-extrabold bg-slate-100 text-slate-800 tabular-nums">`);
          push_element($$renderer3, "span", 131, 14);
          $$renderer3.push(`Min. ${escape_html(tier.minVisits)} Stempel</span>`);
          pop_element();
          $$renderer3.push(`</div>`);
          pop_element();
          $$renderer3.push(` <h4 class="font-bold text-xs text-slate-900">`);
          push_element($$renderer3, "h4", 135, 12);
          $$renderer3.push(`${escape_html(tier.name)}</h4>`);
          pop_element();
          $$renderer3.push(` <div class="mt-2 space-y-1 text-[11px]">`);
          push_element($$renderer3, "div", 136, 12);
          $$renderer3.push(`<div class="flex items-center justify-between text-slate-600">`);
          push_element($$renderer3, "div", 137, 14);
          $$renderer3.push(`<span>`);
          push_element($$renderer3, "span", 138, 16);
          $$renderer3.push(`Diskon Transaksi:</span>`);
          pop_element();
          $$renderer3.push(` <span class="font-mono font-extrabold text-brand-green tabular-nums">`);
          push_element($$renderer3, "span", 139, 16);
          $$renderer3.push(`${escape_html(tier.discount)}%</span>`);
          pop_element();
          $$renderer3.push(`</div>`);
          pop_element();
          $$renderer3.push(` <p class="text-slate-500 italic mt-0.5 text-[10px] line-clamp-2">`);
          push_element($$renderer3, "p", 141, 14);
          $$renderer3.push(`"${escape_html(tier.perk)}"</p>`);
          pop_element();
          $$renderer3.push(`</div>`);
          pop_element();
          $$renderer3.push(`</div>`);
          pop_element();
          $$renderer3.push(` <div class="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between">`);
          push_element($$renderer3, "div", 144, 10);
          $$renderer3.push(`<span class="text-[10px] font-bold text-slate-400">`);
          push_element($$renderer3, "span", 145, 12);
          $$renderer3.push(`${escape_html(count)} Member</span>`);
          pop_element();
          $$renderer3.push(` `);
          if (isOwner()) {
            $$renderer3.push(`<!--[0--><div class="flex items-center gap-1">`);
            push_element($$renderer3, "div", 147, 14);
            $$renderer3.push(`<button type="button" aria-label="Edit Tier" class="p-1 rounded text-slate-400 hover:text-brand-blue cursor-pointer">`);
            push_element($$renderer3, "button", 148, 16);
            Icon($$renderer3, { name: "edit", class: "text-[16px]" });
            $$renderer3.push(`<!----></button>`);
            pop_element();
            $$renderer3.push(` `);
            if (tiers().length > 1) {
              $$renderer3.push(`<!--[0--><button type="button" aria-label="Hapus Tier" class="p-1 rounded text-slate-400 hover:text-brand-red cursor-pointer">`);
              push_element($$renderer3, "button", 157, 18);
              Icon($$renderer3, { name: "delete", class: "text-[16px]" });
              $$renderer3.push(`<!----></button>`);
              pop_element();
            } else {
              $$renderer3.push("<!--[-1-->");
            }
            $$renderer3.push(`<!--]--></div>`);
            pop_element();
          } else {
            $$renderer3.push("<!--[-1-->");
          }
          $$renderer3.push(`<!--]--></div>`);
          pop_element();
          $$renderer3.push(`</div>`);
          pop_element();
        }
        $$renderer3.push(`<!--]--></div>`);
        pop_element();
        $$renderer3.push(`</div>`);
        pop_element();
        $$renderer3.push(` <div class="bg-white rounded-xl border border-slate-200 shadow-card overflow-hidden w-full">`);
        push_element($$renderer3, "div", 175, 2);
        $$renderer3.push(`<div class="p-3.5 border-b border-slate-100 flex flex-col sm:flex-row gap-2.5 items-center justify-between bg-slate-50/50">`);
        push_element($$renderer3, "div", 176, 4);
        $$renderer3.push(`<div class="w-full sm:w-72">`);
        push_element($$renderer3, "div", 177, 6);
        Search_bar($$renderer3, {
          id: "crud-customer-search",
          placeholder: "Cari nama atau No. HP...",
          get value() {
            return searchQuery;
          },
          set value($$value) {
            searchQuery = $$value;
            $$settled = false;
          }
        });
        $$renderer3.push(`<!----></div>`);
        pop_element();
        $$renderer3.push(` <span class="text-xs font-bold text-slate-700">`);
        push_element($$renderer3, "span", 184, 6);
        $$renderer3.push(`Total: ${escape_html(filteredCustomers().length)} Member Terdaftar</span>`);
        pop_element();
        $$renderer3.push(`</div>`);
        pop_element();
        $$renderer3.push(` `);
        {
          let header = function($$renderer4) {
            validate_snippet_args($$renderer4);
            $$renderer4.push(`<tr class="border-b border-slate-200 bg-slate-50 text-slate-600 font-bold uppercase text-[10px]">`);
            push_element($$renderer4, "tr", 198, 8);
            $$renderer4.push(`<th class="py-3 px-4">`);
            push_element($$renderer4, "th", 199, 10);
            $$renderer4.push(`Nama Pelanggan</th>`);
            pop_element();
            $$renderer4.push(`<th class="py-3 px-4">`);
            push_element($$renderer4, "th", 200, 10);
            $$renderer4.push(`No. WhatsApp / HP</th>`);
            pop_element();
            $$renderer4.push(`<th class="py-3 px-4">`);
            push_element($$renderer4, "th", 201, 10);
            $$renderer4.push(`Tier Loyalitas</th>`);
            pop_element();
            $$renderer4.push(`<th class="py-3 px-4 text-center">`);
            push_element($$renderer4, "th", 202, 10);
            $$renderer4.push(`Stempel / Kunjungan</th>`);
            pop_element();
            $$renderer4.push(`<th class="py-3 px-4">`);
            push_element($$renderer4, "th", 203, 10);
            $$renderer4.push(`Privilege Reward Aktif</th>`);
            pop_element();
            $$renderer4.push(`<th class="py-3 px-4 font-mono text-right">`);
            push_element($$renderer4, "th", 204, 10);
            $$renderer4.push(`Total Belanja</th>`);
            pop_element();
            $$renderer4.push(`<th class="py-3 px-4 text-right">`);
            push_element($$renderer4, "th", 205, 10);
            $$renderer4.push(`Aksi</th>`);
            pop_element();
            $$renderer4.push(`</tr>`);
            pop_element();
          }, body = function($$renderer4) {
            validate_snippet_args($$renderer4);
            $$renderer4.push(`<!--[-->`);
            const each_array_1 = ensure_array_like(filteredCustomers());
            for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
              let c = each_array_1[$$index_1];
              const t = getTierForCustomer(c.tierId);
              $$renderer4.push(`<tr class="hover:bg-slate-50 transition-colors">`);
              push_element($$renderer4, "tr", 212, 10);
              $$renderer4.push(`<td class="py-3 px-4">`);
              push_element($$renderer4, "td", 213, 12);
              $$renderer4.push(`<div class="font-bold text-slate-900">`);
              push_element($$renderer4, "div", 214, 14);
              $$renderer4.push(`${escape_html(c.name)}</div>`);
              pop_element();
              $$renderer4.push(` <div class="text-[10px] text-slate-400 font-mono">`);
              push_element($$renderer4, "div", 215, 14);
              $$renderer4.push(`ID: ${escape_html(c.id)}</div>`);
              pop_element();
              $$renderer4.push(`</td>`);
              pop_element();
              $$renderer4.push(`<td class="py-3 px-4 font-mono font-medium text-slate-700">`);
              push_element($$renderer4, "td", 217, 12);
              $$renderer4.push(`${escape_html(c.phone)}</td>`);
              pop_element();
              $$renderer4.push(`<td class="py-3 px-4">`);
              push_element($$renderer4, "td", 218, 12);
              $$renderer4.push(`<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-extrabold bg-amber-50 text-amber-900 border border-amber-200">`);
              push_element($$renderer4, "span", 219, 14);
              Icon($$renderer4, {
                name: t?.icon || "military_tech",
                fill: true,
                class: "text-[12px] text-brand-yellow"
              });
              $$renderer4.push(`<!----> ${escape_html(t?.name || "Member")}</span>`);
              pop_element();
              $$renderer4.push(`</td>`);
              pop_element();
              $$renderer4.push(`<td class="py-3 px-4 text-center font-mono font-bold text-slate-800 tabular-nums">`);
              push_element($$renderer4, "td", 224, 12);
              $$renderer4.push(`${escape_html(c.visits)} Stempel</td>`);
              pop_element();
              $$renderer4.push(`<td class="py-3 px-4">`);
              push_element($$renderer4, "td", 227, 12);
              $$renderer4.push(`<div class="text-xs font-bold text-brand-red tabular-nums">`);
              push_element($$renderer4, "div", 228, 14);
              $$renderer4.push(`${escape_html(t ? `Diskon ${t.discount}%` : "-")}</div>`);
              pop_element();
              $$renderer4.push(` <div class="text-[10px] text-slate-500">`);
              push_element($$renderer4, "div", 231, 14);
              $$renderer4.push(`${escape_html(t?.perk || "")}</div>`);
              pop_element();
              $$renderer4.push(`</td>`);
              pop_element();
              $$renderer4.push(`<td class="py-3 px-4 font-mono font-extrabold text-slate-900 text-right tabular-nums">`);
              push_element($$renderer4, "td", 233, 12);
              $$renderer4.push(`${escape_html(formatRupiah(c.totalSpend))}</td>`);
              pop_element();
              $$renderer4.push(`<td class="py-3 px-4 text-right">`);
              push_element($$renderer4, "td", 236, 12);
              $$renderer4.push(`<div class="flex items-center justify-end gap-1">`);
              push_element($$renderer4, "div", 237, 14);
              $$renderer4.push(`<button type="button" aria-label="Edit Member" class="p-1 rounded text-slate-400 hover:text-brand-blue hover:bg-blue-50 cursor-pointer" title="Edit Data Member">`);
              push_element($$renderer4, "button", 238, 16);
              Icon($$renderer4, { name: "edit", class: "text-[16px]" });
              $$renderer4.push(`<!----></button>`);
              pop_element();
              $$renderer4.push(` <button type="button" aria-label="Hapus Member" class="p-1 rounded text-slate-400 hover:text-brand-red hover:bg-red-50 cursor-pointer" title="Hapus Member">`);
              push_element($$renderer4, "button", 247, 16);
              Icon($$renderer4, { name: "delete", class: "text-[16px]" });
              $$renderer4.push(`<!----></button>`);
              pop_element();
              $$renderer4.push(`</div>`);
              pop_element();
              $$renderer4.push(`</td>`);
              pop_element();
              $$renderer4.push(`</tr>`);
              pop_element();
            }
            $$renderer4.push(`<!--]-->`);
          };
          prevent_snippet_stringification(header);
          prevent_snippet_stringification(body);
          Data_table($$renderer3, {
            isEmpty: filteredCustomers().length === 0,
            emptyIcon: "loyalty",
            emptyTitle: "Member Tidak Ditemukan",
            emptySubtitle: "Belum ada data member yang terdaftar atau sesuai kata kunci pencarian.",
            emptyActionText: "Tambah Member Baru",
            onEmptyAction: openAddCustomer,
            header,
            body
          });
        }
        $$renderer3.push(`<!----></div>`);
        pop_element();
        $$renderer3.push(`</div>`);
        pop_element();
        $$renderer3.push(` `);
        Loyalty_tier_modal($$renderer3, {
          editingTier,
          onclose: () => tierModalOpen = false,
          get open() {
            return tierModalOpen;
          },
          set open($$value) {
            tierModalOpen = $$value;
            $$settled = false;
          }
        });
        $$renderer3.push(`<!----> `);
        Customer_modal($$renderer3, {
          editingCustomer,
          onclose: () => customerModalOpen = false,
          get open() {
            return customerModalOpen;
          },
          set open($$value) {
            customerModalOpen = $$value;
            $$settled = false;
          }
        });
        $$renderer3.push(`<!---->`);
      }
      do {
        $$settled = true;
        $$inner_renderer = $$renderer2.copy();
        $$render_inner($$inner_renderer);
      } while (!$$settled);
      $$renderer2.subsume($$inner_renderer);
    },
    Customers_loyalty_view
  );
}
Customers_loyalty_view.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};

export { Customers_loyalty_view as C };
//# sourceMappingURL=customers-loyalty-view-xF6pLIlt.js.map
