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
import 'uuidv7';
import './ingredient.domain-BqtC3Vp8.js';
import './client-Bdncrg2f.js';

User_modal[FILENAME] = "src/lib/features/cashier-management/components/user-modal.svelte";
function User_modal($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let { open = false, editingUser = null, onclose } = $$props;
      let selectedRoles = ["cashier"];
      let name = "";
      let username = "";
      let pin = "";
      let shift = "Shift 1 (Pagi 08:00 - 16:00)";
      let status = "Aktif";
      const roleDropdownOptions = [
        {
          value: "owner",
          label: "👑 Owner (Pemilik & Manajer)",
          icon: "admin_panel_settings",
          badge: "Full Access"
        },
        {
          value: "cashier",
          label: "👨‍💼 Kasir (Point of Sale)",
          icon: "point_of_sale",
          badge: "Front"
        },
        {
          value: "cooker",
          label: "🍳 Cooker (Dapur & KDS)",
          icon: "skillet",
          badge: "Kitchen"
        }
      ];
      const shiftOptions = [
        {
          value: "Semua Shift",
          label: "Semua Shift (Owner / Fleksibel)",
          icon: "schedule"
        },
        {
          value: "Shift 1 (Pagi 08:00 - 16:00)",
          label: "Shift 1 (Pagi 08:00 - 16:00)",
          icon: "wb_sunny"
        },
        {
          value: "Shift 2 (Malam 16:00 - 24:00)",
          label: "Shift 2 (Malam 16:00 - 24:00)",
          icon: "bedtime"
        }
      ];
      const statusOptions = [
        {
          value: "Aktif",
          label: "Aktif (Bisa Login)",
          icon: "check_circle"
        },
        {
          value: "Nonaktif",
          label: "Nonaktif (Dibekukan)",
          icon: "block"
        }
      ];
      let $$settled = true;
      let $$inner_renderer;
      function $$render_inner($$renderer3) {
        Modal($$renderer3, {
          open,
          title: editingUser ? "Edit Data Akun Pengguna" : "Tambah Akun Pengguna Baru",
          onclose,
          maxWidth: "max-w-md",
          children: prevent_snippet_stringification(($$renderer4) => {
            $$renderer4.push(`<form class="space-y-3">`);
            push_element($$renderer4, "form", 127, 2);
            $$renderer4.push(`<div>`);
            push_element($$renderer4, "div", 129, 4);
            $$renderer4.push(`<label for="user-roles-select" class="block text-[11px] font-bold text-slate-700 mb-1">`);
            push_element($$renderer4, "label", 130, 6);
            $$renderer4.push(`Pilih Hak Akses Peran (Multi-Role):</label>`);
            pop_element();
            $$renderer4.push(` `);
            Dropdown_select($$renderer4, {
              id: "user-roles-select",
              options: roleDropdownOptions,
              multiple: true,
              placeholder: "Pilih satu atau beberapa role...",
              get value() {
                return selectedRoles;
              },
              set value($$value) {
                selectedRoles = $$value;
                $$settled = false;
              }
            });
            $$renderer4.push(`<!----></div>`);
            pop_element();
            $$renderer4.push(` `);
            Form_field($$renderer4, {
              label: "Nama Lengkap:",
              children: prevent_snippet_stringification(($$renderer5) => {
                Input($$renderer5, {
                  type: "text",
                  required: true,
                  placeholder: "Cth: Budi Santoso",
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
            push_element($$renderer4, "div", 151, 4);
            Form_field($$renderer4, {
              label: "Username Login:",
              children: prevent_snippet_stringification(($$renderer5) => {
                Input($$renderer5, {
                  type: "text",
                  required: true,
                  placeholder: "budi1",
                  class: "font-mono",
                  get value() {
                    return username;
                  },
                  set value($$value) {
                    username = $$value;
                    $$settled = false;
                  }
                });
              })
            });
            $$renderer4.push(`<!----> `);
            Form_field($$renderer4, {
              label: "PIN Akses (4-8 Angka):",
              children: prevent_snippet_stringification(($$renderer5) => {
                Input($$renderer5, {
                  type: "password",
                  required: !editingUser,
                  placeholder: editingUser ? "Biarkan jika tidak diubah" : "1234",
                  class: "font-mono",
                  get value() {
                    return pin;
                  },
                  set value($$value) {
                    pin = $$value;
                    $$settled = false;
                  }
                });
              })
            });
            $$renderer4.push(`<!----></div>`);
            pop_element();
            $$renderer4.push(` <div class="grid grid-cols-2 gap-2.5">`);
            push_element($$renderer4, "div", 172, 4);
            Form_field($$renderer4, {
              label: "Shift Pokok:",
              children: prevent_snippet_stringification(($$renderer5) => {
                Dropdown_select($$renderer5, {
                  id: "user-shift-select",
                  options: shiftOptions,
                  placeholder: "Pilih Shift Pokok...",
                  get value() {
                    return shift;
                  },
                  set value($$value) {
                    shift = $$value;
                    $$settled = false;
                  }
                });
              })
            });
            $$renderer4.push(`<!----> `);
            Form_field($$renderer4, {
              label: "Status Akun:",
              children: prevent_snippet_stringification(($$renderer5) => {
                Dropdown_select($$renderer5, {
                  id: "user-status-select",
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
            $$renderer4.push(`<!----></div>`);
            pop_element();
            $$renderer4.push(` <div class="border-t border-slate-100 pt-3 flex items-center gap-2">`);
            push_element($$renderer4, "div", 192, 4);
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
              icon: "save",
              class: "w-2/3 shadow-card font-bold",
              children: prevent_snippet_stringification(($$renderer5) => {
                $$renderer5.push(`<!---->${escape_html(editingUser ? "Simpan Perubahan" : "Simpan Akun Baru")}`);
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
    User_modal
  );
}
User_modal.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};
Cashier_management_view[FILENAME] = "src/lib/features/cashier-management/components/cashier-management-view.svelte";
function Cashier_management_view($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let modalOpen = false;
      let editingUser = null;
      const users = derived(() => posDb.users);
      function openAddUser() {
        editingUser = null;
        modalOpen = true;
      }
      let $$settled = true;
      let $$inner_renderer;
      function $$render_inner($$renderer3) {
        $$renderer3.push(`<div class="w-full">`);
        push_element($$renderer3, "div", 37, 0);
        $$renderer3.push(`<div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-5">`);
        push_element($$renderer3, "div", 39, 2);
        $$renderer3.push(`<div>`);
        push_element($$renderer3, "div", 40, 4);
        $$renderer3.push(`<h2 class="text-lg font-extrabold text-slate-900">`);
        push_element($$renderer3, "h2", 41, 6);
        $$renderer3.push(`Manajemen Akun Pengguna &amp; Multi-Role</h2>`);
        pop_element();
        $$renderer3.push(` <p class="text-xs text-slate-500">`);
        push_element($$renderer3, "p", 42, 6);
        $$renderer3.push(`Daftarkan dan edit akun staf dengan multi-role (Kasir, Cooker Dapur, maupun Owner) serta PIN akses.</p>`);
        pop_element();
        $$renderer3.push(`</div>`);
        pop_element();
        $$renderer3.push(` `);
        Button($$renderer3, {
          variant: "green",
          size: "sm",
          icon: "person_add",
          class: "shadow-card font-bold",
          onclick: openAddUser,
          children: prevent_snippet_stringification(($$renderer4) => {
            $$renderer4.push(`<!---->Tambah Akun Baru`);
          })
        });
        $$renderer3.push(`<!----></div>`);
        pop_element();
        $$renderer3.push(` <div class="bg-white rounded-xl border border-slate-200 shadow-card overflow-hidden w-full">`);
        push_element($$renderer3, "div", 58, 2);
        {
          let header = function($$renderer4) {
            validate_snippet_args($$renderer4);
            $$renderer4.push(`<tr class="border-b border-slate-200 bg-slate-50 text-slate-600 font-bold uppercase text-[10px]">`);
            push_element($$renderer4, "tr", 61, 8);
            $$renderer4.push(`<th class="py-3 px-4">`);
            push_element($$renderer4, "th", 62, 10);
            $$renderer4.push(`Nama Pengguna</th>`);
            pop_element();
            $$renderer4.push(`<th class="py-3 px-4">`);
            push_element($$renderer4, "th", 63, 10);
            $$renderer4.push(`Role Ditugaskan</th>`);
            pop_element();
            $$renderer4.push(`<th class="py-3 px-4">`);
            push_element($$renderer4, "th", 64, 10);
            $$renderer4.push(`Username Login</th>`);
            pop_element();
            $$renderer4.push(`<th class="py-3 px-4">`);
            push_element($$renderer4, "th", 65, 10);
            $$renderer4.push(`Penugasan Shift</th>`);
            pop_element();
            $$renderer4.push(`<th class="py-3 px-4">`);
            push_element($$renderer4, "th", 66, 10);
            $$renderer4.push(`PIN Akses</th>`);
            pop_element();
            $$renderer4.push(`<th class="py-3 px-4">`);
            push_element($$renderer4, "th", 67, 10);
            $$renderer4.push(`Status</th>`);
            pop_element();
            $$renderer4.push(`<th class="py-3 px-4 text-right">`);
            push_element($$renderer4, "th", 68, 10);
            $$renderer4.push(`Aksi</th>`);
            pop_element();
            $$renderer4.push(`</tr>`);
            pop_element();
          }, body = function($$renderer4) {
            validate_snippet_args($$renderer4);
            $$renderer4.push(`<!--[-->`);
            const each_array = ensure_array_like(users());
            for (let $$index_1 = 0, $$length = each_array.length; $$index_1 < $$length; $$index_1++) {
              let u = each_array[$$index_1];
              $$renderer4.push(`<tr class="hover:bg-slate-50 transition-colors">`);
              push_element($$renderer4, "tr", 74, 10);
              $$renderer4.push(`<td class="py-3 px-4">`);
              push_element($$renderer4, "td", 75, 12);
              $$renderer4.push(`<div class="font-bold text-slate-900">`);
              push_element($$renderer4, "div", 76, 14);
              $$renderer4.push(`${escape_html(u.name)}</div>`);
              pop_element();
              $$renderer4.push(` <div class="text-[10px] text-slate-400 font-mono">`);
              push_element($$renderer4, "div", 77, 14);
              $$renderer4.push(`ID: ${escape_html(u.id)}</div>`);
              pop_element();
              $$renderer4.push(`</td>`);
              pop_element();
              $$renderer4.push(`<td class="py-3 px-4 space-x-1">`);
              push_element($$renderer4, "td", 79, 12);
              $$renderer4.push(`<!--[-->`);
              const each_array_1 = ensure_array_like(u.roles);
              for (let $$index = 0, $$length2 = each_array_1.length; $$index < $$length2; $$index++) {
                let r = each_array_1[$$index];
                if (r === "owner") {
                  $$renderer4.push(`<!--[0--><span class="inline-flex items-center gap-0.5 px-2 py-0.5 rounded text-[9px] font-bold bg-red-100 text-brand-red border border-red-200">`);
                  push_element($$renderer4, "span", 82, 18);
                  $$renderer4.push(`Owner</span>`);
                  pop_element();
                } else if (r === "cashier") {
                  $$renderer4.push(`<!--[1--><span class="inline-flex items-center gap-0.5 px-2 py-0.5 rounded text-[9px] font-bold bg-emerald-100 text-emerald-800">`);
                  push_element($$renderer4, "span", 86, 18);
                  $$renderer4.push(`Kasir</span>`);
                  pop_element();
                } else {
                  $$renderer4.push(`<!--[-1--><span class="inline-flex items-center gap-0.5 px-2 py-0.5 rounded text-[9px] font-bold bg-amber-100 text-amber-800">`);
                  push_element($$renderer4, "span", 90, 18);
                  $$renderer4.push(`Cooker</span>`);
                  pop_element();
                }
                $$renderer4.push(`<!--]-->`);
              }
              $$renderer4.push(`<!--]--></td>`);
              pop_element();
              $$renderer4.push(`<td class="py-3 px-4 font-mono font-bold text-brand-red">`);
              push_element($$renderer4, "td", 96, 12);
              $$renderer4.push(`${escape_html(u.username)}</td>`);
              pop_element();
              $$renderer4.push(`<td class="py-3 px-4 font-medium text-slate-600">`);
              push_element($$renderer4, "td", 97, 12);
              $$renderer4.push(`${escape_html(u.shift)}</td>`);
              pop_element();
              $$renderer4.push(`<td class="py-3 px-4 font-mono text-slate-400">`);
              push_element($$renderer4, "td", 98, 12);
              $$renderer4.push(`••••</td>`);
              pop_element();
              $$renderer4.push(`<td class="py-3 px-4">`);
              push_element($$renderer4, "td", 99, 12);
              $$renderer4.push(`<span${attr_class(`px-2 py-0.5 rounded text-[10px] font-bold ${u.status === "Aktif" ? "bg-emerald-100 text-emerald-800" : "bg-slate-200 text-slate-600"}`)}>`);
              push_element($$renderer4, "span", 100, 14);
              $$renderer4.push(`${escape_html(u.status)}</span>`);
              pop_element();
              $$renderer4.push(`</td>`);
              pop_element();
              $$renderer4.push(`<td class="py-3 px-4 text-right">`);
              push_element($$renderer4, "td", 104, 12);
              $$renderer4.push(`<div class="flex items-center justify-end gap-1">`);
              push_element($$renderer4, "div", 105, 14);
              $$renderer4.push(`<button type="button" aria-label="Edit Akun" class="p-1 rounded text-slate-400 hover:text-brand-blue hover:bg-blue-50 cursor-pointer" title="Edit Data Akun">`);
              push_element($$renderer4, "button", 106, 16);
              Icon($$renderer4, { name: "edit", class: "text-[16px]" });
              $$renderer4.push(`<!----></button>`);
              pop_element();
              $$renderer4.push(` `);
              if (u.id !== "U01") {
                $$renderer4.push(`<!--[0--><button type="button" aria-label="Hapus Akun" class="p-1 rounded text-slate-400 hover:text-brand-red hover:bg-red-50 cursor-pointer" title="Hapus Akun">`);
                push_element($$renderer4, "button", 116, 18);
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
            isEmpty: users().length === 0,
            emptyTitle: "Belum Ada Pengguna",
            header,
            body
          });
        }
        $$renderer3.push(`<!----></div>`);
        pop_element();
        $$renderer3.push(`</div>`);
        pop_element();
        $$renderer3.push(` `);
        User_modal($$renderer3, {
          editingUser,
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
    Cashier_management_view
  );
}
Cashier_management_view.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};
_page[FILENAME] = "src/routes/owner/cashier-management/+page.svelte";
function _page($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      Cashier_management_view($$renderer2);
    },
    _page
  );
}
_page.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};

export { _page as default };
//# sourceMappingURL=_page.svelte-qihW339f.js.map
