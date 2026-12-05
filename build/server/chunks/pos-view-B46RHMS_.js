import { e as escape_html, l as attr, b as attr_class, k as ensure_array_like, p as prevent_snippet_stringification, d as derived, F as FILENAME } from './index.js-CqOAbHPq.js';
import { I as Icon } from './icon-BayBWF83.js';
import { B as Button } from './button-DpViPgLF.js';
import { S as Search_bar } from './search-bar-68_2ROel.js';
import { M as Modal } from './modal-C3C2HU5l.js';
import { p as posStore, R as Receipt_modal } from './receipt-modal-BBrVV728.js';
import { f as formatRupiah } from './currency.util-OStsh6Uh.js';
import { p as push_element, a as pop_element, v as validate_snippet_args } from './dev-JjV5T70m.js';
import { p as posDb } from './pos-db.svelte-Bd6WnviW.js';
import { a as authStore } from './auth.store.svelte-BrWShx9m.js';
import { D as Dropdown_select } from './dropdown-select-CRd_cyMn.js';

Topping_modal[FILENAME] = "src/lib/features/pos/components/topping-modal.svelte";
function Topping_modal($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let selectedSpice = "Lv 0 (Original - 0g)";
      let toppingTelur = false;
      let toppingKeju = false;
      let toppingKornet = false;
      let note = "";
      function handleConfirm() {
        const toppings = [];
        posStore.confirmCustomizedItem(selectedSpice, toppings, note);
      }
      {
        let footer = function($$renderer3) {
          validate_snippet_args($$renderer3);
          $$renderer3.push(`<div class="flex items-center gap-2">`);
          push_element($$renderer3, "div", 153, 4);
          Button($$renderer3, {
            variant: "outline",
            size: "sm",
            class: "w-1/3",
            onclick: () => posStore.closeToppingModal(),
            children: prevent_snippet_stringification(($$renderer4) => {
              $$renderer4.push(`<!---->Batal`);
            })
          });
          $$renderer3.push(`<!----> `);
          Button($$renderer3, {
            variant: "red",
            size: "sm",
            icon: "add_shopping_cart",
            class: "w-2/3 shadow-card",
            onclick: handleConfirm,
            children: prevent_snippet_stringification(($$renderer4) => {
              $$renderer4.push(`<!---->Masukkan Pesanan`);
            })
          });
          $$renderer3.push(`<!----></div>`);
          pop_element();
        };
        prevent_snippet_stringification(footer);
        Modal($$renderer2, {
          open: posStore.toppingModalOpen,
          title: posStore.activeCustomizingItem?.name || "Kustomisasi Menu",
          subtitle: posStore.activeCustomizingItem?.category?.toUpperCase(),
          onclose: () => posStore.closeToppingModal(),
          maxWidth: "max-w-sm",
          footer,
          children: prevent_snippet_stringification(($$renderer3) => {
            $$renderer3.push(`<div class="space-y-3">`);
            push_element($$renderer3, "div", 47, 2);
            $$renderer3.push(`<div class="flex items-center justify-between pb-2 border-b border-slate-100">`);
            push_element($$renderer3, "div", 48, 4);
            $$renderer3.push(`<span class="text-xs text-slate-500">`);
            push_element($$renderer3, "span", 49, 6);
            $$renderer3.push(`Harga Pokok:</span>`);
            pop_element();
            $$renderer3.push(` <span class="text-xs text-brand-red font-mono font-bold">`);
            push_element($$renderer3, "span", 50, 6);
            $$renderer3.push(`${escape_html(formatRupiah(posStore.activeCustomizingItem?.price || 0))}</span>`);
            pop_element();
            $$renderer3.push(`</div>`);
            pop_element();
            $$renderer3.push(` <div>`);
            push_element($$renderer3, "div", 56, 4);
            $$renderer3.push(`<div class="text-[11px] font-bold text-slate-800 flex items-center justify-between mb-1.5">`);
            push_element($$renderer3, "div", 57, 6);
            $$renderer3.push(`<span class="flex items-center gap-1">`);
            push_element($$renderer3, "span", 58, 8);
            Icon($$renderer3, {
              name: "local_fire_department",
              class: "text-brand-red text-sm"
            });
            $$renderer3.push(`<!----> Level Pedas Cabai:</span>`);
            pop_element();
            $$renderer3.push(`</div>`);
            pop_element();
            $$renderer3.push(` <div class="grid grid-cols-4 gap-1.5">`);
            push_element($$renderer3, "div", 63, 6);
            $$renderer3.push(`<!--[-->`);
            const each_array = ensure_array_like([
              { val: "Lv 0 (Original - 0g)", label: "Lv 0", gram: "0g" },
              { val: "Lv 1 (Sedang - 10g)", label: "Lv 1", gram: "10g" },
              { val: "Lv 2 (Pedas - 20g)", label: "Lv 2", gram: "20g" },
              { val: "Lv 3 (Gila - 30g)", label: "Lv 3", gram: "30g" }
            ]);
            for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
              let spice = each_array[$$index];
              $$renderer3.push(`<label${attr_class(`cursor-pointer border rounded-lg p-1.5 text-center transition-all select-none ${selectedSpice === spice.val ? "border-brand-red bg-red-50/50 text-brand-red font-bold" : "border-slate-200 text-slate-700"}`)}>`);
              push_element($$renderer3, "label", 70, 10);
              $$renderer3.push(`<input type="radio" name="spice-level"${attr("value", spice.val)}${attr("checked", selectedSpice === spice.val, true)} class="hidden"/>`);
              push_element($$renderer3, "input", 73, 12);
              pop_element();
              $$renderer3.push(` <span class="text-xs font-bold block">`);
              push_element($$renderer3, "span", 80, 12);
              $$renderer3.push(`${escape_html(spice.label)}</span>`);
              pop_element();
              $$renderer3.push(` <span class="text-[9px] text-slate-400">`);
              push_element($$renderer3, "span", 81, 12);
              $$renderer3.push(`${escape_html(spice.gram)}</span>`);
              pop_element();
              $$renderer3.push(`</label>`);
              pop_element();
            }
            $$renderer3.push(`<!--]--></div>`);
            pop_element();
            $$renderer3.push(`</div>`);
            pop_element();
            $$renderer3.push(` <div>`);
            push_element($$renderer3, "div", 88, 4);
            $$renderer3.push(`<div class="text-[11px] font-bold text-slate-800 block mb-1.5">`);
            push_element($$renderer3, "div", 89, 6);
            $$renderer3.push(`Tambah Topping:</div>`);
            pop_element();
            $$renderer3.push(` <div class="space-y-1.5">`);
            push_element($$renderer3, "div", 92, 6);
            $$renderer3.push(`<label${attr_class(`flex items-center justify-between p-2 rounded-lg border hover:bg-slate-50 cursor-pointer transition-all ${"border-slate-200"}`)}>`);
            push_element($$renderer3, "label", 93, 8);
            $$renderer3.push(`<div class="flex items-center gap-2">`);
            push_element($$renderer3, "div", 96, 10);
            $$renderer3.push(`<input type="checkbox"${attr("checked", toppingTelur, true)} class="rounded text-brand-green focus:ring-brand-green"/>`);
            push_element($$renderer3, "input", 97, 12);
            pop_element();
            $$renderer3.push(` <span class="text-xs font-bold text-slate-800">`);
            push_element($$renderer3, "span", 102, 12);
            $$renderer3.push(`Telur Ayam (Ceplok/Dadar)</span>`);
            pop_element();
            $$renderer3.push(`</div>`);
            pop_element();
            $$renderer3.push(` <span class="text-xs font-mono font-bold text-slate-700">`);
            push_element($$renderer3, "span", 104, 10);
            $$renderer3.push(`+Rp 4.000</span>`);
            pop_element();
            $$renderer3.push(`</label>`);
            pop_element();
            $$renderer3.push(` <label${attr_class(`flex items-center justify-between p-2 rounded-lg border hover:bg-slate-50 cursor-pointer transition-all ${"border-slate-200"}`)}>`);
            push_element($$renderer3, "label", 107, 8);
            $$renderer3.push(`<div class="flex items-center gap-2">`);
            push_element($$renderer3, "div", 110, 10);
            $$renderer3.push(`<input type="checkbox"${attr("checked", toppingKeju, true)} class="rounded text-brand-green focus:ring-brand-green"/>`);
            push_element($$renderer3, "input", 111, 12);
            pop_element();
            $$renderer3.push(` <span class="text-xs font-bold text-slate-800">`);
            push_element($$renderer3, "span", 116, 12);
            $$renderer3.push(`Keju Cheddar Parut</span>`);
            pop_element();
            $$renderer3.push(`</div>`);
            pop_element();
            $$renderer3.push(` <span class="text-xs font-mono font-bold text-slate-700">`);
            push_element($$renderer3, "span", 118, 10);
            $$renderer3.push(`+Rp 4.000</span>`);
            pop_element();
            $$renderer3.push(`</label>`);
            pop_element();
            $$renderer3.push(` <label${attr_class(`flex items-center justify-between p-2 rounded-lg border hover:bg-slate-50 cursor-pointer transition-all ${"border-slate-200"}`)}>`);
            push_element($$renderer3, "label", 121, 8);
            $$renderer3.push(`<div class="flex items-center gap-2">`);
            push_element($$renderer3, "div", 124, 10);
            $$renderer3.push(`<input type="checkbox"${attr("checked", toppingKornet, true)} class="rounded text-brand-green focus:ring-brand-green"/>`);
            push_element($$renderer3, "input", 125, 12);
            pop_element();
            $$renderer3.push(` <span class="text-xs font-bold text-slate-800">`);
            push_element($$renderer3, "span", 130, 12);
            $$renderer3.push(`Kornet Sapi Tumis</span>`);
            pop_element();
            $$renderer3.push(`</div>`);
            pop_element();
            $$renderer3.push(` <span class="text-xs font-mono font-bold text-slate-700">`);
            push_element($$renderer3, "span", 132, 10);
            $$renderer3.push(`+Rp 5.000</span>`);
            pop_element();
            $$renderer3.push(`</label>`);
            pop_element();
            $$renderer3.push(`</div>`);
            pop_element();
            $$renderer3.push(`</div>`);
            pop_element();
            $$renderer3.push(` <div>`);
            push_element($$renderer3, "div", 138, 4);
            $$renderer3.push(`<label for="pos-topping-note" class="text-[11px] font-bold text-slate-800 block mb-1">`);
            push_element($$renderer3, "label", 139, 6);
            $$renderer3.push(`Catatan Koki:</label>`);
            pop_element();
            $$renderer3.push(` <input id="pos-topping-note" type="text" placeholder="Cth: Mie setengah matang, sawi banyak"${attr("value", note)} class="w-full px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-brand-red"/>`);
            push_element($$renderer3, "input", 142, 6);
            pop_element();
            $$renderer3.push(`</div>`);
            pop_element();
            $$renderer3.push(`</div>`);
            pop_element();
          })
        });
      }
    },
    Topping_modal
  );
}
Topping_modal.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};
Checkout_modal[FILENAME] = "src/lib/features/pos/components/checkout-modal.svelte";
function Checkout_modal($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let cashGiven = 0;
      const finalTotal = derived(() => posStore.finalTotal);
      const selectedMethod = derived(() => posStore.selectedPaymentMethod);
      const member = derived(() => posStore.selectedCustomer);
      const tier = derived(() => posStore.selectedCustomerTier);
      const changeAmount = derived(() => cashGiven - posStore.finalTotal);
      function handleConfirmPayment() {
        const total = posStore.finalTotal;
        const given = posStore.selectedPaymentMethod === "Tunai" ? total : total;
        const change = Math.max(0, given - total);
        posStore.processPayment(total, given, change);
      }
      {
        let footer = function($$renderer3) {
          validate_snippet_args($$renderer3);
          $$renderer3.push(`<div class="space-y-1.5">`);
          push_element($$renderer3, "div", 118, 4);
          Button($$renderer3, {
            variant: "green",
            size: "md",
            icon: "check_circle",
            class: "w-full py-2.5 shadow-card",
            onclick: handleConfirmPayment,
            children: prevent_snippet_stringification(($$renderer4) => {
              $$renderer4.push(`<!---->Konfirmasi Pembayaran`);
            })
          });
          $$renderer3.push(`<!----> <button type="button" class="w-full py-1.5 text-xs font-semibold text-slate-500 hover:underline cursor-pointer text-center block">`);
          push_element($$renderer3, "button", 128, 6);
          $$renderer3.push(`Batal</button>`);
          pop_element();
          $$renderer3.push(`</div>`);
          pop_element();
        };
        prevent_snippet_stringification(footer);
        Modal($$renderer2, {
          open: posStore.checkoutModalOpen,
          title: "Pembayaran & Kirim Dapur",
          icon: "receipt",
          onclose: () => posStore.closeCheckoutModal(),
          maxWidth: "max-w-sm",
          footer,
          children: prevent_snippet_stringification(($$renderer3) => {
            $$renderer3.push(`<div class="space-y-3">`);
            push_element($$renderer3, "div", 47, 2);
            $$renderer3.push(`<div class="bg-slate-50 p-3.5 rounded-xl border border-slate-200 text-center">`);
            push_element($$renderer3, "div", 49, 4);
            $$renderer3.push(`<span class="text-[11px] text-slate-500 font-medium">`);
            push_element($$renderer3, "span", 50, 6);
            $$renderer3.push(`Total Akhir Tagihan:</span>`);
            pop_element();
            $$renderer3.push(` <p class="text-2xl font-extrabold text-brand-red font-mono mt-0.5 tabular-nums">`);
            push_element($$renderer3, "p", 51, 6);
            $$renderer3.push(`${escape_html(formatRupiah(finalTotal()))}</p>`);
            pop_element();
            $$renderer3.push(` `);
            if (member()) {
              $$renderer3.push(`<!--[0--><span class="text-[10px] text-brand-green font-bold block mt-0.5">`);
              push_element($$renderer3, "span", 55, 8);
              $$renderer3.push(`Member: ${escape_html(member().name)} (${escape_html(tier()?.name || "Member")})</span>`);
              pop_element();
            } else {
              $$renderer3.push("<!--[-1-->");
            }
            $$renderer3.push(`<!--]--></div>`);
            pop_element();
            $$renderer3.push(` <div>`);
            push_element($$renderer3, "div", 62, 4);
            $$renderer3.push(`<div class="text-[11px] font-bold text-slate-800 block mb-1.5">`);
            push_element($$renderer3, "div", 63, 6);
            $$renderer3.push(`Metode Pembayaran:</div>`);
            pop_element();
            $$renderer3.push(` <div class="grid grid-cols-3 gap-1.5">`);
            push_element($$renderer3, "div", 64, 6);
            $$renderer3.push(`<!--[-->`);
            const each_array = ensure_array_like([
              { method: "Tunai", icon: "payments" },
              { method: "QRIS", icon: "qr_code_2" },
              { method: "Transfer", icon: "account_balance" }
            ]);
            for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
              let m = each_array[$$index];
              $$renderer3.push(`<button type="button"${attr_class(`p-2 rounded-lg text-xs font-bold flex flex-col items-center gap-0.5 transition-all cursor-pointer ${selectedMethod() === m.method ? "border-2 border-brand-red bg-red-50/40 text-brand-red" : "border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold"}`)}>`);
              push_element($$renderer3, "button", 70, 10);
              Icon($$renderer3, { name: m.icon, class: "text-[18px]" });
              $$renderer3.push(`<!----> <span>`);
              push_element($$renderer3, "span", 76, 12);
              $$renderer3.push(`${escape_html(m.method)}</span>`);
              pop_element();
              $$renderer3.push(`</button>`);
              pop_element();
            }
            $$renderer3.push(`<!--]--></div>`);
            pop_element();
            $$renderer3.push(`</div>`);
            pop_element();
            $$renderer3.push(` `);
            if (selectedMethod() === "Tunai") {
              $$renderer3.push(`<!--[0--><div class="space-y-2">`);
              push_element($$renderer3, "div", 84, 6);
              $$renderer3.push(`<div>`);
              push_element($$renderer3, "div", 85, 8);
              $$renderer3.push(`<label for="pos-cash-given" class="text-[11px] font-bold text-slate-800 block mb-1">`);
              push_element($$renderer3, "label", 86, 10);
              $$renderer3.push(`Nominal Uang Diterima:</label>`);
              pop_element();
              $$renderer3.push(` <div class="relative flex items-center">`);
              push_element($$renderer3, "div", 89, 10);
              $$renderer3.push(`<span class="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400 pointer-events-none select-none">`);
              push_element($$renderer3, "span", 90, 12);
              $$renderer3.push(`Rp</span>`);
              pop_element();
              $$renderer3.push(` <input id="pos-cash-given" type="number"${attr("value", cashGiven)} placeholder="0" class="w-full pl-10 pr-3 py-2 bg-white border border-slate-300 rounded-lg text-xs font-mono font-bold focus:outline-none focus:ring-2 focus:ring-brand-red"/>`);
              push_element($$renderer3, "input", 91, 12);
              pop_element();
              $$renderer3.push(`</div>`);
              pop_element();
              $$renderer3.push(`</div>`);
              pop_element();
              $$renderer3.push(` <div class="bg-emerald-50 p-2.5 rounded-lg border border-emerald-200 flex items-center justify-between">`);
              push_element($$renderer3, "div", 101, 8);
              $$renderer3.push(`<span class="text-xs font-bold text-emerald-900">`);
              push_element($$renderer3, "span", 102, 10);
              $$renderer3.push(`Uang Kembalian:</span>`);
              pop_element();
              $$renderer3.push(` `);
              if (changeAmount() < 0) {
                $$renderer3.push(`<!--[0--><span class="text-sm font-extrabold text-brand-red font-mono tabular-nums">`);
                push_element($$renderer3, "span", 104, 12);
                $$renderer3.push(`Kurang ${escape_html(formatRupiah(Math.abs(changeAmount())))}</span>`);
                pop_element();
              } else {
                $$renderer3.push(`<!--[-1--><span class="text-sm font-extrabold text-brand-green font-mono tabular-nums">`);
                push_element($$renderer3, "span", 108, 12);
                $$renderer3.push(`${escape_html(formatRupiah(changeAmount()))}</span>`);
                pop_element();
              }
              $$renderer3.push(`<!--]--></div>`);
              pop_element();
              $$renderer3.push(`</div>`);
              pop_element();
            } else {
              $$renderer3.push("<!--[-1-->");
            }
            $$renderer3.push(`<!--]--></div>`);
            pop_element();
          })
        });
      }
    },
    Checkout_modal
  );
}
Checkout_modal.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};
Pos_view[FILENAME] = "src/lib/features/pos/components/pos-view.svelte";
function Pos_view($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let { role = "cashier" } = $$props;
      const user = derived(() => authStore.currentUser);
      const cart = derived(() => posStore.cart);
      const subtotal = derived(() => posStore.subtotal);
      const discount = derived(() => posStore.discountAmount);
      const total = derived(() => posStore.finalTotal);
      const menus = derived(() => posStore.filteredMenus);
      const customers = derived(() => posDb.customers);
      const lowStock = derived(() => posDb.lowStockItems);
      const customerOptions = derived(() => [
        { value: "GUEST", label: "Pelanggan Umum", icon: "person" },
        ...customers().map((customer) => {
          const tier = posDb.loyaltyTiers.find((tierItem) => tierItem.id === customer.tierId);
          return {
            value: customer.id,
            label: customer.name,
            icon: tier?.icon || "military_tech",
            badge: `${customer.visits} Stempel`,
            subtitle: `${tier ? tier.name : "Member"} • Diskon ${tier?.discount || 0}%`
          };
        })
      ]);
      function getCartItemCount(itemId) {
        return cart().filter((cartItem) => cartItem.itemId === itemId).reduce((sumTotal, cartItem) => sumTotal + cartItem.qty, 0);
      }
      let $$settled = true;
      let $$inner_renderer;
      function $$render_inner($$renderer3) {
        $$renderer3.push(`<div class="w-full">`);
        push_element($$renderer3, "div", 62, 0);
        if (lowStock().length > 0) {
          $$renderer3.push(`<!--[0--><div class="mb-4 bg-amber-50 border border-amber-200 rounded-xl p-3 flex items-center justify-between text-xs text-amber-900">`);
          push_element($$renderer3, "div", 65, 4);
          $$renderer3.push(`<div class="flex items-center gap-2">`);
          push_element($$renderer3, "div", 66, 6);
          Icon($$renderer3, {
            name: "warning",
            fill: true,
            class: "text-brand-yellow text-lg"
          });
          $$renderer3.push(`<!----> <span>`);
          push_element($$renderer3, "span", 68, 8);
          $$renderer3.push(`<strong>`);
          push_element($$renderer3, "strong", 69, 10);
          $$renderer3.push(`Perhatian:</strong>`);
          pop_element();
          $$renderer3.push(` Stok <strong>`);
          push_element($$renderer3, "strong", 69, 43);
          $$renderer3.push(`${escape_html(lowStock().map((inventoryItem) => `${inventoryItem.name} (sisa ${inventoryItem.stock} ${inventoryItem.unit})`).join(", "))}</strong>`);
          pop_element();
          $$renderer3.push(` di dapur menipis!</span>`);
          pop_element();
          $$renderer3.push(`</div>`);
          pop_element();
          $$renderer3.push(` <a${attr("href", role === "owner" ? "/owner/inventory" : "/cooker/inventory")} class="text-xs text-amber-800 font-bold hover:underline shrink-0 ml-2">`);
          push_element($$renderer3, "a", 72, 6);
          $$renderer3.push(`Cek Stok</a>`);
          pop_element();
          $$renderer3.push(`</div>`);
          pop_element();
        } else {
          $$renderer3.push("<!--[-1-->");
        }
        $$renderer3.push(`<!--]--> <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 w-full items-start">`);
        push_element($$renderer3, "div", 81, 2);
        $$renderer3.push(`<div class="lg:col-span-7 xl:col-span-8 flex flex-col gap-3.5">`);
        push_element($$renderer3, "div", 84, 4);
        $$renderer3.push(`<div class="bg-white p-3.5 rounded-xl border border-slate-200 shadow-subtle flex flex-col sm:flex-row gap-2.5 items-center justify-between">`);
        push_element($$renderer3, "div", 85, 6);
        $$renderer3.push(`<div class="w-full sm:w-72">`);
        push_element($$renderer3, "div", 86, 8);
        Search_bar($$renderer3, {
          id: "pos-search-input",
          placeholder: "Cari menu... (Tekan /)",
          get value() {
            return posStore.searchQuery;
          },
          set value($$value) {
            posStore.searchQuery = $$value;
            $$settled = false;
          }
        });
        $$renderer3.push(`<!----></div>`);
        pop_element();
        $$renderer3.push(` <div class="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0 no-scrollbar">`);
        push_element($$renderer3, "div", 95, 8);
        $$renderer3.push(`<button type="button"${attr_class(`px-2.5 py-1 rounded-lg text-[11px] font-bold whitespace-nowrap transition-all flex items-center gap-1 cursor-pointer ${posStore.activeCategory === "all" ? "bg-brand-red text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`)}>`);
        push_element($$renderer3, "button", 96, 10);
        Icon($$renderer3, { name: "apps", class: "text-[14px]" });
        $$renderer3.push(`<!----> Semua</button>`);
        pop_element();
        $$renderer3.push(` <button type="button"${attr_class(`px-2.5 py-1 rounded-lg text-[11px] font-semibold whitespace-nowrap transition-all flex items-center gap-1 cursor-pointer ${posStore.activeCategory === "mie" ? "bg-brand-red text-white font-bold" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`)}>`);
        push_element($$renderer3, "button", 103, 10);
        Icon($$renderer3, { name: "ramen_dining", class: "text-[14px]" });
        $$renderer3.push(`<!----> Indomie</button>`);
        pop_element();
        $$renderer3.push(` <button type="button"${attr_class(`px-2.5 py-1 rounded-lg text-[11px] font-semibold whitespace-nowrap transition-all flex items-center gap-1 cursor-pointer ${posStore.activeCategory === "nasi" ? "bg-brand-red text-white font-bold" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`)}>`);
        push_element($$renderer3, "button", 110, 10);
        Icon($$renderer3, { name: "lunch_dining", class: "text-[14px]" });
        $$renderer3.push(`<!----> Nasi &amp; Lauk</button>`);
        pop_element();
        $$renderer3.push(` <button type="button"${attr_class(`px-2.5 py-1 rounded-lg text-[11px] font-semibold whitespace-nowrap transition-all flex items-center gap-1 cursor-pointer ${posStore.activeCategory === "minuman" ? "bg-brand-red text-white font-bold" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`)}>`);
        push_element($$renderer3, "button", 117, 10);
        Icon($$renderer3, { name: "local_cafe", class: "text-[14px]" });
        $$renderer3.push(`<!----> Minuman</button>`);
        pop_element();
        $$renderer3.push(`</div>`);
        pop_element();
        $$renderer3.push(`</div>`);
        pop_element();
        $$renderer3.push(` `);
        if (menus().length === 0) {
          $$renderer3.push(`<!--[0--><div class="bg-white rounded-xl border border-slate-200 p-6 text-center">`);
          push_element($$renderer3, "div", 129, 8);
          Icon($$renderer3, { name: "search_off", class: "text-2xl text-slate-300 mb-1" });
          $$renderer3.push(`<!----> <h3 class="text-xs font-bold text-slate-700">`);
          push_element($$renderer3, "h3", 131, 10);
          $$renderer3.push(`Menu Tidak Ditemukan</h3>`);
          pop_element();
          $$renderer3.push(`</div>`);
          pop_element();
        } else {
          $$renderer3.push(`<!--[-1--><div class="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-2.5">`);
          push_element($$renderer3, "div", 134, 8);
          $$renderer3.push(`<!--[-->`);
          const each_array = ensure_array_like(menus());
          for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
            let item = each_array[$$index];
            const count = getCartItemCount(item.id);
            const isSoldOut = item.status === "sold_out";
            $$renderer3.push(`<div role="button" tabindex="0"${attr_class(`bg-white rounded-xl border p-2.5 flex flex-col justify-between transition-all group select-none ${count > 0 ? "border-brand-red ring-1 ring-brand-red" : "border-slate-200"} ${isSoldOut ? "opacity-50 cursor-not-allowed bg-slate-50" : "hover:border-slate-400 hover:shadow-card cursor-pointer active:scale-98"}`)}>`);
            push_element($$renderer3, "div", 138, 12);
            $$renderer3.push(`<div>`);
            push_element($$renderer3, "div", 145, 14);
            $$renderer3.push(`<div class="flex items-start justify-between gap-1 mb-1.5">`);
            push_element($$renderer3, "div", 146, 16);
            $$renderer3.push(`<div${attr_class(`w-7 h-7 rounded-lg ${count > 0 ? "bg-brand-red text-white" : "bg-slate-100 text-slate-700"} flex items-center justify-center`)}>`);
            push_element($$renderer3, "div", 147, 18);
            Icon($$renderer3, { name: item.icon || "ramen_dining", class: "text-[15px]" });
            $$renderer3.push(`<!----></div>`);
            pop_element();
            $$renderer3.push(` <div class="flex items-center gap-1">`);
            push_element($$renderer3, "div", 150, 18);
            if (count > 0) {
              $$renderer3.push(`<!--[0--><span class="px-1.5 py-0.2 rounded text-[9px] font-mono font-extrabold bg-brand-red text-white">`);
              push_element($$renderer3, "span", 152, 22);
              $$renderer3.push(`${escape_html(count)}</span>`);
              pop_element();
            } else {
              $$renderer3.push("<!--[-1-->");
            }
            $$renderer3.push(`<!--]--> `);
            if (isSoldOut) {
              $$renderer3.push(`<!--[0--><span class="px-1.5 py-0.2 rounded text-[8.5px] font-bold bg-slate-200 text-slate-600">`);
              push_element($$renderer3, "span", 157, 22);
              $$renderer3.push(`Habis</span>`);
              pop_element();
            } else if (item.isPopular) {
              $$renderer3.push(`<!--[1--><span class="px-1.5 py-0.2 rounded text-[8.5px] font-bold bg-red-50 text-brand-red border border-red-200">`);
              push_element($$renderer3, "span", 161, 22);
              $$renderer3.push(`Favorit</span>`);
              pop_element();
            } else {
              $$renderer3.push("<!--[-1-->");
            }
            $$renderer3.push(`<!--]--></div>`);
            pop_element();
            $$renderer3.push(`</div>`);
            pop_element();
            $$renderer3.push(` <h4 class="font-bold text-slate-900 text-[11px] leading-tight group-hover:text-brand-red transition-colors">`);
            push_element($$renderer3, "h4", 167, 16);
            $$renderer3.push(`${escape_html(item.name)}</h4>`);
            pop_element();
            $$renderer3.push(` <p class="text-[9.5px] text-slate-400 mt-0.5 line-clamp-2">`);
            push_element($$renderer3, "p", 170, 16);
            $$renderer3.push(`${escape_html(item.desc)}</p>`);
            pop_element();
            $$renderer3.push(`</div>`);
            pop_element();
            $$renderer3.push(` <div class="mt-2 pt-1.5 border-t border-slate-100 flex items-center justify-between">`);
            push_element($$renderer3, "div", 175, 14);
            $$renderer3.push(`<span class="font-mono font-extrabold text-[11px] text-slate-900 tabular-nums">`);
            push_element($$renderer3, "span", 176, 16);
            $$renderer3.push(`${escape_html(formatRupiah(item.price))}</span>`);
            pop_element();
            $$renderer3.push(` <button type="button" aria-label="Tambah Item"${attr_class(`w-5 h-5 rounded-md ${isSoldOut ? "bg-slate-200 text-slate-400" : "bg-slate-100 group-hover:bg-brand-red group-hover:text-white text-slate-700"} flex items-center justify-center transition-colors pointer-events-none`)}>`);
            push_element($$renderer3, "button", 179, 16);
            Icon($$renderer3, { name: "add", class: "text-[12px]" });
            $$renderer3.push(`<!----></button>`);
            pop_element();
            $$renderer3.push(`</div>`);
            pop_element();
            $$renderer3.push(`</div>`);
            pop_element();
          }
          $$renderer3.push(`<!--]--></div>`);
          pop_element();
        }
        $$renderer3.push(`<!--]--></div>`);
        pop_element();
        $$renderer3.push(` <div class="lg:col-span-5 xl:col-span-4">`);
        push_element($$renderer3, "div", 194, 4);
        $$renderer3.push(`<div class="bg-white rounded-xl border border-slate-200 shadow-card sticky top-20 flex flex-col h-[calc(100vh-100px)] max-h-[820px]">`);
        push_element($$renderer3, "div", 195, 6);
        $$renderer3.push(`<div class="p-3.5 border-b border-slate-100 flex items-center justify-between bg-slate-50/80 rounded-t-xl">`);
        push_element($$renderer3, "div", 198, 8);
        $$renderer3.push(`<div class="flex items-center gap-2">`);
        push_element($$renderer3, "div", 199, 10);
        Icon($$renderer3, { name: "receipt_long", class: "text-brand-red text-xl" });
        $$renderer3.push(`<!----> <div>`);
        push_element($$renderer3, "div", 201, 12);
        $$renderer3.push(`<h2 class="text-xs font-bold text-slate-900">`);
        push_element($$renderer3, "h2", 202, 14);
        $$renderer3.push(`Pesanan Meja / Antrian</h2>`);
        pop_element();
        $$renderer3.push(` <p class="text-[10px] text-slate-400">`);
        push_element($$renderer3, "p", 203, 14);
        $$renderer3.push(`Kasir: ${escape_html(user()?.name || "Kasir")}</p>`);
        pop_element();
        $$renderer3.push(`</div>`);
        pop_element();
        $$renderer3.push(`</div>`);
        pop_element();
        $$renderer3.push(` <button type="button" class="text-[11px] text-slate-400 hover:text-brand-red font-bold flex items-center gap-0.5 cursor-pointer">`);
        push_element($$renderer3, "button", 206, 10);
        Icon($$renderer3, { name: "delete", class: "text-[14px]" });
        $$renderer3.push(`<!----> Kosongkan</button>`);
        pop_element();
        $$renderer3.push(`</div>`);
        pop_element();
        $$renderer3.push(` <div class="px-3.5 py-2.5 bg-amber-50/60 border-b border-amber-100">`);
        push_element($$renderer3, "div", 216, 8);
        $$renderer3.push(`<div class="flex items-center justify-between mb-1">`);
        push_element($$renderer3, "div", 217, 10);
        $$renderer3.push(`<span class="text-[10px] font-bold text-amber-900 uppercase tracking-wider flex items-center gap-1">`);
        push_element($$renderer3, "span", 218, 12);
        Icon($$renderer3, {
          name: "badge",
          fill: true,
          class: "text-[14px] text-brand-yellow"
        });
        $$renderer3.push(`<!----> Pelanggan:</span>`);
        pop_element();
        $$renderer3.push(` <a${attr("href", role === "owner" ? "/owner/customers-loyalty" : "/cashier/customers-loyalty")} class="text-[10px] font-bold text-brand-red hover:underline">`);
        push_element($$renderer3, "a", 221, 12);
        $$renderer3.push(`+ Member</a>`);
        pop_element();
        $$renderer3.push(`</div>`);
        pop_element();
        $$renderer3.push(` `);
        Dropdown_select($$renderer3, {
          id: "pos-customer-select",
          options: customerOptions(),
          placeholder: "Pilih Pelanggan...",
          searchPlaceholder: "Cari nama pelanggan...",
          get value() {
            return posStore.selectedCustomerId;
          },
          set value($$value) {
            posStore.selectedCustomerId = $$value;
            $$settled = false;
          }
        });
        $$renderer3.push(`<!----></div>`);
        pop_element();
        $$renderer3.push(` `);
        if (posStore.selectedCustomer) {
          $$renderer3.push("<!--[0-->");
          const customerItem = posStore.selectedCustomer;
          const customerTier = posStore.selectedCustomerTier;
          $$renderer3.push(`<div class="px-3.5 py-1.5 bg-amber-100/70 border-b border-amber-200 text-xs text-amber-900 flex items-center justify-between">`);
          push_element($$renderer3, "div", 241, 10);
          $$renderer3.push(`<div class="flex items-center gap-1.5 overflow-hidden">`);
          push_element($$renderer3, "div", 242, 12);
          Icon($$renderer3, {
            name: "workspace_premium",
            fill: true,
            class: "text-brand-yellow text-[16px] shrink-0"
          });
          $$renderer3.push(`<!----> <span class="text-[10px] truncate font-medium">`);
          push_element($$renderer3, "span", 244, 14);
          $$renderer3.push(`${escape_html(customerTier?.name)}: ${escape_html(customerTier?.perk)} (Diskon ${escape_html(customerTier?.discount)}%)</span>`);
          pop_element();
          $$renderer3.push(`</div>`);
          pop_element();
          $$renderer3.push(` <span class="text-[10px] font-mono font-bold bg-amber-200 text-amber-900 px-1.5 py-0.2 rounded shrink-0">`);
          push_element($$renderer3, "span", 248, 12);
          $$renderer3.push(`${escape_html(customerItem.visits)} Stempel</span>`);
          pop_element();
          $$renderer3.push(`</div>`);
          pop_element();
        } else {
          $$renderer3.push("<!--[-1-->");
        }
        $$renderer3.push(`<!--]--> <div class="flex-1 overflow-y-auto p-3.5 space-y-2.5 divide-y divide-slate-100 no-scrollbar">`);
        push_element($$renderer3, "div", 255, 8);
        if (cart().length === 0) {
          $$renderer3.push(`<!--[0--><div class="h-48 flex flex-col items-center justify-center text-center text-slate-400">`);
          push_element($$renderer3, "div", 257, 12);
          Icon($$renderer3, {
            name: "shopping_basket",
            class: "text-4xl mb-1 text-slate-300"
          });
          $$renderer3.push(`<!----> <p class="text-xs font-bold text-slate-600">`);
          push_element($$renderer3, "p", 259, 14);
          $$renderer3.push(`Keranjang Kosong</p>`);
          pop_element();
          $$renderer3.push(` <p class="text-[10px] text-slate-400 mt-0.5">`);
          push_element($$renderer3, "p", 260, 14);
          $$renderer3.push(`Pilih menu di sebelah kiri</p>`);
          pop_element();
          $$renderer3.push(`</div>`);
          pop_element();
        } else {
          $$renderer3.push(`<!--[-1--><!--[-->`);
          const each_array_1 = ensure_array_like(cart());
          for (let $$index_2 = 0, $$length = each_array_1.length; $$index_2 < $$length; $$index_2++) {
            let item = each_array_1[$$index_2];
            $$renderer3.push(`<div class="pt-2.5 first:pt-0 flex items-start justify-between gap-2">`);
            push_element($$renderer3, "div", 264, 14);
            $$renderer3.push(`<div class="flex-1">`);
            push_element($$renderer3, "div", 265, 16);
            $$renderer3.push(`<h4 class="text-xs font-bold text-slate-900 leading-tight">`);
            push_element($$renderer3, "h4", 266, 18);
            $$renderer3.push(`${escape_html(item.name)}</h4>`);
            pop_element();
            $$renderer3.push(` `);
            if (item.customized) {
              $$renderer3.push(`<!--[0--><div class="mt-0.5 space-y-0.5">`);
              push_element($$renderer3, "div", 268, 20);
              if (item.spiceLevel) {
                $$renderer3.push(`<!--[0--><span class="inline-block px-1.5 py-0.2 rounded text-[9px] bg-red-50 text-brand-red font-medium">`);
                push_element($$renderer3, "span", 270, 24);
                $$renderer3.push(`${escape_html(item.spiceLevel)}</span>`);
                pop_element();
              } else {
                $$renderer3.push("<!--[-1-->");
              }
              $$renderer3.push(`<!--]--> <!--[-->`);
              const each_array_2 = ensure_array_like(item.toppings);
              for (let $$index_1 = 0, $$length2 = each_array_2.length; $$index_1 < $$length2; $$index_1++) {
                let topping = each_array_2[$$index_1];
                $$renderer3.push(`<span class="inline-block px-1.5 py-0.2 rounded text-[9px] bg-amber-50 text-amber-800 font-medium ml-0.5">`);
                push_element($$renderer3, "span", 275, 24);
                $$renderer3.push(`${escape_html(topping)}</span>`);
                pop_element();
              }
              $$renderer3.push(`<!--]--> `);
              if (item.note) {
                $$renderer3.push(`<!--[0--><p class="text-[9px] text-slate-400 italic">`);
                push_element($$renderer3, "p", 280, 24);
                $$renderer3.push(`"${escape_html(item.note)}"</p>`);
                pop_element();
              } else {
                $$renderer3.push("<!--[-1-->");
              }
              $$renderer3.push(`<!--]--></div>`);
              pop_element();
            } else {
              $$renderer3.push("<!--[-1-->");
            }
            $$renderer3.push(`<!--]--> <div class="font-mono text-[11px] text-slate-600 mt-0.5 tabular-nums">`);
            push_element($$renderer3, "div", 284, 18);
            $$renderer3.push(`${escape_html(formatRupiah(item.unitPrice))} x ${escape_html(item.qty)}</div>`);
            pop_element();
            $$renderer3.push(`</div>`);
            pop_element();
            $$renderer3.push(` <div class="flex items-center gap-1 bg-slate-100 p-0.5 rounded-lg shrink-0">`);
            push_element($$renderer3, "div", 289, 16);
            $$renderer3.push(`<button type="button" class="w-5 h-5 rounded bg-white text-slate-700 font-bold flex items-center justify-center hover:bg-slate-200 text-xs shadow-subtle cursor-pointer">`);
            push_element($$renderer3, "button", 290, 18);
            $$renderer3.push(`-</button>`);
            pop_element();
            $$renderer3.push(` <span class="font-mono text-xs font-bold w-4 text-center tabular-nums">`);
            push_element($$renderer3, "span", 297, 18);
            $$renderer3.push(`${escape_html(item.qty)}</span>`);
            pop_element();
            $$renderer3.push(` <button type="button" class="w-5 h-5 rounded bg-white text-slate-700 font-bold flex items-center justify-center hover:bg-slate-200 text-xs shadow-subtle cursor-pointer">`);
            push_element($$renderer3, "button", 298, 18);
            $$renderer3.push(`+</button>`);
            pop_element();
            $$renderer3.push(`</div>`);
            pop_element();
            $$renderer3.push(`</div>`);
            pop_element();
          }
          $$renderer3.push(`<!--]-->`);
        }
        $$renderer3.push(`<!--]--></div>`);
        pop_element();
        $$renderer3.push(` <div class="p-3.5 border-t border-slate-200 bg-slate-50/90 rounded-b-xl space-y-2.5">`);
        push_element($$renderer3, "div", 312, 8);
        $$renderer3.push(`<div class="space-y-1 text-xs">`);
        push_element($$renderer3, "div", 313, 10);
        $$renderer3.push(`<div class="flex justify-between text-slate-500">`);
        push_element($$renderer3, "div", 314, 12);
        $$renderer3.push(`<span>`);
        push_element($$renderer3, "span", 315, 14);
        $$renderer3.push(`Subtotal</span>`);
        pop_element();
        $$renderer3.push(` <span class="font-mono font-bold tabular-nums">`);
        push_element($$renderer3, "span", 316, 14);
        $$renderer3.push(`${escape_html(formatRupiah(subtotal()))}</span>`);
        pop_element();
        $$renderer3.push(`</div>`);
        pop_element();
        $$renderer3.push(` `);
        if (discount() > 0) {
          $$renderer3.push(`<!--[0--><div class="flex justify-between text-brand-green font-bold">`);
          push_element($$renderer3, "div", 319, 14);
          $$renderer3.push(`<span>`);
          push_element($$renderer3, "span", 320, 16);
          $$renderer3.push(`Diskon Loyalty</span>`);
          pop_element();
          $$renderer3.push(` <span class="font-mono tabular-nums">`);
          push_element($$renderer3, "span", 321, 16);
          $$renderer3.push(`-${escape_html(formatRupiah(discount()))}</span>`);
          pop_element();
          $$renderer3.push(`</div>`);
          pop_element();
        } else {
          $$renderer3.push("<!--[-1-->");
        }
        $$renderer3.push(`<!--]--> <div class="flex justify-between text-slate-900 font-extrabold pt-1.5 border-t border-slate-200 text-sm">`);
        push_element($$renderer3, "div", 324, 12);
        $$renderer3.push(`<span>`);
        push_element($$renderer3, "span", 325, 14);
        $$renderer3.push(`Total Tagihan</span>`);
        pop_element();
        $$renderer3.push(` <span class="font-mono text-base text-brand-red font-extrabold tabular-nums">`);
        push_element($$renderer3, "span", 326, 14);
        $$renderer3.push(`${escape_html(formatRupiah(total()))}</span>`);
        pop_element();
        $$renderer3.push(`</div>`);
        pop_element();
        $$renderer3.push(`</div>`);
        pop_element();
        $$renderer3.push(` <div class="pt-1">`);
        push_element($$renderer3, "div", 331, 10);
        $$renderer3.push(`<span class="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block mb-1.5">`);
        push_element($$renderer3, "span", 332, 12);
        $$renderer3.push(`Bayar Cepat (Quick Tender):</span>`);
        pop_element();
        $$renderer3.push(` <div class="grid grid-cols-4 gap-1.5 mb-2">`);
        push_element($$renderer3, "div", 335, 12);
        $$renderer3.push(`<button type="button" class="py-1.5 bg-white hover:bg-slate-100 border border-slate-300 rounded-lg text-[11px] font-bold text-slate-700 transition-all shadow-subtle cursor-pointer">`);
        push_element($$renderer3, "button", 336, 14);
        $$renderer3.push(`Pas</button>`);
        pop_element();
        $$renderer3.push(` <button type="button" class="py-1.5 bg-white hover:bg-slate-100 border border-slate-300 rounded-lg text-[11px] font-mono font-bold text-slate-700 transition-all shadow-subtle cursor-pointer">`);
        push_element($$renderer3, "button", 343, 14);
        $$renderer3.push(`20k</button>`);
        pop_element();
        $$renderer3.push(` <button type="button" class="py-1.5 bg-white hover:bg-slate-100 border border-slate-300 rounded-lg text-[11px] font-mono font-bold text-slate-700 transition-all shadow-subtle cursor-pointer">`);
        push_element($$renderer3, "button", 350, 14);
        $$renderer3.push(`50k</button>`);
        pop_element();
        $$renderer3.push(` <button type="button" class="py-1.5 bg-white hover:bg-slate-100 border border-slate-300 rounded-lg text-[11px] font-mono font-bold text-slate-700 transition-all shadow-subtle cursor-pointer">`);
        push_element($$renderer3, "button", 357, 14);
        $$renderer3.push(`100k</button>`);
        pop_element();
        $$renderer3.push(`</div>`);
        pop_element();
        $$renderer3.push(` `);
        Button($$renderer3, {
          variant: "red",
          size: "lg",
          icon: "payments",
          disabled: cart().length === 0,
          class: "w-full py-3 shadow-card",
          onclick: () => posStore.openCheckoutModal(),
          children: prevent_snippet_stringification(($$renderer4) => {
            $$renderer4.push(`<!---->Bayar &amp; Kirim ke Dapur`);
          })
        });
        $$renderer3.push(`<!----></div>`);
        pop_element();
        $$renderer3.push(`</div>`);
        pop_element();
        $$renderer3.push(`</div>`);
        pop_element();
        $$renderer3.push(`</div>`);
        pop_element();
        $$renderer3.push(`</div>`);
        pop_element();
        $$renderer3.push(`</div>`);
        pop_element();
        $$renderer3.push(` `);
        Topping_modal($$renderer3);
        $$renderer3.push(`<!----> `);
        Checkout_modal($$renderer3);
        $$renderer3.push(`<!----> `);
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
    Pos_view
  );
}
Pos_view.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};

export { Pos_view as P };
//# sourceMappingURL=pos-view-B46RHMS_.js.map
