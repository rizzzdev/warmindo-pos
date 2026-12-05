import { p as prevent_snippet_stringification, k as ensure_array_like, e as escape_html, b as attr_class, d as derived, m as bind_props, F as FILENAME } from './index.js-CqOAbHPq.js';
import { I as Icon } from './icon-BayBWF83.js';
import { B as Button } from './button-DpViPgLF.js';
import { D as Data_table } from './data-table-Bi_OYoPm.js';
import { M as Modal } from './modal-C3C2HU5l.js';
import { F as Form_field, I as Input } from './input-ICgykIYl.js';
import { D as Dropdown_select } from './dropdown-select-CRd_cyMn.js';
import { p as posDb } from './pos-db.svelte-Bd6WnviW.js';
import { t as toastStore } from './toast.store.svelte-BMol59kN.js';
import './auth.store.svelte-BrWShx9m.js';
import { p as push_element, a as pop_element, v as validate_snippet_args } from './dev-JjV5T70m.js';
import { d as downloadCsv } from './export-csv.util-D0ZeHUu3.js';

function formatDateTime(dateInput) {
  const date = typeof dateInput === "string" ? new Date(dateInput) : dateInput;
  if (isNaN(date.getTime())) return "-";
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = date.getFullYear();
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");
  return `${day}/${month}/${year} ${hours}:${minutes}`;
}
Opname_modal[FILENAME] = "src/lib/features/inventory-opname/components/opname-modal.svelte";
function Opname_modal($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let { open = false, selectedItemId = "", onclose } = $$props;
      let itemId = "";
      let physicalStock = 0;
      let reason = "Rutin_Harian";
      const inventory = derived(() => posDb.inventory);
      const currentItem = derived(() => inventory().find((i) => i.id === itemId) || inventory()[0]);
      const inventoryOptions = derived(() => inventory().map((item) => ({
        value: item.id,
        label: item.name,
        badge: `${item.stock} ${item.unit}`,
        subtitle: `Min: ${item.minStock} ${item.unit} • ${item.category}`
      })));
      const reasonOptions = [
        {
          value: "Rutin_Harian",
          label: "Opname Rutin Tutup Shift / Harian",
          icon: "schedule"
        },
        {
          value: "Bahan_Rusak",
          label: "Bahan Rusak / Basi / Kadaluarsa",
          icon: "delete_forever"
        },
        {
          value: "Tumpah_Terbuang",
          label: "Tumpah / Tercecer Saat Masak",
          icon: "warning"
        },
        {
          value: "Selisih_Tak_Tercatat",
          label: "Selisih Tak Terdata / Koreksi Takaran",
          icon: "help_outline"
        }
      ];
      function onItemChange() {
        const item = inventory().find((i) => i.id === itemId);
        if (item) {
          physicalStock = item.stock;
        }
      }
      const diff = derived(() => physicalStock - (currentItem()?.stock || 0));
      const reasonLabels = {
        "Rutin_Harian": "Opname Rutin Tutup Shift / Harian",
        "Bahan_Rusak": "Bahan Rusak / Basi / Kadaluarsa",
        "Tumpah_Terbuang": "Tumpah / Tercecer Saat Masak",
        "Selisih_Tak_Tercatat": "Selisih Tak Terdata / Koreksi Takaran"
      };
      async function handleSave() {
        if (!currentItem()) return;
        const oldStock = currentItem().stock;
        const delta = physicalStock - oldStock;
        await posDb.adjustIngredientStock(itemId, delta);
        const diffFormatted = `${diff() >= 0 ? "+" : ""}${diff()} ${currentItem().unit}`;
        posDb.opnameLogs.unshift({
          date: formatDateTime(/* @__PURE__ */ new Date()),
          name: currentItem().name,
          sysStock: `${oldStock} ${currentItem().unit}`,
          phyStock: `${physicalStock} ${currentItem().unit}`,
          diff: diffFormatted,
          reason: reasonLabels[reason] || reason
        });
        toastStore.success(`Stok ${currentItem().name} disesuaikan!`);
        onclose();
      }
      let $$settled = true;
      let $$inner_renderer;
      function $$render_inner($$renderer3) {
        {
          let footer = function($$renderer4) {
            validate_snippet_args($$renderer4);
            $$renderer4.push(`<div class="flex items-center gap-2">`);
            push_element($$renderer4, "div", 153, 4);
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
              variant: "green",
              size: "sm",
              icon: "save",
              class: "w-2/3 shadow-card font-bold",
              onclick: handleSave,
              children: prevent_snippet_stringification(($$renderer5) => {
                $$renderer5.push(`<!---->Simpan Penyesuaian`);
              })
            });
            $$renderer4.push(`<!----></div>`);
            pop_element();
          };
          prevent_snippet_stringification(footer);
          Modal($$renderer3, {
            open,
            title: "Form Opname Fisik Bahan",
            icon: "scale",
            onclose,
            maxWidth: "max-w-sm",
            footer,
            children: prevent_snippet_stringification(($$renderer4) => {
              $$renderer4.push(`<div class="space-y-3">`);
              push_element($$renderer4, "div", 93, 2);
              Form_field($$renderer4, {
                label: "Pilih Bahan Baku:",
                children: prevent_snippet_stringification(($$renderer5) => {
                  Dropdown_select($$renderer5, {
                    id: "opname-item-select",
                    options: inventoryOptions(),
                    onchange: onItemChange,
                    placeholder: "Pilih bahan baku...",
                    searchPlaceholder: "Cari bahan baku...",
                    get value() {
                      return itemId;
                    },
                    set value($$value) {
                      itemId = $$value;
                      $$settled = false;
                    }
                  });
                })
              });
              $$renderer4.push(`<!----> <div class="grid grid-cols-2 gap-2.5">`);
              push_element($$renderer4, "div", 105, 4);
              $$renderer4.push(`<div class="bg-slate-50 p-2.5 rounded-xl border border-slate-200">`);
              push_element($$renderer4, "div", 106, 6);
              $$renderer4.push(`<span class="text-[10px] text-slate-500">`);
              push_element($$renderer4, "span", 107, 8);
              $$renderer4.push(`Stok Sistem:</span>`);
              pop_element();
              $$renderer4.push(` <p class="text-sm font-mono font-bold text-slate-900 mt-0.5">`);
              push_element($$renderer4, "p", 108, 8);
              $$renderer4.push(`${escape_html(currentItem()?.stock || 0)} ${escape_html(currentItem()?.unit || "gram")}</p>`);
              pop_element();
              $$renderer4.push(`</div>`);
              pop_element();
              $$renderer4.push(` <div>`);
              push_element($$renderer4, "div", 112, 6);
              Form_field($$renderer4, {
                label: "Hitungan Fisik Riil:",
                children: prevent_snippet_stringification(($$renderer5) => {
                  Input($$renderer5, {
                    type: "number",
                    placeholder: "0",
                    class: "font-mono font-bold",
                    get value() {
                      return physicalStock;
                    },
                    set value($$value) {
                      physicalStock = $$value;
                      $$settled = false;
                    }
                  });
                })
              });
              $$renderer4.push(`<!----></div>`);
              pop_element();
              $$renderer4.push(`</div>`);
              pop_element();
              $$renderer4.push(` <div class="bg-slate-100 p-2.5 rounded-xl border border-slate-200 flex items-center justify-between text-xs">`);
              push_element($$renderer4, "div", 125, 4);
              $$renderer4.push(`<span class="font-bold text-slate-700">`);
              push_element($$renderer4, "span", 126, 6);
              $$renderer4.push(`Selisih Stok:</span>`);
              pop_element();
              $$renderer4.push(` `);
              if (diff() === 0) {
                $$renderer4.push(`<!--[0--><span class="font-mono font-extrabold text-emerald-700 tabular-nums">`);
                push_element($$renderer4, "span", 128, 8);
                $$renderer4.push(`0 ${escape_html(currentItem()?.unit)} (Sesuai)</span>`);
                pop_element();
              } else if (diff() < 0) {
                $$renderer4.push(`<!--[1--><span class="font-mono font-extrabold text-brand-red tabular-nums">`);
                push_element($$renderer4, "span", 132, 8);
                $$renderer4.push(`${escape_html(diff())} ${escape_html(currentItem()?.unit)} (Kurang / Bocor)</span>`);
                pop_element();
              } else {
                $$renderer4.push(`<!--[-1--><span class="font-mono font-extrabold text-brand-blue tabular-nums">`);
                push_element($$renderer4, "span", 136, 8);
                $$renderer4.push(`+${escape_html(diff())} ${escape_html(currentItem()?.unit)} (Surplus / Lebih)</span>`);
                pop_element();
              }
              $$renderer4.push(`<!--]--></div>`);
              pop_element();
              $$renderer4.push(` `);
              Form_field($$renderer4, {
                label: "Alasan Penyesuaian:",
                children: prevent_snippet_stringification(($$renderer5) => {
                  Dropdown_select($$renderer5, {
                    id: "opname-reason-select",
                    options: reasonOptions,
                    placeholder: "Pilih alasan penyesuaian...",
                    get value() {
                      return reason;
                    },
                    set value($$value) {
                      reason = $$value;
                      $$settled = false;
                    }
                  });
                })
              });
              $$renderer4.push(`<!----></div>`);
              pop_element();
            })
          });
        }
      }
      do {
        $$settled = true;
        $$inner_renderer = $$renderer2.copy();
        $$render_inner($$inner_renderer);
      } while (!$$settled);
      $$renderer2.subsume($$inner_renderer);
      bind_props($$props, { open });
    },
    Opname_modal
  );
}
Opname_modal.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};
Inventory_item_modal[FILENAME] = "src/lib/features/inventory-opname/components/inventory-item-modal.svelte";
function Inventory_item_modal($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let { open = false, editingItem = null, onclose } = $$props;
      let name = "";
      let category = "Mie Instan";
      let stock = 100;
      let minStock = 20;
      let unit = "bungkus";
      let usagePerPortion = "1 bungkus";
      const categoryOptions = [
        {
          value: "Mie Instan",
          label: "Mie Instan",
          icon: "ramen_dining"
        },
        {
          value: "Protein & Lauk",
          label: "Protein & Lauk",
          icon: "egg"
        },
        {
          value: "Bumbu & Sayur",
          label: "Bumbu & Sayur",
          icon: "psychiatry"
        },
        {
          value: "Minuman & Bubuk",
          label: "Minuman & Bubuk",
          icon: "local_cafe"
        },
        {
          value: "Topping & Lainnya",
          label: "Topping & Lainnya",
          icon: "lunch_dining"
        }
      ];
      const unitOptions = [
        { value: "bungkus", label: "bungkus (Bks)" },
        { value: "butir", label: "butir (Btr)" },
        { value: "gram", label: "gram (Gr)" },
        { value: "ml", label: "mililiter (Ml)" },
        { value: "sachet", label: "sachet (Sct)" },
        { value: "porsi", label: "porsi (Prs)" }
      ];
      let $$settled = true;
      let $$inner_renderer;
      function $$render_inner($$renderer3) {
        Modal($$renderer3, {
          open,
          title: editingItem ? "Edit Data Bahan Baku" : "Tambah Bahan Baku Baru",
          onclose,
          maxWidth: "max-w-sm",
          children: prevent_snippet_stringification(($$renderer4) => {
            $$renderer4.push(`<form class="space-y-3">`);
            push_element($$renderer4, "form", 97, 2);
            Form_field($$renderer4, {
              label: "Nama Bahan Baku:",
              children: prevent_snippet_stringification(($$renderer5) => {
                Input($$renderer5, {
                  type: "text",
                  required: true,
                  placeholder: "Cth: Indomie Goreng Spesial",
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
            $$renderer4.push(`<!----> <div class="grid grid-cols-2 gap-2.5">`);
            push_element($$renderer4, "div", 107, 4);
            Form_field($$renderer4, {
              label: "Kategori:",
              children: prevent_snippet_stringification(($$renderer5) => {
                Dropdown_select($$renderer5, {
                  id: "item-category-select",
                  options: categoryOptions,
                  placeholder: "Pilih Kategori...",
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
              label: "Satuan:",
              children: prevent_snippet_stringification(($$renderer5) => {
                Dropdown_select($$renderer5, {
                  id: "item-unit-select",
                  options: unitOptions,
                  placeholder: "Pilih Satuan...",
                  get value() {
                    return unit;
                  },
                  set value($$value) {
                    unit = $$value;
                    $$settled = false;
                  }
                });
              })
            });
            $$renderer4.push(`<!----></div>`);
            pop_element();
            $$renderer4.push(` <div class="grid grid-cols-2 gap-2.5">`);
            push_element($$renderer4, "div", 127, 4);
            Form_field($$renderer4, {
              label: "Stok Saat Ini:",
              children: prevent_snippet_stringification(($$renderer5) => {
                Input($$renderer5, {
                  type: "number",
                  required: true,
                  min: 0,
                  class: "font-mono font-bold",
                  get value() {
                    return stock;
                  },
                  set value($$value) {
                    stock = $$value;
                    $$settled = false;
                  }
                });
              })
            });
            $$renderer4.push(`<!----> `);
            Form_field($$renderer4, {
              label: "Batas Minimum:",
              children: prevent_snippet_stringification(($$renderer5) => {
                Input($$renderer5, {
                  type: "number",
                  required: true,
                  min: 0,
                  class: "font-mono font-bold",
                  get value() {
                    return minStock;
                  },
                  set value($$value) {
                    minStock = $$value;
                    $$settled = false;
                  }
                });
              })
            });
            $$renderer4.push(`<!----></div>`);
            pop_element();
            $$renderer4.push(` `);
            Form_field($$renderer4, {
              label: "Standar Takaran per Porsi:",
              children: prevent_snippet_stringification(($$renderer5) => {
                Input($$renderer5, {
                  type: "text",
                  required: true,
                  placeholder: "Cth: 1 bungkus / 50 gram",
                  get value() {
                    return usagePerPortion;
                  },
                  set value($$value) {
                    usagePerPortion = $$value;
                    $$settled = false;
                  }
                });
              })
            });
            $$renderer4.push(`<!----> <div class="border-t border-slate-100 pt-3 flex items-center gap-2">`);
            push_element($$renderer4, "div", 158, 4);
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
              variant: "green",
              size: "sm",
              class: "w-2/3 shadow-card font-bold",
              children: prevent_snippet_stringification(($$renderer5) => {
                $$renderer5.push(`<!---->${escape_html(editingItem ? "Simpan Perubahan" : "Tambah Bahan")}`);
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
    Inventory_item_modal
  );
}
Inventory_item_modal.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};
Inventory_view[FILENAME] = "src/lib/features/inventory-opname/components/inventory-view.svelte";
function Inventory_view($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let { role = "owner" } = $$props;
      let opnameModalOpen = false;
      let itemModalOpen = false;
      let selectedItemId = "B01";
      let editingItem = null;
      const isOwner = derived(() => role === "owner");
      const inventory = derived(() => posDb.inventory);
      const logs = derived(() => posDb.opnameLogs);
      function openOpname(itemId = "B01") {
        selectedItemId = itemId;
        opnameModalOpen = true;
      }
      function openAddItem() {
        editingItem = null;
        itemModalOpen = true;
      }
      function handleExportCsv() {
        let csv = "ID,Nama Bahan,Kategori,Stok Saat Ini,Batas Minimum,Satuan,Status\n";
        inventory().forEach((i) => {
          csv += `"${i.id}","${i.name}","${i.category}",${i.stock},${i.minStock},"${i.unit}","${i.status}"
`;
        });
        downloadCsv(csv, "WarmindoPOS-Stok-Bahan.csv");
        toastStore.success("File CSV Stok Bahan berhasil diunduh!");
      }
      let $$settled = true;
      let $$inner_renderer;
      function $$render_inner($$renderer3) {
        $$renderer3.push(`<div class="w-full">`);
        push_element($$renderer3, "div", 64, 0);
        $$renderer3.push(`<div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-5">`);
        push_element($$renderer3, "div", 66, 2);
        $$renderer3.push(`<div>`);
        push_element($$renderer3, "div", 67, 4);
        $$renderer3.push(`<h2 class="text-lg font-extrabold text-slate-900">`);
        push_element($$renderer3, "h2", 68, 6);
        $$renderer3.push(`Stok Bahan Baku &amp; Log Opname</h2>`);
        pop_element();
        $$renderer3.push(` <p class="text-xs text-slate-500">`);
        push_element($$renderer3, "p", 69, 6);
        $$renderer3.push(`Pantau pengurangan bahan otomatis per porsi, kelola master bahan baku, dan catat selisih opname fisik.</p>`);
        pop_element();
        $$renderer3.push(`</div>`);
        pop_element();
        $$renderer3.push(` <div class="flex items-center gap-2">`);
        push_element($$renderer3, "div", 73, 4);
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
        if (isOwner()) {
          $$renderer3.push("<!--[0-->");
          Button($$renderer3, {
            variant: "outline",
            size: "sm",
            icon: "add",
            onclick: openAddItem,
            children: prevent_snippet_stringification(($$renderer4) => {
              $$renderer4.push(`<!---->+ Bahan Baru`);
            })
          });
        } else {
          $$renderer3.push("<!--[-1-->");
        }
        $$renderer3.push(`<!--]--> `);
        Button($$renderer3, {
          variant: "green",
          size: "sm",
          icon: "add_task",
          class: "shadow-card font-bold",
          onclick: () => openOpname("B01"),
          children: prevent_snippet_stringification(($$renderer4) => {
            $$renderer4.push(`<!---->Input Opname Fisik`);
          })
        });
        $$renderer3.push(`<!----></div>`);
        pop_element();
        $$renderer3.push(`</div>`);
        pop_element();
        $$renderer3.push(` <div class="bg-white rounded-xl border border-slate-200 shadow-card overflow-hidden mb-5 w-full">`);
        push_element($$renderer3, "div", 105, 2);
        {
          let header = function($$renderer4) {
            validate_snippet_args($$renderer4);
            $$renderer4.push(`<tr class="border-b border-slate-200 bg-slate-50 text-slate-600 font-bold uppercase text-[10px]">`);
            push_element($$renderer4, "tr", 108, 8);
            $$renderer4.push(`<th class="py-3 px-4">`);
            push_element($$renderer4, "th", 109, 10);
            $$renderer4.push(`Nama Bahan Baku</th>`);
            pop_element();
            $$renderer4.push(`<th class="py-3 px-4">`);
            push_element($$renderer4, "th", 110, 10);
            $$renderer4.push(`Kategori &amp; Resep</th>`);
            pop_element();
            $$renderer4.push(`<th class="py-3 px-4">`);
            push_element($$renderer4, "th", 111, 10);
            $$renderer4.push(`Stok Saat Ini</th>`);
            pop_element();
            $$renderer4.push(`<th class="py-3 px-4">`);
            push_element($$renderer4, "th", 112, 10);
            $$renderer4.push(`Batas Minimum</th>`);
            pop_element();
            $$renderer4.push(`<th class="py-3 px-4">`);
            push_element($$renderer4, "th", 113, 10);
            $$renderer4.push(`Status</th>`);
            pop_element();
            $$renderer4.push(`<th class="py-3 px-4 text-right">`);
            push_element($$renderer4, "th", 114, 10);
            $$renderer4.push(`Aksi</th>`);
            pop_element();
            $$renderer4.push(`</tr>`);
            pop_element();
          }, body = function($$renderer4) {
            validate_snippet_args($$renderer4);
            $$renderer4.push(`<!--[-->`);
            const each_array = ensure_array_like(inventory());
            for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
              let item = each_array[$$index];
              const isLow = item.stock <= item.minStock;
              $$renderer4.push(`<tr class="hover:bg-slate-50/80 transition-colors">`);
              push_element($$renderer4, "tr", 121, 10);
              $$renderer4.push(`<td class="py-3 px-4">`);
              push_element($$renderer4, "td", 122, 12);
              $$renderer4.push(`<div class="font-bold text-slate-900">`);
              push_element($$renderer4, "div", 123, 14);
              $$renderer4.push(`${escape_html(item.name)}</div>`);
              pop_element();
              $$renderer4.push(` <div class="text-[10px] text-slate-400 font-mono">`);
              push_element($$renderer4, "div", 124, 14);
              $$renderer4.push(`Kode: ${escape_html(item.id)}</div>`);
              pop_element();
              $$renderer4.push(`</td>`);
              pop_element();
              $$renderer4.push(`<td class="py-3 px-4">`);
              push_element($$renderer4, "td", 126, 12);
              $$renderer4.push(`<span class="inline-block px-2 py-0.5 rounded text-[9px] font-semibold bg-slate-100 text-slate-700">`);
              push_element($$renderer4, "span", 127, 14);
              $$renderer4.push(`${escape_html(item.category)}</span>`);
              pop_element();
              $$renderer4.push(` <div class="text-[10px] text-slate-500 mt-0.5">`);
              push_element($$renderer4, "div", 130, 14);
              $$renderer4.push(`Takaran: ${escape_html(item.usagePerPortion)}</div>`);
              pop_element();
              $$renderer4.push(`</td>`);
              pop_element();
              $$renderer4.push(`<td${attr_class(`py-3 px-4 font-mono font-extrabold tabular-nums ${isLow ? "text-brand-red" : "text-slate-900"}`)}>`);
              push_element($$renderer4, "td", 132, 12);
              $$renderer4.push(`${escape_html(item.stock)} ${escape_html(item.unit)}</td>`);
              pop_element();
              $$renderer4.push(`<td class="py-3 px-4 text-slate-500 font-mono tabular-nums">`);
              push_element($$renderer4, "td", 135, 12);
              $$renderer4.push(`${escape_html(item.minStock)} ${escape_html(item.unit)}</td>`);
              pop_element();
              $$renderer4.push(`<td class="py-3 px-4">`);
              push_element($$renderer4, "td", 138, 12);
              if (isLow) {
                $$renderer4.push(`<!--[0--><span class="inline-flex items-center gap-0.5 px-2 py-0.5 rounded text-[9px] font-bold bg-red-100 text-brand-red border border-red-200">`);
                push_element($$renderer4, "span", 140, 16);
                $$renderer4.push(`Menipis</span>`);
                pop_element();
              } else {
                $$renderer4.push(`<!--[-1--><span class="inline-flex items-center gap-0.5 px-2 py-0.5 rounded text-[9px] font-bold bg-emerald-100 text-emerald-800">`);
                push_element($$renderer4, "span", 144, 16);
                $$renderer4.push(`Aman</span>`);
                pop_element();
              }
              $$renderer4.push(`<!--]--></td>`);
              pop_element();
              $$renderer4.push(`<td class="py-3 px-4 text-right">`);
              push_element($$renderer4, "td", 149, 12);
              $$renderer4.push(`<div class="flex items-center justify-end gap-1">`);
              push_element($$renderer4, "div", 150, 14);
              $$renderer4.push(`<button type="button" class="px-2 py-1 rounded-lg bg-slate-100 hover:bg-brand-green hover:text-white text-slate-700 font-bold text-[11px] transition-all cursor-pointer" title="Catat Opname Fisik">`);
              push_element($$renderer4, "button", 151, 16);
              $$renderer4.push(`Opname</button>`);
              pop_element();
              $$renderer4.push(` `);
              if (isOwner()) {
                $$renderer4.push(`<!--[0--><button type="button" aria-label="Edit Bahan" class="p-1 rounded text-slate-400 hover:text-brand-blue hover:bg-blue-50 cursor-pointer" title="Edit Data Bahan">`);
                push_element($$renderer4, "button", 160, 18);
                Icon($$renderer4, { name: "edit", class: "text-[16px]" });
                $$renderer4.push(`<!----></button>`);
                pop_element();
                $$renderer4.push(` <button type="button" aria-label="Hapus Bahan" class="p-1 rounded text-slate-400 hover:text-brand-red hover:bg-red-50 cursor-pointer" title="Hapus Bahan">`);
                push_element($$renderer4, "button", 169, 18);
                Icon($$renderer4, { name: "delete", class: "text-[16px]" });
                $$renderer4.push(`<!----></button>`);
                pop_element();
              } else {
                $$renderer4.push("<!--[-1-->");
              }
              $$renderer4.push(`<!--]--></div>`);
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
            isEmpty: inventory().length === 0,
            emptyTitle: "Belum Ada Bahan Baku",
            header,
            body
          });
        }
        $$renderer3.push(`<!----></div>`);
        pop_element();
        $$renderer3.push(` <div class="bg-white rounded-xl border border-slate-200 shadow-card p-4 w-full">`);
        push_element($$renderer3, "div", 188, 2);
        $$renderer3.push(`<div class="flex items-center justify-between mb-3">`);
        push_element($$renderer3, "div", 189, 4);
        $$renderer3.push(`<div class="flex items-center gap-2">`);
        push_element($$renderer3, "div", 190, 6);
        Icon($$renderer3, { name: "history_edu", class: "text-brand-blue text-lg" });
        $$renderer3.push(`<!----> <h3 class="font-bold text-slate-900 text-xs sm:text-sm">`);
        push_element($$renderer3, "h3", 192, 8);
        $$renderer3.push(`Riwayat Penyesuaian &amp; Opname Fisik (Stocktake Logs)</h3>`);
        pop_element();
        $$renderer3.push(`</div>`);
        pop_element();
        $$renderer3.push(`</div>`);
        pop_element();
        $$renderer3.push(` <div class="overflow-x-auto w-full">`);
        push_element($$renderer3, "div", 198, 4);
        $$renderer3.push(`<table class="w-full text-left text-xs">`);
        push_element($$renderer3, "table", 199, 6);
        $$renderer3.push(`<thead>`);
        push_element($$renderer3, "thead", 200, 8);
        $$renderer3.push(`<tr class="border-b border-slate-100 text-slate-500 text-[10px] font-bold uppercase">`);
        push_element($$renderer3, "tr", 201, 10);
        $$renderer3.push(`<th class="py-2.5 px-3">`);
        push_element($$renderer3, "th", 202, 12);
        $$renderer3.push(`Tanggal &amp; Jam</th>`);
        pop_element();
        $$renderer3.push(`<th class="py-2.5 px-3">`);
        push_element($$renderer3, "th", 203, 12);
        $$renderer3.push(`Nama Bahan</th>`);
        pop_element();
        $$renderer3.push(`<th class="py-2.5 px-3">`);
        push_element($$renderer3, "th", 204, 12);
        $$renderer3.push(`Stok Sistem</th>`);
        pop_element();
        $$renderer3.push(`<th class="py-2.5 px-3">`);
        push_element($$renderer3, "th", 205, 12);
        $$renderer3.push(`Hitungan Fisik</th>`);
        pop_element();
        $$renderer3.push(`<th class="py-2.5 px-3">`);
        push_element($$renderer3, "th", 206, 12);
        $$renderer3.push(`Selisih</th>`);
        pop_element();
        $$renderer3.push(`<th class="py-2.5 px-3">`);
        push_element($$renderer3, "th", 207, 12);
        $$renderer3.push(`Alasan / Catatan</th>`);
        pop_element();
        $$renderer3.push(`</tr>`);
        pop_element();
        $$renderer3.push(`</thead>`);
        pop_element();
        $$renderer3.push(`<tbody class="divide-y divide-slate-100 text-slate-700">`);
        push_element($$renderer3, "tbody", 210, 8);
        if (logs().length === 0) {
          $$renderer3.push(`<!--[0--><tr>`);
          push_element($$renderer3, "tr", 212, 12);
          $$renderer3.push(`<td colspan="6" class="py-8 text-center text-slate-400 font-medium">`);
          push_element($$renderer3, "td", 213, 14);
          $$renderer3.push(`Belum ada riwayat opname.</td>`);
          pop_element();
          $$renderer3.push(`</tr>`);
          pop_element();
        } else {
          $$renderer3.push(`<!--[-1--><!--[-->`);
          const each_array_1 = ensure_array_like(logs());
          for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
            let log = each_array_1[$$index_1];
            $$renderer3.push(`<tr class="hover:bg-slate-50/50">`);
            push_element($$renderer3, "tr", 217, 14);
            $$renderer3.push(`<td class="py-2.5 px-3 font-mono text-xs text-slate-500">`);
            push_element($$renderer3, "td", 218, 16);
            $$renderer3.push(`${escape_html(log.date)}</td>`);
            pop_element();
            $$renderer3.push(`<td class="py-2.5 px-3 font-bold text-slate-800">`);
            push_element($$renderer3, "td", 219, 16);
            $$renderer3.push(`${escape_html(log.name)}</td>`);
            pop_element();
            $$renderer3.push(`<td class="py-2.5 px-3 font-mono tabular-nums">`);
            push_element($$renderer3, "td", 220, 16);
            $$renderer3.push(`${escape_html(log.sysStock)}</td>`);
            pop_element();
            $$renderer3.push(`<td class="py-2.5 px-3 font-mono font-bold tabular-nums">`);
            push_element($$renderer3, "td", 221, 16);
            $$renderer3.push(`${escape_html(log.phyStock)}</td>`);
            pop_element();
            $$renderer3.push(`<td${attr_class(`py-2.5 px-3 font-mono font-bold tabular-nums ${log.diff.startsWith("-") ? "text-brand-red" : "text-brand-green"}`)}>`);
            push_element($$renderer3, "td", 222, 16);
            $$renderer3.push(`${escape_html(log.diff)}</td>`);
            pop_element();
            $$renderer3.push(`<td class="py-2.5 px-3 text-slate-500">`);
            push_element($$renderer3, "td", 225, 16);
            $$renderer3.push(`${escape_html(log.reason)}</td>`);
            pop_element();
            $$renderer3.push(`</tr>`);
            pop_element();
          }
          $$renderer3.push(`<!--]-->`);
        }
        $$renderer3.push(`<!--]--></tbody>`);
        pop_element();
        $$renderer3.push(`</table>`);
        pop_element();
        $$renderer3.push(`</div>`);
        pop_element();
        $$renderer3.push(`</div>`);
        pop_element();
        $$renderer3.push(`</div>`);
        pop_element();
        $$renderer3.push(` `);
        Opname_modal($$renderer3, {
          selectedItemId,
          onclose: () => opnameModalOpen = false,
          get open() {
            return opnameModalOpen;
          },
          set open($$value) {
            opnameModalOpen = $$value;
            $$settled = false;
          }
        });
        $$renderer3.push(`<!----> `);
        Inventory_item_modal($$renderer3, {
          editingItem,
          onclose: () => itemModalOpen = false,
          get open() {
            return itemModalOpen;
          },
          set open($$value) {
            itemModalOpen = $$value;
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
    Inventory_view
  );
}
Inventory_view.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};

export { Inventory_view as I };
//# sourceMappingURL=inventory-view-ClyUuYZb.js.map
