import { p as prevent_snippet_stringification, g as stringify, e as escape_html, d as derived, b as attr_class, k as ensure_array_like, F as FILENAME } from './index.js-CqOAbHPq.js';
import { I as Icon } from './icon-BayBWF83.js';
import { B as Button } from './button-DpViPgLF.js';
import { f as formatRupiah } from './currency.util-OStsh6Uh.js';
import { p as push_element, a as pop_element, v as validate_snippet_args } from './dev-JjV5T70m.js';
import { D as Data_table } from './data-table-Bi_OYoPm.js';
import { R as Receipt_modal } from './receipt-modal-BBrVV728.js';
import { p as posDb } from './pos-db.svelte-Bd6WnviW.js';
import { t as toastStore } from './toast.store.svelte-BMol59kN.js';
import './auth.store.svelte-BrWShx9m.js';
import { d as downloadCsv } from './export-csv.util-D0ZeHUu3.js';
import { D as Dropdown_select } from './dropdown-select-CRd_cyMn.js';
import './modal-C3C2HU5l.js';
import './thermal-receipt-CBd35vwx.js';
import 'uuidv7';
import './ingredient.domain-BqtC3Vp8.js';
import './client-Bdncrg2f.js';

Stat_card[FILENAME] = "src/lib/components/molecules/stat-card.svelte";
function Stat_card($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let {
        title,
        amount,
        icon,
        subtitle,
        variant = "green",
        class: className = ""
      } = $$props;
      const colorStyles = {
        green: {
          text: "text-brand-green",
          icon: "text-brand-green",
          bg: "bg-white"
        },
        red: {
          text: "text-brand-red",
          icon: "text-brand-red",
          bg: "bg-white"
        },
        blue: {
          text: "text-brand-blue",
          icon: "text-brand-blue",
          bg: "bg-gradient-to-br from-white via-white to-blue-50/40"
        }
      };
      const style = derived(() => colorStyles[variant]);
      $$renderer2.push(`<div${attr_class(`p-4 rounded-xl border border-slate-200 shadow-card ${stringify(style().bg)} ${stringify(className)}`)}>`);
      push_element($$renderer2, "div", 44, 0);
      $$renderer2.push(`<div class="flex items-center justify-between text-slate-500 text-xs font-semibold mb-1">`);
      push_element($$renderer2, "div", 45, 2);
      $$renderer2.push(`<span>`);
      push_element($$renderer2, "span", 46, 4);
      $$renderer2.push(`${escape_html(title)}</span>`);
      pop_element();
      $$renderer2.push(` `);
      Icon($$renderer2, { name: icon, class: `${stringify(style().icon)} text-xl` });
      $$renderer2.push(`<!----></div>`);
      pop_element();
      $$renderer2.push(` <p${attr_class(`text-xl sm:text-2xl font-extrabold font-mono tabular-nums ${stringify(style().text)}`)}>`);
      push_element($$renderer2, "p", 49, 2);
      $$renderer2.push(`${escape_html(formatRupiah(amount))}</p>`);
      pop_element();
      $$renderer2.push(` `);
      if (subtitle) {
        $$renderer2.push(`<!--[0--><span class="text-[11px] text-slate-400 mt-1 block">`);
        push_element($$renderer2, "span", 53, 4);
        $$renderer2.push(`${escape_html(subtitle)}</span>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--></div>`);
      pop_element();
    },
    Stat_card
  );
}
Stat_card.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};
Audit_reports_view[FILENAME] = "src/lib/features/audit-reports/components/audit-reports-view.svelte";
function Audit_reports_view($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let selectedCashierId = "ALL";
      let selectedShift = "ALL";
      const cashiers = derived(() => posDb.users.filter((u) => u.roles.includes("cashier")));
      const shifts = derived(() => posDb.shifts);
      const cashierOptions = derived(() => [
        { value: "ALL", label: "Semua Kasir", icon: "groups" },
        ...cashiers().map((c) => ({
          value: c.id,
          label: c.name,
          icon: "point_of_sale",
          badge: c.shift.split(" ")[0],
          subtitle: c.shift
        }))
      ]);
      const shiftOptions = derived(() => [
        { value: "ALL", label: "Semua Shift", icon: "schedule" },
        ...shifts().map((s) => ({
          value: s.name,
          label: s.name,
          icon: "access_time",
          badge: `${s.start} - ${s.end}`,
          subtitle: `Total: ${s.totalHours}`
        }))
      ]);
      const filteredTransactions = derived(() => posDb.transactions.filter((t) => {
        const matchCashier = selectedCashierId === "ALL" || t.cashierId === selectedCashierId;
        const matchShift = selectedShift === "ALL" || t.shift.includes(selectedShift);
        return matchCashier && matchShift;
      }));
      const filteredCashflow = derived(() => posDb.cashflow.filter((c) => {
        const matchCashier = selectedCashierId === "ALL" || c.cashierId === selectedCashierId;
        const matchShift = selectedShift === "ALL" || c.shift.includes(selectedShift);
        return matchCashier && matchShift;
      }));
      const totalIncome = derived(() => filteredTransactions().reduce((sum, t) => sum + t.total, 0));
      const totalExpense = derived(() => filteredCashflow().filter((c) => c.type === "Pengeluaran").reduce((sum, c) => sum + c.amount, 0));
      const netCash = derived(() => totalIncome() - totalExpense());
      function handleExportCsv() {
        let csv = "No Nota,Waktu,Kasir,Shift,Pelanggan,Rincian Menu,Metode Bayar,Total\n";
        filteredTransactions().forEach((t) => {
          csv += `"${t.invoice}","${t.time}","${t.cashierName}","${t.shift}","${t.customerName || "Umum"}","${t.items}","${t.method}",${t.total}
`;
        });
        downloadCsv(csv, "WarmindoPOS-Audit-Shift.csv");
        toastStore.success("File CSV Audit berhasil diunduh!");
      }
      let $$settled = true;
      let $$inner_renderer;
      function $$render_inner($$renderer3) {
        $$renderer3.push(`<div class="w-full">`);
        push_element($$renderer3, "div", 86, 0);
        $$renderer3.push(`<div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-5">`);
        push_element($$renderer3, "div", 88, 2);
        $$renderer3.push(`<div>`);
        push_element($$renderer3, "div", 89, 4);
        $$renderer3.push(`<h2 class="text-lg font-extrabold text-slate-900">`);
        push_element($$renderer3, "h2", 90, 6);
        $$renderer3.push(`Audit Omzet &amp; Kas Per Shift</h2>`);
        pop_element();
        $$renderer3.push(` <p class="text-xs text-slate-500">`);
        push_element($$renderer3, "p", 91, 6);
        $$renderer3.push(`Pantau omzet, belanja operasional, dan setoran kas bersih dari kasir &amp; shift.</p>`);
        pop_element();
        $$renderer3.push(`</div>`);
        pop_element();
        $$renderer3.push(` `);
        Button($$renderer3, {
          variant: "outline",
          size: "sm",
          icon: "download",
          onclick: handleExportCsv,
          children: prevent_snippet_stringification(($$renderer4) => {
            $$renderer4.push(`<!---->Ekspor CSV`);
          })
        });
        $$renderer3.push(`<!----></div>`);
        pop_element();
        $$renderer3.push(` <div class="bg-white p-3.5 rounded-xl border border-slate-200 shadow-subtle mb-5 flex flex-col sm:flex-row items-center gap-3 w-full">`);
        push_element($$renderer3, "div", 106, 2);
        $$renderer3.push(`<div class="flex-1 w-full">`);
        push_element($$renderer3, "div", 107, 4);
        $$renderer3.push(`<label for="audit-filter-cashier" class="block text-[11px] font-bold text-slate-700 mb-1">`);
        push_element($$renderer3, "label", 108, 6);
        $$renderer3.push(`Filter Staf Kasir:</label>`);
        pop_element();
        $$renderer3.push(` `);
        Dropdown_select($$renderer3, {
          id: "audit-filter-cashier",
          options: cashierOptions(),
          placeholder: "Pilih Kasir...",
          get value() {
            return selectedCashierId;
          },
          set value($$value) {
            selectedCashierId = $$value;
            $$settled = false;
          }
        });
        $$renderer3.push(`<!----></div>`);
        pop_element();
        $$renderer3.push(` <div class="flex-1 w-full">`);
        push_element($$renderer3, "div", 119, 4);
        $$renderer3.push(`<label for="audit-filter-shift" class="block text-[11px] font-bold text-slate-700 mb-1">`);
        push_element($$renderer3, "label", 120, 6);
        $$renderer3.push(`Filter Shift:</label>`);
        pop_element();
        $$renderer3.push(` `);
        Dropdown_select($$renderer3, {
          id: "audit-filter-shift",
          options: shiftOptions(),
          placeholder: "Pilih Shift...",
          get value() {
            return selectedShift;
          },
          set value($$value) {
            selectedShift = $$value;
            $$settled = false;
          }
        });
        $$renderer3.push(`<!----></div>`);
        pop_element();
        $$renderer3.push(`</div>`);
        pop_element();
        $$renderer3.push(` <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-5 w-full">`);
        push_element($$renderer3, "div", 133, 2);
        Stat_card($$renderer3, {
          title: "Pendapatan / Omzet",
          amount: totalIncome(),
          icon: "payments",
          variant: "green",
          subtitle: `${stringify(filteredTransactions().length)} Pesanan Selesai`
        });
        $$renderer3.push(`<!----> `);
        Stat_card($$renderer3, {
          title: "Pengeluaran Belanja",
          amount: totalExpense(),
          icon: "shopping_bag",
          variant: "red",
          subtitle: "Belanja bahan & operasional shift"
        });
        $$renderer3.push(`<!----> `);
        Stat_card($$renderer3, {
          title: "Setoran Kas Bersih",
          amount: netCash(),
          icon: "account_balance_wallet",
          variant: "blue",
          subtitle: "Uang fisik wajib disetor ke Owner"
        });
        $$renderer3.push(`<!----></div>`);
        pop_element();
        $$renderer3.push(` <div class="bg-white rounded-xl border border-slate-200 shadow-card overflow-hidden w-full">`);
        push_element($$renderer3, "div", 158, 2);
        $$renderer3.push(`<div class="p-3.5 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">`);
        push_element($$renderer3, "div", 159, 4);
        $$renderer3.push(`<h3 class="font-bold text-slate-900 text-xs sm:text-sm">`);
        push_element($$renderer3, "h3", 160, 6);
        $$renderer3.push(`Rincian Transaksi Shift Terpilih</h3>`);
        pop_element();
        $$renderer3.push(` <span class="text-[11px] text-slate-400">`);
        push_element($$renderer3, "span", 161, 6);
        $$renderer3.push(`Menampilkan ${escape_html(filteredTransactions().length)} Transaksi</span>`);
        pop_element();
        $$renderer3.push(`</div>`);
        pop_element();
        $$renderer3.push(` `);
        {
          let header = function($$renderer4) {
            validate_snippet_args($$renderer4);
            $$renderer4.push(`<tr class="border-b border-slate-200 bg-slate-50 text-slate-600 uppercase font-bold text-[10px]">`);
            push_element($$renderer4, "tr", 173, 8);
            $$renderer4.push(`<th class="py-3 px-4">`);
            push_element($$renderer4, "th", 174, 10);
            $$renderer4.push(`No. Nota</th>`);
            pop_element();
            $$renderer4.push(`<th class="py-3 px-4">`);
            push_element($$renderer4, "th", 175, 10);
            $$renderer4.push(`Waktu</th>`);
            pop_element();
            $$renderer4.push(`<th class="py-3 px-4">`);
            push_element($$renderer4, "th", 176, 10);
            $$renderer4.push(`Kasir &amp; Shift</th>`);
            pop_element();
            $$renderer4.push(`<th class="py-3 px-4">`);
            push_element($$renderer4, "th", 177, 10);
            $$renderer4.push(`Pelanggan</th>`);
            pop_element();
            $$renderer4.push(`<th class="py-3 px-4">`);
            push_element($$renderer4, "th", 178, 10);
            $$renderer4.push(`Rincian Menu</th>`);
            pop_element();
            $$renderer4.push(`<th class="py-3 px-4">`);
            push_element($$renderer4, "th", 179, 10);
            $$renderer4.push(`Metode</th>`);
            pop_element();
            $$renderer4.push(`<th class="py-3 px-4 text-right">`);
            push_element($$renderer4, "th", 180, 10);
            $$renderer4.push(`Total</th>`);
            pop_element();
            $$renderer4.push(`<th class="py-3 px-4 text-center">`);
            push_element($$renderer4, "th", 181, 10);
            $$renderer4.push(`Struk</th>`);
            pop_element();
            $$renderer4.push(`</tr>`);
            pop_element();
          }, body = function($$renderer4) {
            validate_snippet_args($$renderer4);
            $$renderer4.push(`<!--[-->`);
            const each_array = ensure_array_like(filteredTransactions());
            for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
              let tx = each_array[$$index];
              $$renderer4.push(`<tr class="hover:bg-slate-50 transition-colors">`);
              push_element($$renderer4, "tr", 187, 10);
              $$renderer4.push(`<td class="py-3 px-4 font-mono font-bold text-brand-red">`);
              push_element($$renderer4, "td", 188, 12);
              $$renderer4.push(`#${escape_html(tx.invoice)}</td>`);
              pop_element();
              $$renderer4.push(`<td class="py-3 px-4 font-mono text-xs text-slate-500">`);
              push_element($$renderer4, "td", 189, 12);
              $$renderer4.push(`${escape_html(tx.time)}</td>`);
              pop_element();
              $$renderer4.push(`<td class="py-3 px-4">`);
              push_element($$renderer4, "td", 190, 12);
              $$renderer4.push(`<div class="font-bold text-slate-800">`);
              push_element($$renderer4, "div", 191, 14);
              $$renderer4.push(`${escape_html(tx.cashierName)}</div>`);
              pop_element();
              $$renderer4.push(` <div class="text-[10px] text-slate-400">`);
              push_element($$renderer4, "div", 192, 14);
              $$renderer4.push(`${escape_html(tx.shift)}</div>`);
              pop_element();
              $$renderer4.push(`</td>`);
              pop_element();
              $$renderer4.push(`<td class="py-3 px-4 font-semibold text-slate-800">`);
              push_element($$renderer4, "td", 194, 12);
              $$renderer4.push(`${escape_html(tx.customerName || "Umum")}</td>`);
              pop_element();
              $$renderer4.push(`<td class="py-3 px-4 font-medium text-slate-700">`);
              push_element($$renderer4, "td", 195, 12);
              $$renderer4.push(`${escape_html(tx.items)}</td>`);
              pop_element();
              $$renderer4.push(`<td class="py-3 px-4">`);
              push_element($$renderer4, "td", 196, 12);
              $$renderer4.push(`<span${attr_class(`inline-block px-2 py-0.5 rounded text-[9px] font-bold ${tx.method === "QRIS" ? "bg-sky-100 text-sky-800" : "bg-emerald-100 text-emerald-800"}`)}>`);
              push_element($$renderer4, "span", 197, 14);
              $$renderer4.push(`${escape_html(tx.method)}</span>`);
              pop_element();
              $$renderer4.push(`</td>`);
              pop_element();
              $$renderer4.push(`<td class="py-3 px-4 text-right font-mono font-extrabold text-slate-900 tabular-nums">`);
              push_element($$renderer4, "td", 201, 12);
              $$renderer4.push(`${escape_html(formatRupiah(tx.total))}</td>`);
              pop_element();
              $$renderer4.push(`<td class="py-3 px-4 text-center">`);
              push_element($$renderer4, "td", 204, 12);
              $$renderer4.push(`<button type="button" aria-label="Lihat Struk" class="p-1 rounded text-slate-500 hover:text-brand-red hover:bg-slate-100 transition-colors cursor-pointer">`);
              push_element($$renderer4, "button", 205, 14);
              Icon($$renderer4, { name: "receipt", class: "text-[16px]" });
              $$renderer4.push(`<!----></button>`);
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
            isEmpty: filteredTransactions().length === 0,
            emptyIcon: "monitoring",
            emptyTitle: "Tidak Ada Transaksi",
            emptySubtitle: "Tidak ada catatan transaksi yang sesuai dengan filter kasir & shift yang dipilih.",
            header,
            body
          });
        }
        $$renderer3.push(`<!----></div>`);
        pop_element();
        $$renderer3.push(`</div>`);
        pop_element();
        $$renderer3.push(` `);
        Receipt_modal($$renderer3);
        $$renderer3.push(`<!---->`);
      }
      do {
        $$settled = true;
        $$inner_renderer = $$renderer2.copy();
        $$render_inner($$inner_renderer);
      } while (!$$settled);
      $$renderer2.subsume($$inner_renderer);
    },
    Audit_reports_view
  );
}
Audit_reports_view.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};
_page[FILENAME] = "src/routes/owner/audit-reports/+page.svelte";
function _page($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      Audit_reports_view($$renderer2);
    },
    _page
  );
}
_page.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};

export { _page as default };
//# sourceMappingURL=_page.svelte-CVIFEKKD.js.map
