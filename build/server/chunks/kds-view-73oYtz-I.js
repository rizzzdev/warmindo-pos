import { p as prevent_snippet_stringification, e as escape_html, l as attr, k as ensure_array_like, d as derived, b as attr_class, F as FILENAME } from './index.js-CqOAbHPq.js';
import { I as Icon } from './icon-BayBWF83.js';
import { B as Button } from './button-DpViPgLF.js';
import { M as Modal } from './modal-C3C2HU5l.js';
import { p as posDb } from './pos-db.svelte-Bd6WnviW.js';
import { t as toastStore } from './toast.store.svelte-BMol59kN.js';
import './auth.store.svelte-BrWShx9m.js';
import { p as push_element, a as pop_element, v as validate_snippet_args } from './dev-JjV5T70m.js';

class KdsStore {
  sopModalOpen = false;
  get waitingTickets() {
    return posDb.kitchenQueue.filter((ticket) => ticket.status === "waiting");
  }
  get cookingTickets() {
    return posDb.kitchenQueue.filter((ticket) => ticket.status === "cooking");
  }
  get readyTickets() {
    return posDb.kitchenQueue.filter((ticket) => ticket.status === "ready");
  }
  get activeCount() {
    return this.waitingTickets.length + this.cookingTickets.length;
  }
  async toggleItemDone(ticketId, itemIndex) {
    const foundTicket = posDb.kitchenQueue.find((ticket) => ticket.id === ticketId);
    if (foundTicket && foundTicket.items[itemIndex]) {
      foundTicket.items[itemIndex].done = !foundTicket.items[itemIndex].done;
    }
  }
  async updateTicketStatus(ticketId, newStatus) {
    const foundTicket = posDb.kitchenQueue.find((ticket) => ticket.id === ticketId);
    if (!foundTicket) return;
    if (newStatus === "completed") {
      posDb.kitchenQueue = posDb.kitchenQueue.filter((ticket) => ticket.id !== ticketId);
      toastStore.success(`Pesanan #${foundTicket.invoice} selesai diantar`);
    } else {
      await posDb.updateKdsStatus(ticketId, newStatus);
      toastStore.success(`Pesanan #${foundTicket.invoice} diubah ke ${newStatus === "cooking" ? "Sedang Dimasak" : "Siap Saji"}`);
    }
  }
  openSopModal() {
    this.sopModalOpen = true;
  }
  closeSopModal() {
    this.sopModalOpen = false;
  }
}
const kdsStore = new KdsStore();
Kitchen_sop_modal[FILENAME] = "src/lib/features/kds/components/kitchen-sop-modal.svelte";
function Kitchen_sop_modal($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      const isOpen = derived(() => kdsStore.sopModalOpen);
      const menus = derived(() => posDb.menus);
      const inventory = derived(() => posDb.inventory);
      function getIngredientName(id) {
        const found = inventory().find((i) => i.id === id);
        return found ? found.name : id;
      }
      {
        let footer = function($$renderer3) {
          validate_snippet_args($$renderer3);
          Button($$renderer3, {
            variant: "slate",
            size: "sm",
            class: "w-full font-bold",
            onclick: () => kdsStore.closeSopModal(),
            children: prevent_snippet_stringification(($$renderer4) => {
              $$renderer4.push(`<!---->Tutup Panduan`);
            })
          });
        };
        prevent_snippet_stringification(footer);
        Modal($$renderer2, {
          open: isOpen(),
          title: "SOP Standar Takaran Dapur",
          icon: "menu_book",
          onclose: () => kdsStore.closeSopModal(),
          maxWidth: "max-w-md",
          footer,
          children: prevent_snippet_stringification(($$renderer3) => {
            $$renderer3.push(`<div class="space-y-2.5 max-h-[60vh] overflow-y-auto no-scrollbar">`);
            push_element($$renderer3, "div", 25, 2);
            $$renderer3.push(`<!--[-->`);
            const each_array = ensure_array_like(menus());
            for (let $$index_1 = 0, $$length = each_array.length; $$index_1 < $$length; $$index_1++) {
              let m = each_array[$$index_1];
              $$renderer3.push(`<div class="p-2.5 bg-slate-50 border border-slate-200 rounded-xl">`);
              push_element($$renderer3, "div", 27, 6);
              $$renderer3.push(`<div class="flex items-center justify-between">`);
              push_element($$renderer3, "div", 28, 8);
              $$renderer3.push(`<h4 class="font-bold text-xs text-slate-900 flex items-center gap-1">`);
              push_element($$renderer3, "h4", 29, 10);
              Icon($$renderer3, {
                name: m.icon || "ramen_dining",
                class: "text-[16px] text-brand-red"
              });
              $$renderer3.push(`<!----> ${escape_html(m.name)}</h4>`);
              pop_element();
              $$renderer3.push(` <span class="text-[9px] uppercase font-bold text-slate-400">`);
              push_element($$renderer3, "span", 33, 10);
              $$renderer3.push(`${escape_html(m.category)}</span>`);
              pop_element();
              $$renderer3.push(`</div>`);
              pop_element();
              $$renderer3.push(` <p class="text-[10px] text-slate-500 mt-0.5 mb-1.5">`);
              push_element($$renderer3, "p", 35, 8);
              $$renderer3.push(`${escape_html(m.desc)}</p>`);
              pop_element();
              $$renderer3.push(` <div>`);
              push_element($$renderer3, "div", 37, 8);
              if (m.stockBahan && m.stockBahan.length > 0) {
                $$renderer3.push(`<!--[0--><!--[-->`);
                const each_array_1 = ensure_array_like(m.stockBahan);
                for (let $$index = 0, $$length2 = each_array_1.length; $$index < $$length2; $$index++) {
                  let b = each_array_1[$$index];
                  $$renderer3.push(`<span class="inline-block px-1.5 py-0.5 bg-white border border-slate-200 rounded text-slate-800 font-bold text-[10px] mr-1 mb-0.5">`);
                  push_element($$renderer3, "span", 40, 14);
                  $$renderer3.push(`${escape_html(b.qty)}x ${escape_html(getIngredientName(b.id))}</span>`);
                  pop_element();
                }
                $$renderer3.push(`<!--]-->`);
              } else {
                $$renderer3.push(`<!--[-1--><span class="text-slate-400 italic text-[10px]">`);
                push_element($$renderer3, "span", 45, 12);
                $$renderer3.push(`Tanpa takaran bahan baku</span>`);
                pop_element();
              }
              $$renderer3.push(`<!--]--></div>`);
              pop_element();
              $$renderer3.push(`</div>`);
              pop_element();
            }
            $$renderer3.push(`<!--]--></div>`);
            pop_element();
          })
        });
      }
    },
    Kitchen_sop_modal
  );
}
Kitchen_sop_modal.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};
Kds_view[FILENAME] = "src/lib/features/kds/components/kds-view.svelte";
prevent_snippet_stringification(ticketCard);
function ticketCard($$renderer, ticket) {
  validate_snippet_args($$renderer);
  const isUrgent = ticket.elapsedMinutes >= 10;
  $$renderer.push(`<div${attr_class(`bg-white rounded-xl p-3.5 border shadow-subtle flex flex-col justify-between transition-all ${ticket.status === "cooking" ? isUrgent ? "border-brand-red border-2 shadow-card" : "border-amber-300" : ticket.status === "ready" ? "border-emerald-300" : "border-slate-200"}`)}>`);
  push_element($$renderer, "div", 149, 2);
  $$renderer.push(`<div>`);
  push_element($$renderer, "div", 152, 4);
  $$renderer.push(`<div class="flex items-center justify-between pb-2 border-b border-slate-100 mb-2">`);
  push_element($$renderer, "div", 153, 6);
  $$renderer.push(`<div>`);
  push_element($$renderer, "div", 154, 8);
  $$renderer.push(`<span class="font-mono font-extrabold text-xs text-brand-red">`);
  push_element($$renderer, "span", 155, 10);
  $$renderer.push(`#${escape_html(ticket.invoice)}</span>`);
  pop_element();
  $$renderer.push(` <h4 class="font-bold text-xs text-slate-900">`);
  push_element($$renderer, "h4", 156, 10);
  $$renderer.push(`${escape_html(ticket.customerName || "Pelanggan")}</h4>`);
  pop_element();
  $$renderer.push(`</div>`);
  pop_element();
  $$renderer.push(` <div class="text-right">`);
  push_element($$renderer, "div", 158, 8);
  $$renderer.push(`<span class="font-mono text-[10px] text-slate-400 block">`);
  push_element($$renderer, "span", 159, 10);
  $$renderer.push(`${escape_html(ticket.orderTime)}</span>`);
  pop_element();
  $$renderer.push(` <span${attr_class(`inline-flex items-center gap-0.5 text-[10px] font-bold ${isUrgent ? "text-brand-red animate-pulse" : "text-slate-600"}`)}>`);
  push_element($$renderer, "span", 160, 10);
  Icon($$renderer, { name: "timer", class: "text-[12px]" });
  $$renderer.push(`<!----> ${escape_html(ticket.elapsedMinutes)} mnt</span>`);
  pop_element();
  $$renderer.push(`</div>`);
  pop_element();
  $$renderer.push(`</div>`);
  pop_element();
  $$renderer.push(` <div class="space-y-1 my-1.5">`);
  push_element($$renderer, "div", 167, 6);
  $$renderer.push(`<!--[-->`);
  const each_array = ensure_array_like(ticket.items);
  for (let idx = 0, $$length = each_array.length; idx < $$length; idx++) {
    let item = each_array[idx];
    $$renderer.push(`<div role="button" tabindex="0" class="py-1.5 border-b border-dashed border-slate-100 last:border-0 cursor-pointer select-none group/item">`);
    push_element($$renderer, "div", 169, 10);
    $$renderer.push(`<div${attr_class(`flex items-start justify-between text-xs ${item.done ? "line-through text-slate-400" : "font-bold text-slate-900"}`)}>`);
    push_element($$renderer, "div", 176, 12);
    $$renderer.push(`<span class="flex items-center gap-1">`);
    push_element($$renderer, "span", 177, 14);
    Icon($$renderer, {
      name: item.done ? "check_box" : "check_box_outline_blank",
      class: `text-[14px] ${item.done ? "text-brand-green fill" : "text-slate-300 group-hover/item:text-slate-500"}`
    });
    $$renderer.push(`<!----> ${escape_html(item.qty)}x ${escape_html(item.name)}</span>`);
    pop_element();
    $$renderer.push(`</div>`);
    pop_element();
    $$renderer.push(` `);
    if (item.spiceLevel) {
      $$renderer.push(`<!--[0--><span${attr_class(`inline-block mt-0.5 px-1.5 py-0.2 rounded text-[9px] font-bold ${item.done ? "bg-slate-100 text-slate-400" : "bg-red-50 text-brand-red"}`)}>`);
      push_element($$renderer, "span", 186, 14);
      $$renderer.push(`${escape_html(item.spiceLevel)}</span>`);
      pop_element();
    } else {
      $$renderer.push("<!--[-1-->");
    }
    $$renderer.push(`<!--]--> `);
    if (item.toppings && item.toppings.length > 0) {
      $$renderer.push(`<!--[0--><div${attr_class(`mt-0.5 text-[9px] ${item.done ? "text-slate-400" : "text-amber-800 font-semibold"}`)}>`);
      push_element($$renderer, "div", 191, 14);
      $$renderer.push(`+ ${escape_html(item.toppings.join(", "))}</div>`);
      pop_element();
    } else {
      $$renderer.push("<!--[-1-->");
    }
    $$renderer.push(`<!--]--> `);
    if (item.note) {
      $$renderer.push(`<!--[0--><p${attr_class(`text-[9px] ${item.done ? "text-slate-300" : "text-slate-500 italic"} mt-0.5`)}>`);
      push_element($$renderer, "p", 196, 14);
      $$renderer.push(`"${escape_html(item.note)}"</p>`);
      pop_element();
    } else {
      $$renderer.push("<!--[-1-->");
    }
    $$renderer.push(`<!--]--></div>`);
    pop_element();
  }
  $$renderer.push(`<!--]--></div>`);
  pop_element();
  $$renderer.push(`</div>`);
  pop_element();
  $$renderer.push(` <div class="mt-2.5 pt-2">`);
  push_element($$renderer, "div", 206, 4);
  if (ticket.status === "waiting") {
    $$renderer.push("<!--[0-->");
    Button($$renderer, {
      variant: "yellow",
      size: "sm",
      icon: "skillet",
      class: "w-full font-bold shadow-subtle",
      onclick: () => kdsStore.updateTicketStatus(ticket.id, "cooking"),
      children: prevent_snippet_stringification(($$renderer2) => {
        $$renderer2.push(`<!---->Mulai Masak`);
      })
    });
  } else if (ticket.status === "cooking") {
    $$renderer.push("<!--[1-->");
    Button($$renderer, {
      variant: "green",
      size: "sm",
      icon: "check_circle",
      class: "w-full font-bold shadow-subtle",
      onclick: () => kdsStore.updateTicketStatus(ticket.id, "ready"),
      children: prevent_snippet_stringification(($$renderer2) => {
        $$renderer2.push(`<!---->Pesanan Siap Saji`);
      })
    });
  } else {
    $$renderer.push("<!--[-1-->");
    Button($$renderer, {
      variant: "outline",
      size: "sm",
      icon: "done_all",
      class: "w-full font-bold bg-slate-100 hover:bg-slate-200 text-slate-700",
      onclick: () => kdsStore.updateTicketStatus(ticket.id, "completed"),
      children: prevent_snippet_stringification(($$renderer2) => {
        $$renderer2.push(`<!---->Selesai Diantar`);
      })
    });
  }
  $$renderer.push(`<!--]--></div>`);
  pop_element();
  $$renderer.push(`</div>`);
  pop_element();
}
function Kds_view($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let { role = "cooker" } = $$props;
      const waiting = derived(() => kdsStore.waitingTickets);
      const cooking = derived(() => kdsStore.cookingTickets);
      const ready = derived(() => kdsStore.readyTickets);
      const activeCount = derived(() => kdsStore.activeCount);
      const lowStock = derived(() => posDb.lowStockItems);
      $$renderer2.push(`<div class="w-full">`);
      push_element($$renderer2, "div", 23, 0);
      $$renderer2.push(`<div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-5">`);
      push_element($$renderer2, "div", 25, 2);
      $$renderer2.push(`<div>`);
      push_element($$renderer2, "div", 26, 4);
      $$renderer2.push(`<h2 class="text-lg font-extrabold text-slate-900 flex items-center gap-2">`);
      push_element($$renderer2, "h2", 27, 6);
      $$renderer2.push(`<span>`);
      push_element($$renderer2, "span", 28, 8);
      $$renderer2.push(`Antrian Dapur (KDS Live)</span>`);
      pop_element();
      $$renderer2.push(` <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-900 border border-amber-200">`);
      push_element($$renderer2, "span", 29, 8);
      $$renderer2.push(`Real-Time Kitchen</span>`);
      pop_element();
      $$renderer2.push(`</h2>`);
      pop_element();
      $$renderer2.push(` <p class="text-xs text-slate-500">`);
      push_element($$renderer2, "p", 33, 6);
      $$renderer2.push(`Sentuh item/topping untuk mencoret takaran yang sudah dimasak.</p>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <div class="flex items-center gap-2">`);
      push_element($$renderer2, "div", 37, 4);
      Button($$renderer2, {
        variant: "outline",
        size: "sm",
        icon: "menu_book",
        onclick: () => kdsStore.openSopModal(),
        children: prevent_snippet_stringification(($$renderer3) => {
          $$renderer3.push(`<!---->SOP Takaran`);
        })
      });
      $$renderer2.push(`<!----> <div class="px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-bold flex items-center gap-2 shadow-subtle">`);
      push_element($$renderer2, "div", 46, 6);
      $$renderer2.push(`<span class="w-2 h-2 rounded-full bg-brand-green animate-pulse">`);
      push_element($$renderer2, "span", 47, 8);
      $$renderer2.push(`</span>`);
      pop_element();
      $$renderer2.push(` <span>`);
      push_element($$renderer2, "span", 48, 8);
      $$renderer2.push(`${escape_html(activeCount())} Pesanan Aktif</span>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` `);
      if (lowStock().length > 0) {
        $$renderer2.push(`<!--[0--><div class="mb-4 p-3 rounded-xl bg-brand-redSoft border border-brand-red/20 flex items-center justify-between">`);
        push_element($$renderer2, "div", 55, 4);
        $$renderer2.push(`<div class="flex items-center gap-2.5">`);
        push_element($$renderer2, "div", 56, 6);
        Icon($$renderer2, { name: "error", fill: true, class: "text-brand-red text-xl" });
        $$renderer2.push(`<!----> <div>`);
        push_element($$renderer2, "div", 58, 8);
        $$renderer2.push(`<h4 class="text-xs font-bold text-brand-red">`);
        push_element($$renderer2, "h4", 59, 10);
        $$renderer2.push(`Peringatan Stok Dapur Kritis</h4>`);
        pop_element();
        $$renderer2.push(` <p class="text-[11px] text-slate-600 mt-0.5">`);
        push_element($$renderer2, "p", 60, 10);
        $$renderer2.push(`Bahan baku <strong>`);
        push_element($$renderer2, "strong", 61, 23);
        $$renderer2.push(`${escape_html(lowStock().map((i) => `${i.name} (${i.stock} ${i.unit})`).join(", "))}</strong>`);
        pop_element();
        $$renderer2.push(` menipis!</p>`);
        pop_element();
        $$renderer2.push(`</div>`);
        pop_element();
        $$renderer2.push(`</div>`);
        pop_element();
        $$renderer2.push(` <a${attr("href", role === "owner" ? "/owner/inventory" : "/cooker/inventory")} class="text-xs font-bold text-brand-red hover:underline shrink-0">`);
        push_element($$renderer2, "a", 65, 6);
        $$renderer2.push(`Periksa Stok</a>`);
        pop_element();
        $$renderer2.push(`</div>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> <div class="grid grid-cols-1 md:grid-cols-3 gap-5 w-full items-start">`);
      push_element($$renderer2, "div", 75, 2);
      $$renderer2.push(`<div class="bg-slate-200/60 rounded-xl p-3.5 border border-slate-300/80 flex flex-col min-h-[500px]">`);
      push_element($$renderer2, "div", 78, 4);
      $$renderer2.push(`<div class="flex items-center justify-between mb-3 pb-2 border-b border-slate-300">`);
      push_element($$renderer2, "div", 79, 6);
      $$renderer2.push(`<div class="flex items-center gap-2">`);
      push_element($$renderer2, "div", 80, 8);
      $$renderer2.push(`<span class="w-2.5 h-2.5 rounded-full bg-brand-red">`);
      push_element($$renderer2, "span", 81, 10);
      $$renderer2.push(`</span>`);
      pop_element();
      $$renderer2.push(` <h3 class="text-xs font-extrabold uppercase tracking-wider text-slate-800">`);
      push_element($$renderer2, "h3", 82, 10);
      $$renderer2.push(`Menunggu Dimasak</h3>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-brand-red text-white tabular-nums">`);
      push_element($$renderer2, "span", 84, 8);
      $$renderer2.push(`${escape_html(waiting().length)}</span>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <div class="space-y-3 flex-1 overflow-y-auto max-h-[calc(100vh-250px)] no-scrollbar">`);
      push_element($$renderer2, "div", 88, 6);
      if (waiting().length === 0) {
        $$renderer2.push(`<!--[0--><div class="py-12 text-center text-xs text-slate-400">`);
        push_element($$renderer2, "div", 90, 10);
        $$renderer2.push(`Tidak ada antrian baru</div>`);
        pop_element();
      } else {
        $$renderer2.push(`<!--[-1--><!--[-->`);
        const each_array_1 = ensure_array_like(waiting());
        for (let $$index = 0, $$length = each_array_1.length; $$index < $$length; $$index++) {
          let ticket = each_array_1[$$index];
          ticketCard($$renderer2, ticket);
        }
        $$renderer2.push(`<!--]-->`);
      }
      $$renderer2.push(`<!--]--></div>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <div class="bg-amber-50/60 rounded-xl p-3.5 border border-amber-200 flex flex-col min-h-[500px]">`);
      push_element($$renderer2, "div", 100, 4);
      $$renderer2.push(`<div class="flex items-center justify-between mb-3 pb-2 border-b border-amber-200">`);
      push_element($$renderer2, "div", 101, 6);
      $$renderer2.push(`<div class="flex items-center gap-2">`);
      push_element($$renderer2, "div", 102, 8);
      $$renderer2.push(`<span class="w-2.5 h-2.5 rounded-full bg-brand-yellow">`);
      push_element($$renderer2, "span", 103, 10);
      $$renderer2.push(`</span>`);
      pop_element();
      $$renderer2.push(` <h3 class="text-xs font-extrabold uppercase tracking-wider text-amber-900">`);
      push_element($$renderer2, "h3", 104, 10);
      $$renderer2.push(`Sedang Dimasak</h3>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-brand-yellow text-white tabular-nums">`);
      push_element($$renderer2, "span", 106, 8);
      $$renderer2.push(`${escape_html(cooking().length)}</span>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <div class="space-y-3 flex-1 overflow-y-auto max-h-[calc(100vh-250px)] no-scrollbar">`);
      push_element($$renderer2, "div", 110, 6);
      if (cooking().length === 0) {
        $$renderer2.push(`<!--[0--><div class="py-12 text-center text-amber-700/60">`);
        push_element($$renderer2, "div", 112, 10);
        $$renderer2.push(`Tidak ada yang sedang dimasak</div>`);
        pop_element();
      } else {
        $$renderer2.push(`<!--[-1--><!--[-->`);
        const each_array_2 = ensure_array_like(cooking());
        for (let $$index_1 = 0, $$length = each_array_2.length; $$index_1 < $$length; $$index_1++) {
          let ticket = each_array_2[$$index_1];
          ticketCard($$renderer2, ticket);
        }
        $$renderer2.push(`<!--]-->`);
      }
      $$renderer2.push(`<!--]--></div>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <div class="bg-emerald-50/60 rounded-xl p-3.5 border border-emerald-200 flex flex-col min-h-[500px]">`);
      push_element($$renderer2, "div", 122, 4);
      $$renderer2.push(`<div class="flex items-center justify-between mb-3 pb-2 border-b border-emerald-200">`);
      push_element($$renderer2, "div", 123, 6);
      $$renderer2.push(`<div class="flex items-center gap-2">`);
      push_element($$renderer2, "div", 124, 8);
      $$renderer2.push(`<span class="w-2.5 h-2.5 rounded-full bg-brand-green">`);
      push_element($$renderer2, "span", 125, 10);
      $$renderer2.push(`</span>`);
      pop_element();
      $$renderer2.push(` <h3 class="text-xs font-extrabold uppercase tracking-wider text-emerald-900">`);
      push_element($$renderer2, "h3", 126, 10);
      $$renderer2.push(`Siap Disajikan</h3>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-brand-green text-white tabular-nums">`);
      push_element($$renderer2, "span", 128, 8);
      $$renderer2.push(`${escape_html(ready().length)}</span>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <div class="space-y-3 flex-1 overflow-y-auto max-h-[calc(100vh-250px)] no-scrollbar">`);
      push_element($$renderer2, "div", 132, 6);
      if (ready().length === 0) {
        $$renderer2.push(`<!--[0--><div class="py-12 text-center text-emerald-700/60">`);
        push_element($$renderer2, "div", 134, 10);
        $$renderer2.push(`Tidak ada pesanan menunggu diantar</div>`);
        pop_element();
      } else {
        $$renderer2.push(`<!--[-1--><!--[-->`);
        const each_array_3 = ensure_array_like(ready());
        for (let $$index_2 = 0, $$length = each_array_3.length; $$index_2 < $$length; $$index_2++) {
          let ticket = each_array_3[$$index_2];
          ticketCard($$renderer2, ticket);
        }
        $$renderer2.push(`<!--]-->`);
      }
      $$renderer2.push(`<!--]--></div>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(`  `);
      Kitchen_sop_modal($$renderer2);
      $$renderer2.push(`<!---->`);
    },
    Kds_view
  );
}
Kds_view.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};

export { Kds_view as K };
//# sourceMappingURL=kds-view-73oYtz-I.js.map
