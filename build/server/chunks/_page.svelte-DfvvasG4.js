import { p as prevent_snippet_stringification, k as ensure_array_like, e as escape_html, b as attr_class, d as derived, m as bind_props, F as FILENAME } from './index.js-CqOAbHPq.js';
import { I as Icon } from './icon-BayBWF83.js';
import { B as Button } from './button-DpViPgLF.js';
import { D as Data_table } from './data-table-Bi_OYoPm.js';
import { M as Modal } from './modal-C3C2HU5l.js';
import { F as Form_field, I as Input } from './input-ICgykIYl.js';
import { D as Dropdown_select } from './dropdown-select-CRd_cyMn.js';
import { p as posDb } from './pos-db.svelte-Bd6WnviW.js';
import './auth.store.svelte-BrWShx9m.js';
import { p as push_element, a as pop_element, v as validate_snippet_args } from './dev-JjV5T70m.js';
import { t as toastStore } from './toast.store.svelte-BMol59kN.js';
import { f as formatRupiah } from './currency.util-OStsh6Uh.js';
import { d as downloadCsv } from './export-csv.util-D0ZeHUu3.js';
import 'uuidv7';
import './ingredient.domain-BqtC3Vp8.js';
import './client-Bdncrg2f.js';

Cashflow_modal[FILENAME] = "src/lib/features/cashflow/components/cashflow-modal.svelte";
function Cashflow_modal($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let { open = false, editingEntry = null, onclose } = $$props;
      let category = "Belanja Bahan Baku";
      let amount = "";
      let desc = "";
      const categoryOptions = [
        {
          value: "Belanja Bahan Baku",
          label: "Belanja Bahan Baku",
          icon: "shopping_cart"
        },
        {
          value: "Operasional / Gas / Listrik",
          label: "Gas Elpiji / Es Batu / Listrik",
          icon: "bolt"
        },
        {
          value: "Gaji / Uang Makan",
          label: "Uang Makan / Gaji Kasir",
          icon: "payments"
        },
        {
          value: "Modal Awal Kasir",
          label: "Setoran Modal Awal",
          icon: "account_balance_wallet"
        },
        {
          value: "Lain-lain",
          label: "Pengeluaran Lainnya",
          icon: "receipt_long"
        }
      ];
      let $$settled = true;
      let $$inner_renderer;
      function $$render_inner($$renderer3) {
        Modal($$renderer3, {
          open,
          title: editingEntry ? "Edit Catatan Arus Kas" : "Catat Arus Kas Masuk / Keluar",
          icon: "account_balance_wallet",
          onclose,
          maxWidth: "max-w-sm",
          children: prevent_snippet_stringification(($$renderer4) => {
            $$renderer4.push(`<form class="space-y-3">`);
            push_element($$renderer4, "form", 111, 2);
            $$renderer4.push(`<div>`);
            push_element($$renderer4, "div", 113, 4);
            $$renderer4.push(`<div class="text-[11px] font-bold text-slate-800 block mb-1">`);
            push_element($$renderer4, "div", 114, 6);
            $$renderer4.push(`Jenis Transaksi:</div>`);
            pop_element();
            $$renderer4.push(` <div class="grid grid-cols-2 gap-1.5">`);
            push_element($$renderer4, "div", 115, 6);
            $$renderer4.push(`<button type="button"${attr_class(`p-1.5 rounded-lg font-bold text-xs flex items-center justify-center gap-1 cursor-pointer transition-all ${"border-2 border-brand-red bg-red-50/50 text-brand-red"}`)}>`);
            push_element($$renderer4, "button", 116, 8);
            Icon($$renderer4, { name: "arrow_circle_up", class: "text-[14px]" });
            $$renderer4.push(`<!----> Pengeluaran</button>`);
            pop_element();
            $$renderer4.push(` <button type="button"${attr_class(`p-1.5 rounded-lg font-bold text-xs flex items-center justify-center gap-1 cursor-pointer transition-all ${"border border-slate-200 hover:bg-slate-50 text-slate-600 font-semibold"}`)}>`);
            push_element($$renderer4, "button", 123, 8);
            Icon($$renderer4, { name: "arrow_circle_down", class: "text-[14px]" });
            $$renderer4.push(`<!----> Pemasukan Lain</button>`);
            pop_element();
            $$renderer4.push(`</div>`);
            pop_element();
            $$renderer4.push(`</div>`);
            pop_element();
            $$renderer4.push(` `);
            Form_field($$renderer4, {
              label: "Kategori:",
              children: prevent_snippet_stringification(($$renderer5) => {
                Dropdown_select($$renderer5, {
                  id: "cashflow-category-select",
                  options: categoryOptions,
                  placeholder: "Pilih kategori arus kas...",
                  get value() {
                    return category;
                  },
                  set value($$value) {
                    category = $$value;
                    $$settled = false;
                  }
                });
              })
            });
            $$renderer4.push(`<!----> `);
            Form_field($$renderer4, {
              label: "Nominal (Rp):",
              children: prevent_snippet_stringification(($$renderer5) => {
                Input($$renderer5, {
                  type: "number",
                  required: true,
                  placeholder: "0",
                  class: "font-mono font-bold",
                  get value() {
                    return amount;
                  },
                  set value($$value) {
                    amount = $$value;
                    $$settled = false;
                  }
                });
              })
            });
            $$renderer4.push(`<!----> `);
            Form_field($$renderer4, {
              label: "Keterangan:",
              children: prevent_snippet_stringification(($$renderer5) => {
                Input($$renderer5, {
                  type: "text",
                  placeholder: "Cth: Beli Gas Elpiji 3kg",
                  get value() {
                    return desc;
                  },
                  set value($$value) {
                    desc = $$value;
                    $$settled = false;
                  }
                });
              })
            });
            $$renderer4.push(`<!----> <div class="border-t border-slate-100 pt-3 flex items-center gap-2">`);
            push_element($$renderer4, "div", 163, 4);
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
              variant: "red",
              size: "sm",
              icon: "save",
              class: "w-2/3 shadow-card font-bold",
              children: prevent_snippet_stringification(($$renderer5) => {
                $$renderer5.push(`<!---->${escape_html(editingEntry ? "Simpan Perubahan" : "Simpan Catatan")}`);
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
    Cashflow_modal
  );
}
Cashflow_modal.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};
Cashflow_view[FILENAME] = "src/lib/features/cashflow/components/cashflow-view.svelte";
function Cashflow_view($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let modalOpen = false;
      let editingEntry = null;
      const cashflow = derived(() => posDb.cashflow);
      function openAddCashflow() {
        editingEntry = null;
        modalOpen = true;
      }
      function handleExportCsv() {
        let csv = "Waktu,Jenis,Kategori,Keterangan,Kasir,Nominal\n";
        cashflow().forEach((c) => {
          csv += `"${c.time}","${c.type}","${c.category}","${c.desc}","${c.cashierName}",${c.amount}
`;
        });
        downloadCsv(csv, "WarmindoPOS-Buku-Kas.csv");
        toastStore.success("File CSV Buku Kas berhasil diunduh!");
      }
      let $$settled = true;
      let $$inner_renderer;
      function $$render_inner($$renderer3) {
        $$renderer3.push(`<div class="w-full">`);
        push_element($$renderer3, "div", 44, 0);
        $$renderer3.push(`<div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-5">`);
        push_element($$renderer3, "div", 46, 2);
        $$renderer3.push(`<div>`);
        push_element($$renderer3, "div", 47, 4);
        $$renderer3.push(`<h2 class="text-lg font-extrabold text-slate-900">`);
        push_element($$renderer3, "h2", 48, 6);
        $$renderer3.push(`Buku Kas &amp; Pengeluaran Warung</h2>`);
        pop_element();
        $$renderer3.push(` <p class="text-xs text-slate-500">`);
        push_element($$renderer3, "p", 49, 6);
        $$renderer3.push(`Catat belanja operasional harian yang langsung sinkron dengan kas bersih.</p>`);
        pop_element();
        $$renderer3.push(`</div>`);
        pop_element();
        $$renderer3.push(` <div class="flex items-center gap-2">`);
        push_element($$renderer3, "div", 53, 4);
        Button($$renderer3, {
          variant: "outline",
          size: "sm",
          icon: "download",
          onclick: handleExportCsv,
          children: prevent_snippet_stringification(($$renderer4) => {
            $$renderer4.push(`<!---->Unduh CSV`);
          })
        });
        $$renderer3.push(`<!----> `);
        Button($$renderer3, {
          variant: "red",
          size: "sm",
          icon: "add_circle",
          class: "shadow-card font-bold",
          onclick: openAddCashflow,
          children: prevent_snippet_stringification(($$renderer4) => {
            $$renderer4.push(`<!---->Catat Arus Kas`);
          })
        });
        $$renderer3.push(`<!----></div>`);
        pop_element();
        $$renderer3.push(`</div>`);
        pop_element();
        $$renderer3.push(` <div class="bg-white rounded-xl border border-slate-200 shadow-card overflow-hidden w-full">`);
        push_element($$renderer3, "div", 75, 2);
        {
          let header = function($$renderer4) {
            validate_snippet_args($$renderer4);
            $$renderer4.push(`<tr class="border-b border-slate-200 bg-slate-50 text-slate-600 uppercase font-bold text-[10px]">`);
            push_element($$renderer4, "tr", 78, 8);
            $$renderer4.push(`<th class="py-3 px-4">`);
            push_element($$renderer4, "th", 79, 10);
            $$renderer4.push(`Waktu</th>`);
            pop_element();
            $$renderer4.push(`<th class="py-3 px-4">`);
            push_element($$renderer4, "th", 80, 10);
            $$renderer4.push(`Jenis</th>`);
            pop_element();
            $$renderer4.push(`<th class="py-3 px-4">`);
            push_element($$renderer4, "th", 81, 10);
            $$renderer4.push(`Kategori</th>`);
            pop_element();
            $$renderer4.push(`<th class="py-3 px-4">`);
            push_element($$renderer4, "th", 82, 10);
            $$renderer4.push(`Keterangan</th>`);
            pop_element();
            $$renderer4.push(`<th class="py-3 px-4">`);
            push_element($$renderer4, "th", 83, 10);
            $$renderer4.push(`Dicatat Oleh</th>`);
            pop_element();
            $$renderer4.push(`<th class="py-3 px-4 font-mono text-right">`);
            push_element($$renderer4, "th", 84, 10);
            $$renderer4.push(`Nominal</th>`);
            pop_element();
            $$renderer4.push(`<th class="py-3 px-4 text-right">`);
            push_element($$renderer4, "th", 85, 10);
            $$renderer4.push(`Aksi</th>`);
            pop_element();
            $$renderer4.push(`</tr>`);
            pop_element();
          }, body = function($$renderer4) {
            validate_snippet_args($$renderer4);
            $$renderer4.push(`<!--[-->`);
            const each_array = ensure_array_like(cashflow());
            for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
              let cf = each_array[$$index];
              $$renderer4.push(`<tr class="hover:bg-slate-50 transition-colors">`);
              push_element($$renderer4, "tr", 91, 10);
              $$renderer4.push(`<td class="py-3 px-4 font-mono text-xs text-slate-500">`);
              push_element($$renderer4, "td", 92, 12);
              $$renderer4.push(`${escape_html(cf.time)}</td>`);
              pop_element();
              $$renderer4.push(`<td class="py-3 px-4">`);
              push_element($$renderer4, "td", 93, 12);
              $$renderer4.push(`<span${attr_class(`inline-flex items-center gap-0.5 px-2 py-0.5 rounded text-[9px] font-bold ${cf.type === "Pemasukan" ? "bg-emerald-100 text-emerald-800" : "bg-red-100 text-brand-red"}`)}>`);
              push_element($$renderer4, "span", 94, 14);
              $$renderer4.push(`${escape_html(cf.type)}</span>`);
              pop_element();
              $$renderer4.push(`</td>`);
              pop_element();
              $$renderer4.push(`<td class="py-3 px-4 font-semibold text-slate-800">`);
              push_element($$renderer4, "td", 98, 12);
              $$renderer4.push(`${escape_html(cf.category)}</td>`);
              pop_element();
              $$renderer4.push(`<td class="py-3 px-4 text-slate-600">`);
              push_element($$renderer4, "td", 99, 12);
              $$renderer4.push(`${escape_html(cf.desc)}</td>`);
              pop_element();
              $$renderer4.push(`<td class="py-3 px-4 text-slate-500 font-medium">`);
              push_element($$renderer4, "td", 100, 12);
              $$renderer4.push(`${escape_html(cf.cashierName || "Owner")}</td>`);
              pop_element();
              $$renderer4.push(`<td${attr_class(`py-3 px-4 text-right font-mono font-bold tabular-nums ${cf.type === "Pemasukan" ? "text-brand-green" : "text-brand-red"}`)}>`);
              push_element($$renderer4, "td", 101, 12);
              $$renderer4.push(`${escape_html(cf.type === "Pemasukan" ? "+" : "-")}${escape_html(formatRupiah(cf.amount))}</td>`);
              pop_element();
              $$renderer4.push(`<td class="py-3 px-4 text-right">`);
              push_element($$renderer4, "td", 104, 12);
              $$renderer4.push(`<div class="flex items-center justify-end gap-1">`);
              push_element($$renderer4, "div", 105, 14);
              $$renderer4.push(`<button type="button" aria-label="Edit Catatan Kas" class="p-1 rounded text-slate-400 hover:text-brand-blue hover:bg-blue-50 cursor-pointer" title="Edit Catatan Kas">`);
              push_element($$renderer4, "button", 106, 16);
              Icon($$renderer4, { name: "edit", class: "text-[16px]" });
              $$renderer4.push(`<!----></button>`);
              pop_element();
              $$renderer4.push(` <button type="button" aria-label="Hapus Catatan Kas" class="p-1 rounded text-slate-400 hover:text-brand-red hover:bg-red-50 cursor-pointer" title="Hapus Catatan Kas">`);
              push_element($$renderer4, "button", 115, 16);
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
            isEmpty: cashflow().length === 0,
            emptyTitle: "Belum Ada Catatan Kas",
            header,
            body
          });
        }
        $$renderer3.push(`<!----></div>`);
        pop_element();
        $$renderer3.push(`</div>`);
        pop_element();
        $$renderer3.push(` `);
        Cashflow_modal($$renderer3, {
          editingEntry,
          onclose: () => modalOpen = false,
          get open() {
            return modalOpen;
          },
          set open($$value) {
            modalOpen = $$value;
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
    Cashflow_view
  );
}
Cashflow_view.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};
_page[FILENAME] = "src/routes/owner/cashflow/+page.svelte";
function _page($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      Cashflow_view($$renderer2);
    },
    _page
  );
}
_page.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};

export { _page as default };
//# sourceMappingURL=_page.svelte-DfvvasG4.js.map
