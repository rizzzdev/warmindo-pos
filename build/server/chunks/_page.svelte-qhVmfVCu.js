import { p as prevent_snippet_stringification, k as ensure_array_like, e as escape_html, b as attr_class, d as derived, F as FILENAME } from './index.js-CqOAbHPq.js';
import { I as Icon } from './icon-BayBWF83.js';
import { D as Data_table } from './data-table-Bi_OYoPm.js';
import { R as Receipt_modal } from './receipt-modal-BBrVV728.js';
import { p as posDb } from './pos-db.svelte-Bd6WnviW.js';
import { a as authStore } from './auth.store.svelte-BrWShx9m.js';
import { f as formatRupiah } from './currency.util-OStsh6Uh.js';
import { p as push_element, a as pop_element, v as validate_snippet_args } from './dev-JjV5T70m.js';
import './button-DpViPgLF.js';
import './modal-C3C2HU5l.js';
import './thermal-receipt-CBd35vwx.js';
import './toast.store.svelte-BMol59kN.js';
import 'uuidv7';
import './ingredient.domain-BqtC3Vp8.js';
import './client-Bdncrg2f.js';

Cashier_history_view[FILENAME] = "src/lib/features/cashier-history/components/cashier-history-view.svelte";
function Cashier_history_view($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      const user = derived(() => authStore.currentUser);
      const myTransactions = derived(() => posDb.transactions.filter((t) => !user() || t.cashierId === user().id));
      $$renderer2.push(`<div class="w-full">`);
      push_element($$renderer2, "div", 24, 0);
      $$renderer2.push(`<div class="flex items-center justify-between mb-5">`);
      push_element($$renderer2, "div", 25, 2);
      $$renderer2.push(`<div>`);
      push_element($$renderer2, "div", 26, 4);
      $$renderer2.push(`<h2 class="text-lg font-extrabold text-slate-900">`);
      push_element($$renderer2, "h2", 27, 6);
      $$renderer2.push(`Riwayat Transaksi Shift Saya</h2>`);
      pop_element();
      $$renderer2.push(` <p class="text-xs text-slate-500">`);
      push_element($$renderer2, "p", 28, 6);
      $$renderer2.push(`Daftar nota penjualan yang dicetak pada shift aktif Anda.</p>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` `);
      {
        let header = function($$renderer3) {
          validate_snippet_args($$renderer3);
          $$renderer3.push(`<tr class="border-b border-slate-200 bg-slate-50 text-slate-600 uppercase font-bold text-[10px]">`);
          push_element($$renderer3, "tr", 39, 6);
          $$renderer3.push(`<th class="py-3 px-4">`);
          push_element($$renderer3, "th", 40, 8);
          $$renderer3.push(`No. Nota</th>`);
          pop_element();
          $$renderer3.push(`<th class="py-3 px-4">`);
          push_element($$renderer3, "th", 41, 8);
          $$renderer3.push(`Waktu</th>`);
          pop_element();
          $$renderer3.push(`<th class="py-3 px-4">`);
          push_element($$renderer3, "th", 42, 8);
          $$renderer3.push(`Pelanggan</th>`);
          pop_element();
          $$renderer3.push(`<th class="py-3 px-4">`);
          push_element($$renderer3, "th", 43, 8);
          $$renderer3.push(`Rincian Menu</th>`);
          pop_element();
          $$renderer3.push(`<th class="py-3 px-4">`);
          push_element($$renderer3, "th", 44, 8);
          $$renderer3.push(`Metode</th>`);
          pop_element();
          $$renderer3.push(`<th class="py-3 px-4 text-right">`);
          push_element($$renderer3, "th", 45, 8);
          $$renderer3.push(`Total</th>`);
          pop_element();
          $$renderer3.push(`<th class="py-3 px-4 text-center">`);
          push_element($$renderer3, "th", 46, 8);
          $$renderer3.push(`Struk</th>`);
          pop_element();
          $$renderer3.push(`</tr>`);
          pop_element();
        }, body = function($$renderer3) {
          validate_snippet_args($$renderer3);
          $$renderer3.push(`<!--[-->`);
          const each_array = ensure_array_like(myTransactions());
          for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
            let tx = each_array[$$index];
            $$renderer3.push(`<tr class="hover:bg-slate-50 transition-colors">`);
            push_element($$renderer3, "tr", 52, 8);
            $$renderer3.push(`<td class="py-3 px-4 font-mono font-bold text-brand-red">`);
            push_element($$renderer3, "td", 53, 10);
            $$renderer3.push(`#${escape_html(tx.invoice)}</td>`);
            pop_element();
            $$renderer3.push(`<td class="py-3 px-4 font-mono text-xs text-slate-500">`);
            push_element($$renderer3, "td", 54, 10);
            $$renderer3.push(`${escape_html(tx.time)}</td>`);
            pop_element();
            $$renderer3.push(`<td class="py-3 px-4 font-semibold text-slate-800">`);
            push_element($$renderer3, "td", 55, 10);
            $$renderer3.push(`${escape_html(tx.customerName || "Umum")}</td>`);
            pop_element();
            $$renderer3.push(`<td class="py-3 px-4 font-medium text-slate-800">`);
            push_element($$renderer3, "td", 56, 10);
            $$renderer3.push(`${escape_html(tx.items)}</td>`);
            pop_element();
            $$renderer3.push(`<td class="py-3 px-4">`);
            push_element($$renderer3, "td", 57, 10);
            $$renderer3.push(`<span${attr_class(`inline-block px-2 py-0.5 rounded text-[9px] font-bold ${tx.method === "QRIS" ? "bg-sky-100 text-sky-800" : "bg-emerald-100 text-emerald-800"}`)}>`);
            push_element($$renderer3, "span", 58, 12);
            $$renderer3.push(`${escape_html(tx.method)}</span>`);
            pop_element();
            $$renderer3.push(`</td>`);
            pop_element();
            $$renderer3.push(`<td class="py-3 px-4 text-right font-mono font-extrabold text-slate-900 tabular-nums">`);
            push_element($$renderer3, "td", 62, 10);
            $$renderer3.push(`${escape_html(formatRupiah(tx.total))}</td>`);
            pop_element();
            $$renderer3.push(`<td class="py-3 px-4 text-center">`);
            push_element($$renderer3, "td", 65, 10);
            $$renderer3.push(`<button type="button" aria-label="Lihat Struk" class="p-1 rounded text-slate-500 hover:text-brand-red hover:bg-slate-100 transition-colors cursor-pointer">`);
            push_element($$renderer3, "button", 66, 12);
            Icon($$renderer3, { name: "receipt", class: "text-[16px]" });
            $$renderer3.push(`<!----></button>`);
            pop_element();
            $$renderer3.push(`</td>`);
            pop_element();
            $$renderer3.push(`</tr>`);
            pop_element();
          }
          $$renderer3.push(`<!--]-->`);
        };
        prevent_snippet_stringification(header);
        prevent_snippet_stringification(body);
        Data_table($$renderer2, {
          isEmpty: myTransactions().length === 0,
          emptyIcon: "receipt_long",
          emptyTitle: "Belum Ada Transaksi",
          emptySubtitle: "Belum ada transaksi yang tercatat pada shift Anda saat ini.",
          header,
          body
        });
      }
      $$renderer2.push(`<!----></div>`);
      pop_element();
      $$renderer2.push(` `);
      Receipt_modal($$renderer2);
      $$renderer2.push(`<!---->`);
    },
    Cashier_history_view
  );
}
Cashier_history_view.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};
_page[FILENAME] = "src/routes/cashier/history/+page.svelte";
function _page($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      Cashier_history_view($$renderer2);
    },
    _page
  );
}
_page.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};

export { _page as default };
//# sourceMappingURL=_page.svelte-qhVmfVCu.js.map
