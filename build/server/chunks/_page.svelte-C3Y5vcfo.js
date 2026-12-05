import { p as prevent_snippet_stringification, e as escape_html, d as derived, k as ensure_array_like, b as attr_class, m as bind_props, l as attr, F as FILENAME } from './index.js-CqOAbHPq.js';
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
import 'uuidv7';
import './ingredient.domain-BqtC3Vp8.js';
import './client-Bdncrg2f.js';

Menu_modal[FILENAME] = "src/lib/features/menu-management/components/menu-modal.svelte";
function Menu_modal($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let { open = false, editingMenu = null, onclose } = $$props;
      let name = "";
      let icon = "ramen_dining";
      let category = "mie";
      let price = 12e3;
      let desc = "";
      let status = "available";
      let recipeRows = [];
      const inventory = derived(() => posDb.inventory);
      const iconOptions = [
        {
          value: "ramen_dining",
          label: "Mie / Kuah",
          icon: "ramen_dining"
        },
        {
          value: "lunch_dining",
          label: "Nasi & Lauk",
          icon: "lunch_dining"
        },
        {
          value: "local_cafe",
          label: "Minuman Hangat",
          icon: "local_cafe"
        },
        {
          value: "local_bar",
          label: "Minuman Dingin",
          icon: "local_bar"
        },
        { value: "skillet", label: "Wajan / Nyemek", icon: "skillet" }
      ];
      const categoryOptions = [
        { value: "mie", label: "Indomie", icon: "ramen_dining" },
        { value: "nasi", label: "Nasi & Lauk", icon: "lunch_dining" },
        { value: "minuman", label: "Minuman", icon: "local_cafe" }
      ];
      const statusOptions = [
        {
          value: "available",
          label: "Tersedia (Bisa Dipesan)",
          icon: "check_circle",
          badge: "Aktif"
        },
        {
          value: "sold_out",
          label: "Habis (Nonaktif di Kasir)",
          icon: "cancel",
          badge: "Habis"
        }
      ];
      const inventoryOptions = derived(() => inventory().map((item) => ({
        value: item.id,
        label: item.name,
        badge: item.unit,
        subtitle: `Sisa: ${item.stock} ${item.unit}`
      })));
      let $$settled = true;
      let $$inner_renderer;
      function $$render_inner($$renderer3) {
        Modal($$renderer3, {
          open,
          title: editingMenu ? "Edit Data Menu" : "Tambah Menu Baru",
          onclose,
          maxWidth: "max-w-md",
          children: prevent_snippet_stringification(($$renderer4) => {
            $$renderer4.push(`<form class="space-y-3">`);
            push_element($$renderer4, "form", 127, 2);
            $$renderer4.push(`<div class="grid grid-cols-3 gap-2.5">`);
            push_element($$renderer4, "div", 128, 4);
            $$renderer4.push(`<div class="col-span-2">`);
            push_element($$renderer4, "div", 129, 6);
            Form_field($$renderer4, {
              label: "Nama Menu:",
              children: prevent_snippet_stringification(($$renderer5) => {
                Input($$renderer5, {
                  type: "text",
                  required: true,
                  placeholder: "Cth: Indomie Soto Banjar",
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
            push_element($$renderer4, "div", 139, 6);
            Form_field($$renderer4, {
              label: "Ikon Vektor:",
              children: prevent_snippet_stringification(($$renderer5) => {
                Dropdown_select($$renderer5, {
                  id: "menu-icon-select",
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
            push_element($$renderer4, "div", 151, 4);
            Form_field($$renderer4, {
              label: "Kategori:",
              children: prevent_snippet_stringification(($$renderer5) => {
                Dropdown_select($$renderer5, {
                  id: "menu-category-select",
                  options: categoryOptions,
                  placeholder: "Pilih kategori...",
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
              label: "Harga Jual (Rp):",
              children: prevent_snippet_stringification(($$renderer5) => {
                Input($$renderer5, {
                  type: "number",
                  required: true,
                  placeholder: "12000",
                  class: "font-mono font-bold",
                  get value() {
                    return price;
                  },
                  set value($$value) {
                    price = $$value;
                    $$settled = false;
                  }
                });
              })
            });
            $$renderer4.push(`<!----></div>`);
            pop_element();
            $$renderer4.push(` `);
            Form_field($$renderer4, {
              label: "Deskripsi Singkat:",
              children: prevent_snippet_stringification(($$renderer5) => {
                Input($$renderer5, {
                  type: "text",
                  placeholder: "Cth: Kuah khas rempah Kalimantan segar",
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
            $$renderer4.push(`<!----> <div class="bg-slate-50 p-3 rounded-xl border border-slate-200 space-y-2">`);
            push_element($$renderer4, "div", 181, 4);
            $$renderer4.push(`<div class="flex items-center justify-between">`);
            push_element($$renderer4, "div", 182, 6);
            $$renderer4.push(`<span class="block text-[11px] font-bold text-slate-800">`);
            push_element($$renderer4, "span", 183, 8);
            $$renderer4.push(`Resep Multi-Bahan Baku Terpotong:</span>`);
            pop_element();
            $$renderer4.push(` <button type="button" class="px-2 py-0.5 rounded bg-brand-red text-white text-[10px] font-bold flex items-center gap-0.5 cursor-pointer shadow-subtle">`);
            push_element($$renderer4, "button", 186, 8);
            Icon($$renderer4, { name: "add", class: "text-[12px]" });
            $$renderer4.push(`<!----> Tambah Bahan</button>`);
            pop_element();
            $$renderer4.push(`</div>`);
            pop_element();
            $$renderer4.push(` <div class="space-y-1.5">`);
            push_element($$renderer4, "div", 195, 6);
            if (recipeRows.length === 0) {
              $$renderer4.push(`<!--[0--><p class="text-[10px] text-slate-400 italic">`);
              push_element($$renderer4, "p", 197, 10);
              $$renderer4.push(`Belum ada bahan baku terhubung.</p>`);
              pop_element();
            } else {
              $$renderer4.push(`<!--[-1--><!--[-->`);
              const each_array = ensure_array_like(recipeRows);
              for (let index = 0, $$length = each_array.length; index < $$length; index++) {
                let row = each_array[index];
                $$renderer4.push(`<div class="flex items-center gap-2 bg-white p-1.5 rounded-lg border border-slate-200">`);
                push_element($$renderer4, "div", 200, 12);
                $$renderer4.push(`<div class="flex-1">`);
                push_element($$renderer4, "div", 201, 14);
                Dropdown_select($$renderer4, {
                  options: inventoryOptions(),
                  placeholder: "Pilih bahan...",
                  searchPlaceholder: "Cari bahan baku...",
                  get value() {
                    return row.id;
                  },
                  set value($$value) {
                    row.id = $$value;
                    $$settled = false;
                  }
                });
                $$renderer4.push(`<!----></div>`);
                pop_element();
                $$renderer4.push(` <div class="flex items-center gap-1 shrink-0">`);
                push_element($$renderer4, "div", 209, 14);
                $$renderer4.push(`<input type="number"${attr("min", 1)}${attr("value", row.qty)} class="w-14 px-1.5 py-1 bg-slate-50 border border-slate-200 rounded-lg text-xs text-center font-bold font-mono"/>`);
                push_element($$renderer4, "input", 210, 16);
                pop_element();
                $$renderer4.push(` <span class="text-[10px] text-slate-400 font-medium">`);
                push_element($$renderer4, "span", 216, 16);
                $$renderer4.push(`qty</span>`);
                pop_element();
                $$renderer4.push(`</div>`);
                pop_element();
                $$renderer4.push(` <button type="button" aria-label="Hapus Baris Bahan" class="p-1 text-slate-400 hover:text-brand-red cursor-pointer shrink-0">`);
                push_element($$renderer4, "button", 218, 14);
                Icon($$renderer4, { name: "delete", class: "text-[14px]" });
                $$renderer4.push(`<!----></button>`);
                pop_element();
                $$renderer4.push(`</div>`);
                pop_element();
              }
              $$renderer4.push(`<!--]-->`);
            }
            $$renderer4.push(`<!--]--></div>`);
            pop_element();
            $$renderer4.push(`</div>`);
            pop_element();
            $$renderer4.push(` `);
            Form_field($$renderer4, {
              label: "Status Ketersediaan:",
              children: prevent_snippet_stringification(($$renderer5) => {
                Dropdown_select($$renderer5, {
                  id: "menu-status-select",
                  options: statusOptions,
                  placeholder: "Pilih status...",
                  get value() {
                    return status;
                  },
                  set value($$value) {
                    status = $$value;
                    $$settled = false;
                  }
                });
              })
            });
            $$renderer4.push(`<!----> <div class="border-t border-slate-100 pt-3 flex items-center gap-2">`);
            push_element($$renderer4, "div", 241, 4);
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
                $$renderer5.push(`<!---->Simpan Menu`);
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
    Menu_modal
  );
}
Menu_modal.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};
Menu_management_view[FILENAME] = "src/lib/features/menu-management/components/menu-management-view.svelte";
function Menu_management_view($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let searchQuery = "";
      let modalOpen = false;
      let editingMenu = null;
      const menus = derived(() => posDb.menus);
      const inventory = derived(() => posDb.inventory);
      const filteredMenus = derived(() => menus().filter((m) => {
        const q = searchQuery.toLowerCase().trim();
        return m.name.toLowerCase().includes(q) || m.category.toLowerCase().includes(q);
      }));
      function openAddMenu() {
        editingMenu = null;
        modalOpen = true;
      }
      function getIngredientName(id) {
        const ing = inventory().find((i) => i.id === id);
        return ing ? ing.name : id;
      }
      let $$settled = true;
      let $$inner_renderer;
      function $$render_inner($$renderer3) {
        $$renderer3.push(`<div class="w-full">`);
        push_element($$renderer3, "div", 58, 0);
        $$renderer3.push(`<div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-5">`);
        push_element($$renderer3, "div", 60, 2);
        $$renderer3.push(`<div>`);
        push_element($$renderer3, "div", 61, 4);
        $$renderer3.push(`<h2 class="text-lg font-extrabold text-slate-900">`);
        push_element($$renderer3, "h2", 62, 6);
        $$renderer3.push(`Katalog Menu &amp; Resep Multi-Bahan</h2>`);
        pop_element();
        $$renderer3.push(` <p class="text-xs text-slate-500">`);
        push_element($$renderer3, "p", 63, 6);
        $$renderer3.push(`Atur harga jual, takaran pengurangan bahan baku gramasi, dan ketersediaan.</p>`);
        pop_element();
        $$renderer3.push(`</div>`);
        pop_element();
        $$renderer3.push(` `);
        Button($$renderer3, {
          variant: "red",
          size: "sm",
          icon: "add_circle",
          class: "shadow-card font-bold",
          onclick: openAddMenu,
          children: prevent_snippet_stringification(($$renderer4) => {
            $$renderer4.push(`<!---->Tambah Menu Baru`);
          })
        });
        $$renderer3.push(`<!----></div>`);
        pop_element();
        $$renderer3.push(` <div class="bg-white rounded-xl border border-slate-200 shadow-card overflow-hidden w-full">`);
        push_element($$renderer3, "div", 79, 2);
        $$renderer3.push(`<div class="p-3.5 border-b border-slate-100 flex flex-col sm:flex-row gap-2.5 items-center justify-between bg-slate-50/50">`);
        push_element($$renderer3, "div", 80, 4);
        $$renderer3.push(`<div class="w-full sm:w-72">`);
        push_element($$renderer3, "div", 81, 6);
        Search_bar($$renderer3, {
          id: "crud-menu-search",
          placeholder: "Cari nama menu...",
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
        $$renderer3.push(` <span class="font-bold text-slate-700 text-xs">`);
        push_element($$renderer3, "span", 88, 6);
        $$renderer3.push(`Total: ${escape_html(filteredMenus().length)} Menu</span>`);
        pop_element();
        $$renderer3.push(`</div>`);
        pop_element();
        $$renderer3.push(` `);
        {
          let header = function($$renderer4) {
            validate_snippet_args($$renderer4);
            $$renderer4.push(`<tr class="border-b border-slate-200 bg-slate-50 text-slate-600 font-bold uppercase text-[10px]">`);
            push_element($$renderer4, "tr", 102, 8);
            $$renderer4.push(`<th class="py-3 px-4">`);
            push_element($$renderer4, "th", 103, 10);
            $$renderer4.push(`Menu</th>`);
            pop_element();
            $$renderer4.push(`<th class="py-3 px-4">`);
            push_element($$renderer4, "th", 104, 10);
            $$renderer4.push(`Kategori</th>`);
            pop_element();
            $$renderer4.push(`<th class="py-3 px-4">`);
            push_element($$renderer4, "th", 105, 10);
            $$renderer4.push(`Harga Jual</th>`);
            pop_element();
            $$renderer4.push(`<th class="py-3 px-4">`);
            push_element($$renderer4, "th", 106, 10);
            $$renderer4.push(`Resep Multi-Bahan Terpotong</th>`);
            pop_element();
            $$renderer4.push(`<th class="py-3 px-4">`);
            push_element($$renderer4, "th", 107, 10);
            $$renderer4.push(`Status</th>`);
            pop_element();
            $$renderer4.push(`<th class="py-3 px-4 text-right">`);
            push_element($$renderer4, "th", 108, 10);
            $$renderer4.push(`Aksi</th>`);
            pop_element();
            $$renderer4.push(`</tr>`);
            pop_element();
          }, body = function($$renderer4) {
            validate_snippet_args($$renderer4);
            $$renderer4.push(`<!--[-->`);
            const each_array = ensure_array_like(filteredMenus());
            for (let $$index_1 = 0, $$length = each_array.length; $$index_1 < $$length; $$index_1++) {
              let item = each_array[$$index_1];
              $$renderer4.push(`<tr class="hover:bg-slate-50 transition-colors">`);
              push_element($$renderer4, "tr", 114, 10);
              $$renderer4.push(`<td class="py-3 px-4">`);
              push_element($$renderer4, "td", 115, 12);
              $$renderer4.push(`<div class="flex items-center gap-2.5">`);
              push_element($$renderer4, "div", 116, 14);
              $$renderer4.push(`<div class="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-700 shrink-0">`);
              push_element($$renderer4, "div", 117, 16);
              Icon($$renderer4, { name: item.icon || "ramen_dining", class: "text-[18px]" });
              $$renderer4.push(`<!----></div>`);
              pop_element();
              $$renderer4.push(` <div>`);
              push_element($$renderer4, "div", 120, 16);
              $$renderer4.push(`<span class="font-bold text-slate-900">`);
              push_element($$renderer4, "span", 121, 18);
              $$renderer4.push(`${escape_html(item.name)}</span>`);
              pop_element();
              $$renderer4.push(` <p class="text-[10px] text-slate-400 line-clamp-1">`);
              push_element($$renderer4, "p", 122, 18);
              $$renderer4.push(`${escape_html(item.desc)}</p>`);
              pop_element();
              $$renderer4.push(`</div>`);
              pop_element();
              $$renderer4.push(`</div>`);
              pop_element();
              $$renderer4.push(`</td>`);
              pop_element();
              $$renderer4.push(`<td class="py-3 px-4 uppercase font-bold text-[10px] text-slate-500">`);
              push_element($$renderer4, "td", 126, 12);
              $$renderer4.push(`${escape_html(item.category)}</td>`);
              pop_element();
              $$renderer4.push(`<td class="py-3 px-4 font-mono font-extrabold text-slate-900 tabular-nums">`);
              push_element($$renderer4, "td", 127, 12);
              $$renderer4.push(`${escape_html(formatRupiah(item.price))}</td>`);
              pop_element();
              $$renderer4.push(`<td class="py-3 px-4">`);
              push_element($$renderer4, "td", 130, 12);
              if (item.stockBahan && item.stockBahan.length > 0) {
                $$renderer4.push(`<!--[0--><!--[-->`);
                const each_array_1 = ensure_array_like(item.stockBahan);
                for (let $$index = 0, $$length2 = each_array_1.length; $$index < $$length2; $$index++) {
                  let b = each_array_1[$$index];
                  $$renderer4.push(`<span class="inline-block px-1.5 py-0.5 rounded bg-slate-100 border border-slate-200 text-slate-700 text-[10px] font-semibold mr-1 mb-0.5">`);
                  push_element($$renderer4, "span", 133, 18);
                  $$renderer4.push(`${escape_html(b.qty)}x ${escape_html(getIngredientName(b.id))}</span>`);
                  pop_element();
                }
                $$renderer4.push(`<!--]-->`);
              } else {
                $$renderer4.push(`<!--[-1--><span class="text-slate-400 italic text-[10px]">`);
                push_element($$renderer4, "span", 138, 16);
                $$renderer4.push(`Tanpa takaran</span>`);
                pop_element();
              }
              $$renderer4.push(`<!--]--></td>`);
              pop_element();
              $$renderer4.push(`<td class="py-3 px-4">`);
              push_element($$renderer4, "td", 141, 12);
              $$renderer4.push(`<button type="button"${attr_class(`px-2 py-0.5 rounded text-[10px] font-bold cursor-pointer transition-colors ${item.status === "available" ? "bg-emerald-100 text-emerald-800 hover:bg-emerald-200" : "bg-red-100 text-brand-red hover:bg-red-200"}`)}>`);
              push_element($$renderer4, "button", 142, 14);
              $$renderer4.push(`${escape_html(item.status === "available" ? "Tersedia" : "Habis")}</button>`);
              pop_element();
              $$renderer4.push(`</td>`);
              pop_element();
              $$renderer4.push(`<td class="py-3 px-4 text-right">`);
              push_element($$renderer4, "td", 150, 12);
              $$renderer4.push(`<div class="flex items-center justify-end gap-1">`);
              push_element($$renderer4, "div", 151, 14);
              $$renderer4.push(`<button type="button" aria-label="Edit Menu" class="p-1 rounded-lg hover:bg-slate-100 text-slate-600 hover:text-brand-blue transition-colors cursor-pointer">`);
              push_element($$renderer4, "button", 152, 16);
              Icon($$renderer4, { name: "edit", class: "text-[16px]" });
              $$renderer4.push(`<!----></button>`);
              pop_element();
              $$renderer4.push(` <button type="button" aria-label="Hapus Menu" class="p-1 rounded-lg hover:bg-red-50 text-slate-400 hover:text-brand-red transition-colors cursor-pointer">`);
              push_element($$renderer4, "button", 160, 16);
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
            isEmpty: filteredMenus().length === 0,
            emptyIcon: "restaurant_menu",
            emptyTitle: "Menu Tidak Ditemukan",
            emptySubtitle: "Belum ada menu yang terdaftar atau sesuai kata kunci pencarian.",
            emptyActionText: "Tambah Menu Baru",
            onEmptyAction: openAddMenu,
            header,
            body
          });
        }
        $$renderer3.push(`<!----></div>`);
        pop_element();
        $$renderer3.push(`</div>`);
        pop_element();
        $$renderer3.push(` `);
        Menu_modal($$renderer3, {
          editingMenu,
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
    Menu_management_view
  );
}
Menu_management_view.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};
_page[FILENAME] = "src/routes/owner/menu-management/+page.svelte";
function _page($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      Menu_management_view($$renderer2);
    },
    _page
  );
}
_page.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};

export { _page as default };
//# sourceMappingURL=_page.svelte-C3Y5vcfo.js.map
