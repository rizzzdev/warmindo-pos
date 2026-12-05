import { e as escape_html, d as derived, F as FILENAME } from './index.js-CqOAbHPq.js';
import { I as Icon } from './icon-BayBWF83.js';
import { f as formatRupiah } from './currency.util-OStsh6Uh.js';
import { p as posDb } from './pos-db.svelte-Bd6WnviW.js';
import { p as push_element, a as pop_element } from './dev-JjV5T70m.js';

Thermal_receipt[FILENAME] = "src/lib/components/molecules/thermal-receipt.svelte";
function Thermal_receipt($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let { storeProfile, transaction, givenAmount = 0, changeAmount = 0 } = $$props;
      const activeProfile = derived(() => ({
        name: storeProfile?.name || posDb.storeProfile?.name || "WARMINDO JOSS",
        address: storeProfile?.address ?? posDb.storeProfile?.address ?? "Jl. Selera Nusantara No. 88, Kota",
        phone: storeProfile?.phone ?? posDb.storeProfile?.phone ?? "",
        footerMessage: storeProfile?.footerMessage ?? posDb.storeProfile?.footerMessage ?? "Terima Kasih Atas Kunjungan Anda!"
      }));
      const tx = derived(() => transaction || {
        invoice: "WM-0830-001",
        time: "21:35",
        customerName: "Kak Dito Pratama",
        cashierName: "Siti Rahma (Shift 2)",
        items: "2x Indomie Goreng + Telur, 1x Es Teh Manis, 1x Kerupuk",
        method: "QRIS / Tunai",
        total: 32e3
      });
      const displayGiven = derived(() => givenAmount || (transaction ? tx().total : 5e4));
      const displayChange = derived(() => changeAmount || (transaction ? 0 : 18e3));
      $$renderer2.push(`<div id="receipt-print-area" class="bg-slate-50 p-4 rounded-xl border border-slate-200 font-mono text-xs text-slate-800 space-y-2.5 shadow-inner">`);
      push_element($$renderer2, "div", 44, 0);
      $$renderer2.push(`<div class="text-center pb-2 border-b border-dashed border-slate-300">`);
      push_element($$renderer2, "div", 46, 2);
      $$renderer2.push(`<div class="flex items-center justify-center gap-1 font-bold text-sm text-slate-900">`);
      push_element($$renderer2, "div", 47, 4);
      Icon($$renderer2, { name: "ramen_dining", class: "text-base" });
      $$renderer2.push(`<!----> ${escape_html(activeProfile().name.toUpperCase())}</div>`);
      pop_element();
      $$renderer2.push(` <p class="text-[9px] text-slate-500 mt-0.5">`);
      push_element($$renderer2, "p", 50, 4);
      $$renderer2.push(`${escape_html(activeProfile().address)}</p>`);
      pop_element();
      $$renderer2.push(` `);
      if (activeProfile().phone) {
        $$renderer2.push(`<!--[0--><p class="text-[8.5px] text-slate-500">`);
        push_element($$renderer2, "p", 52, 6);
        $$renderer2.push(`Telp/WA: ${escape_html(activeProfile().phone)}</p>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--></div>`);
      pop_element();
      $$renderer2.push(` <div class="text-[10px] space-y-0.5 border-b border-dashed border-slate-300 pb-2">`);
      push_element($$renderer2, "div", 57, 2);
      $$renderer2.push(`<div class="flex justify-between">`);
      push_element($$renderer2, "div", 58, 4);
      $$renderer2.push(`<span>`);
      push_element($$renderer2, "span", 59, 6);
      $$renderer2.push(`No. Nota:</span>`);
      pop_element();
      $$renderer2.push(` <span class="font-bold">`);
      push_element($$renderer2, "span", 60, 6);
      $$renderer2.push(`#${escape_html(tx().invoice)}</span>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <div class="flex justify-between">`);
      push_element($$renderer2, "div", 62, 4);
      $$renderer2.push(`<span>`);
      push_element($$renderer2, "span", 63, 6);
      $$renderer2.push(`Waktu:</span>`);
      pop_element();
      $$renderer2.push(` <span>`);
      push_element($$renderer2, "span", 64, 6);
      $$renderer2.push(`29/08/2026 ${escape_html(tx().time)}</span>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <div class="flex justify-between">`);
      push_element($$renderer2, "div", 66, 4);
      $$renderer2.push(`<span>`);
      push_element($$renderer2, "span", 67, 6);
      $$renderer2.push(`Pelanggan:</span>`);
      pop_element();
      $$renderer2.push(` <span class="font-bold">`);
      push_element($$renderer2, "span", 68, 6);
      $$renderer2.push(`${escape_html(tx().customerName || "Umum")}</span>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <div class="flex justify-between">`);
      push_element($$renderer2, "div", 70, 4);
      $$renderer2.push(`<span>`);
      push_element($$renderer2, "span", 71, 6);
      $$renderer2.push(`Kasir:</span>`);
      pop_element();
      $$renderer2.push(` <span>`);
      push_element($$renderer2, "span", 72, 6);
      $$renderer2.push(`${escape_html(tx().cashierName || "Kasir")}</span>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <div class="space-y-1 border-b border-dashed border-slate-300 pb-2 text-[10px]">`);
      push_element($$renderer2, "div", 77, 2);
      $$renderer2.push(`<div class="flex justify-between font-bold">`);
      push_element($$renderer2, "div", 78, 4);
      $$renderer2.push(`<span>`);
      push_element($$renderer2, "span", 79, 6);
      $$renderer2.push(`Pesanan</span>`);
      pop_element();
      $$renderer2.push(` <span>`);
      push_element($$renderer2, "span", 80, 6);
      $$renderer2.push(`Nominal</span>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <div class="text-slate-700 leading-relaxed">`);
      push_element($$renderer2, "div", 82, 4);
      $$renderer2.push(`${escape_html(tx().items)}</div>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <div class="space-y-0.5 text-[10px] border-b border-dashed border-slate-300 pb-2 font-bold">`);
      push_element($$renderer2, "div", 86, 2);
      $$renderer2.push(`<div class="flex justify-between">`);
      push_element($$renderer2, "div", 87, 4);
      $$renderer2.push(`<span>`);
      push_element($$renderer2, "span", 88, 6);
      $$renderer2.push(`Total:</span>`);
      pop_element();
      $$renderer2.push(` <span>`);
      push_element($$renderer2, "span", 89, 6);
      $$renderer2.push(`${escape_html(formatRupiah(tx().total))}</span>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <div class="flex justify-between text-slate-600 font-normal">`);
      push_element($$renderer2, "div", 91, 4);
      $$renderer2.push(`<span>`);
      push_element($$renderer2, "span", 92, 6);
      $$renderer2.push(`Bayar (${escape_html(tx().method || "Tunai")}):</span>`);
      pop_element();
      $$renderer2.push(` <span>`);
      push_element($$renderer2, "span", 93, 6);
      $$renderer2.push(`${escape_html(formatRupiah(displayGiven()))}</span>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <div class="flex justify-between text-slate-600 font-normal">`);
      push_element($$renderer2, "div", 95, 4);
      $$renderer2.push(`<span>`);
      push_element($$renderer2, "span", 96, 6);
      $$renderer2.push(`Kembalian:</span>`);
      pop_element();
      $$renderer2.push(` <span>`);
      push_element($$renderer2, "span", 97, 6);
      $$renderer2.push(`${escape_html(formatRupiah(displayChange()))}</span>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <div class="text-center pt-1 text-[9px] text-slate-500">`);
      push_element($$renderer2, "div", 102, 2);
      $$renderer2.push(`<p>`);
      push_element($$renderer2, "p", 103, 4);
      $$renderer2.push(`${escape_html(activeProfile().footerMessage || "Terima Kasih Atas Kunjungan Anda!")}</p>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
    },
    Thermal_receipt
  );
}
Thermal_receipt.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};

export { Thermal_receipt as T };
//# sourceMappingURL=thermal-receipt-CBd35vwx.js.map
