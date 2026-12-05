import { p as prevent_snippet_stringification, k as ensure_array_like, e as escape_html, d as derived, m as bind_props, l as attr, g as stringify, F as FILENAME } from './index.js-CqOAbHPq.js';
import { I as Icon } from './icon-BayBWF83.js';
import { B as Button } from './button-DpViPgLF.js';
import { M as Modal } from './modal-C3C2HU5l.js';
import { D as Dropdown_select } from './dropdown-select-CRd_cyMn.js';
import { p as posDb } from './pos-db.svelte-Bd6WnviW.js';
import { t as toastStore } from './toast.store.svelte-BMol59kN.js';
import './auth.store.svelte-BrWShx9m.js';
import { p as push_element, a as pop_element, v as validate_snippet_args } from './dev-JjV5T70m.js';
import { F as Form_field, I as Input } from './input-ICgykIYl.js';
import 'uuidv7';
import './ingredient.domain-BqtC3Vp8.js';
import './client-Bdncrg2f.js';

Assign_shift_modal[FILENAME] = "src/lib/features/shift-schedule/components/assign-shift-modal.svelte";
function Assign_shift_modal($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let { open = false, shiftId, day, onclose } = $$props;
      let crewRows = [];
      const currentShift = derived(() => posDb.shifts.find((shiftItem) => shiftItem.id === shiftId));
      const allUsers = derived(() => posDb.users);
      const userDropdownOptions = derived(() => allUsers().map((user) => ({
        value: user.id,
        label: user.name,
        icon: user.roles.includes("cashier") ? "point_of_sale" : user.roles.includes("cooker") ? "skillet" : "admin_panel_settings",
        badge: user.username,
        subtitle: user.roles.map((role) => role === "owner" ? "Owner" : role === "cashier" ? "Kasir" : "Cooker").join(", ")
      })));
      const roleDutyOptions = [
        {
          value: "cashier",
          label: "👨‍💼 Kasir (Point of Sale)",
          icon: "point_of_sale",
          badge: "Front Desk"
        },
        {
          value: "cooker",
          label: "🍳 Cooker (Dapur & KDS)",
          icon: "skillet",
          badge: "Kitchen"
        },
        {
          value: "owner",
          label: "👑 Owner / Supervisor Jaga",
          icon: "admin_panel_settings",
          badge: "Leader"
        }
      ];
      async function handleSave() {
        if (!shiftId || !day) return;
        if (!posDb.weeklyRoster[shiftId]) {
          posDb.weeklyRoster[shiftId] = {};
        }
        const uniqueUserIds = Array.from(new Set(crewRows.filter((row) => row.userId).map((row) => row.userId)));
        await posDb.updateRoster(shiftId, day, uniqueUserIds);
        toastStore.success(`Penugasan ${day} diperbarui! (${uniqueUserIds.length} kru bertugas)`);
        onclose();
      }
      let $$settled = true;
      let $$inner_renderer;
      function $$render_inner($$renderer3) {
        {
          let footer = function($$renderer4) {
            validate_snippet_args($$renderer4);
            $$renderer4.push(`<div class="flex items-center gap-2">`);
            push_element($$renderer4, "div", 206, 4);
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
              variant: "red",
              size: "sm",
              icon: "check",
              class: "w-2/3 shadow-card font-bold",
              onclick: handleSave,
              children: prevent_snippet_stringification(($$renderer5) => {
                $$renderer5.push(`<!---->Simpan Penugasan (${escape_html(crewRows.length)} Kru)`);
              })
            });
            $$renderer4.push(`<!----></div>`);
            pop_element();
          };
          prevent_snippet_stringification(footer);
          Modal($$renderer3, {
            open,
            title: currentShift() ? `${currentShift().name} (${currentShift().start} - ${currentShift().end})` : "Penugasan Shift",
            subtitle: `Hari ${stringify(day)} • Penugasan Kru & Peran Tugas`,
            onclose,
            maxWidth: "max-w-lg",
            footer,
            children: prevent_snippet_stringification(($$renderer4) => {
              $$renderer4.push(`<div class="py-2 space-y-3.5">`);
              push_element($$renderer4, "div", 105, 2);
              $$renderer4.push(`<div class="flex items-center justify-between">`);
              push_element($$renderer4, "div", 107, 4);
              $$renderer4.push(`<div>`);
              push_element($$renderer4, "div", 108, 6);
              $$renderer4.push(`<span class="text-xs font-bold text-slate-800">`);
              push_element($$renderer4, "span", 109, 8);
              $$renderer4.push(`Daftar Kru Bertugas (${escape_html(crewRows.length)} orang):</span>`);
              pop_element();
              $$renderer4.push(` <p class="text-[11px] text-slate-400">`);
              push_element($$renderer4, "p", 112, 8);
              $$renderer4.push(`Tentukan staf dan peran yang dijalankan pada slot shift ini.</p>`);
              pop_element();
              $$renderer4.push(`</div>`);
              pop_element();
              $$renderer4.push(` <button type="button" class="px-3 py-1.5 rounded-lg bg-brand-red text-white text-xs font-bold flex items-center gap-1 cursor-pointer shadow-subtle hover:bg-brand-redHover transition-colors shrink-0">`);
              push_element($$renderer4, "button", 116, 6);
              Icon($$renderer4, { name: "person_add", class: "text-[15px]" });
              $$renderer4.push(`<!----> + Tambah Kru</button>`);
              pop_element();
              $$renderer4.push(`</div>`);
              pop_element();
              $$renderer4.push(` <div class="space-y-3 max-h-[380px] overflow-y-auto no-scrollbar pr-0.5">`);
              push_element($$renderer4, "div", 126, 4);
              if (crewRows.length === 0) {
                $$renderer4.push(`<!--[0--><div class="bg-slate-50 border border-slate-200 rounded-xl p-6 text-center text-xs text-slate-400">`);
                push_element($$renderer4, "div", 128, 8);
                Icon($$renderer4, { name: "person_off", class: "text-2xl text-slate-300 mb-1" });
                $$renderer4.push(`<!----> <p>`);
                push_element($$renderer4, "p", 130, 10);
                $$renderer4.push(`Belum ada kru yang ditugaskan pada slot shift ini.</p>`);
                pop_element();
                $$renderer4.push(` <button type="button" class="mt-2 text-xs font-bold text-brand-red hover:underline cursor-pointer">`);
                push_element($$renderer4, "button", 131, 10);
                $$renderer4.push(`+ Tambah Kru Pertama</button>`);
                pop_element();
                $$renderer4.push(`</div>`);
                pop_element();
              } else {
                $$renderer4.push(`<!--[-1--><!--[-->`);
                const each_array = ensure_array_like(crewRows);
                for (let index = 0, $$length = each_array.length; index < $$length; index++) {
                  let row = each_array[index];
                  $$renderer4.push(`<div class="bg-slate-50/70 p-3.5 rounded-xl border border-slate-200 flex flex-col gap-3 transition-all hover:border-slate-300">`);
                  push_element($$renderer4, "div", 141, 10);
                  $$renderer4.push(`<div class="flex items-center justify-between border-b border-slate-200/70 pb-2">`);
                  push_element($$renderer4, "div", 143, 12);
                  $$renderer4.push(`<div class="flex items-center gap-2">`);
                  push_element($$renderer4, "div", 144, 14);
                  $$renderer4.push(`<div class="w-5 h-5 rounded-md bg-brand-red text-white text-[11px] font-extrabold flex items-center justify-center">`);
                  push_element($$renderer4, "div", 145, 16);
                  $$renderer4.push(`${escape_html(index + 1)}</div>`);
                  pop_element();
                  $$renderer4.push(` <span class="text-xs font-bold text-slate-800">`);
                  push_element($$renderer4, "span", 148, 16);
                  $$renderer4.push(`Petugas / Kru #${escape_html(index + 1)}</span>`);
                  pop_element();
                  $$renderer4.push(`</div>`);
                  pop_element();
                  $$renderer4.push(` `);
                  if (crewRows.length > 1) {
                    $$renderer4.push(`<!--[0--><button type="button" class="flex items-center gap-1 text-[11px] font-bold text-slate-400 hover:text-brand-red px-1.5 py-0.5 rounded hover:bg-red-50 transition-colors cursor-pointer" title="Hapus baris kru ini">`);
                    push_element($$renderer4, "button", 154, 16);
                    Icon($$renderer4, { name: "delete", class: "text-[14px]" });
                    $$renderer4.push(`<!----> Hapus</button>`);
                    pop_element();
                  } else {
                    $$renderer4.push("<!--[-1-->");
                  }
                  $$renderer4.push(`<!--]--></div>`);
                  pop_element();
                  $$renderer4.push(` <div class="flex flex-col gap-1">`);
                  push_element($$renderer4, "div", 166, 12);
                  $$renderer4.push(`<label${attr("for", `shift-crew-${stringify(index)}`)} class="text-[11px] font-bold text-slate-700">`);
                  push_element($$renderer4, "label", 167, 14);
                  $$renderer4.push(`Nama Staf / Petugas:</label>`);
                  pop_element();
                  $$renderer4.push(` `);
                  Dropdown_select($$renderer4, {
                    id: `shift-crew-${stringify(index)}`,
                    options: userDropdownOptions(),
                    placeholder: "Pilih nama staf...",
                    searchPlaceholder: "Cari nama atau username...",
                    get value() {
                      return row.userId;
                    },
                    set value($$value) {
                      row.userId = $$value;
                      $$settled = false;
                    }
                  });
                  $$renderer4.push(`<!----></div>`);
                  pop_element();
                  $$renderer4.push(` <div class="flex flex-col gap-1">`);
                  push_element($$renderer4, "div", 180, 12);
                  $$renderer4.push(`<label${attr("for", `shift-role-${stringify(index)}`)} class="text-[11px] font-bold text-slate-700">`);
                  push_element($$renderer4, "label", 181, 14);
                  $$renderer4.push(`Tugas / Peran di Shift Ini:</label>`);
                  pop_element();
                  $$renderer4.push(` `);
                  Dropdown_select($$renderer4, {
                    id: `shift-role-${stringify(index)}`,
                    options: roleDutyOptions,
                    placeholder: "Pilih peran tugas...",
                    get value() {
                      return row.role;
                    },
                    set value($$value) {
                      row.role = $$value;
                      $$settled = false;
                    }
                  });
                  $$renderer4.push(`<!----></div>`);
                  pop_element();
                  $$renderer4.push(`</div>`);
                  pop_element();
                }
                $$renderer4.push(`<!--]-->`);
              }
              $$renderer4.push(`<!--]--></div>`);
              pop_element();
              $$renderer4.push(` <div class="p-2.5 rounded-xl bg-amber-50/70 border border-amber-200 text-[11px] text-amber-900 flex items-start gap-2">`);
              push_element($$renderer4, "div", 197, 4);
              Icon($$renderer4, {
                name: "info",
                class: "text-[16px] text-brand-yellow shrink-0 mt-0.5"
              });
              $$renderer4.push(`<!----> <span>`);
              push_element($$renderer4, "span", 199, 6);
              $$renderer4.push(`Setiap kru akan dicatat secara spesifik untuk slot shift ini beserta peran tugasnya di dapur atau kasir.</span>`);
              pop_element();
              $$renderer4.push(`</div>`);
              pop_element();
              $$renderer4.push(`</div>`);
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
    Assign_shift_modal
  );
}
Assign_shift_modal.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};
Shift_master_modal[FILENAME] = "src/lib/features/shift-schedule/components/shift-master-modal.svelte";
function Shift_master_modal($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let { open = false, editingShift = null, onclose } = $$props;
      let name = "";
      let start = "08:00";
      let end = "16:00";
      let $$settled = true;
      let $$inner_renderer;
      function $$render_inner($$renderer3) {
        Modal($$renderer3, {
          open,
          title: editingShift ? "Edit Data Master Shift" : "Tambah Jam Kerja Shift",
          onclose,
          maxWidth: "max-w-xs",
          children: prevent_snippet_stringification(($$renderer4) => {
            $$renderer4.push(`<form class="space-y-3">`);
            push_element($$renderer4, "form", 63, 2);
            Form_field($$renderer4, {
              label: "Nama Shift:",
              children: prevent_snippet_stringification(($$renderer5) => {
                Input($$renderer5, {
                  type: "text",
                  required: true,
                  placeholder: "Cth: Shift 3 (Subuh)",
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
            push_element($$renderer4, "div", 73, 4);
            Form_field($$renderer4, {
              label: "Mulai:",
              children: prevent_snippet_stringification(($$renderer5) => {
                Input($$renderer5, {
                  type: "time",
                  required: true,
                  class: "font-mono font-bold text-center",
                  get value() {
                    return start;
                  },
                  set value($$value) {
                    start = $$value;
                    $$settled = false;
                  }
                });
              })
            });
            $$renderer4.push(`<!----> `);
            Form_field($$renderer4, {
              label: "Selesai:",
              children: prevent_snippet_stringification(($$renderer5) => {
                Input($$renderer5, {
                  type: "time",
                  required: true,
                  class: "font-mono font-bold text-center",
                  get value() {
                    return end;
                  },
                  set value($$value) {
                    end = $$value;
                    $$settled = false;
                  }
                });
              })
            });
            $$renderer4.push(`<!----></div>`);
            pop_element();
            $$renderer4.push(` <div class="border-t border-slate-100 pt-3 flex items-center gap-2">`);
            push_element($$renderer4, "div", 92, 4);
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
              class: "w-2/3 shadow-card font-bold",
              children: prevent_snippet_stringification(($$renderer5) => {
                $$renderer5.push(`<!---->${escape_html(editingShift ? "Simpan Perubahan" : "Simpan Shift")}`);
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
    Shift_master_modal
  );
}
Shift_master_modal.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};
Shift_schedule_view[FILENAME] = "src/lib/features/shift-schedule/components/shift-schedule-view.svelte";
function Shift_schedule_view($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      const DAYS_OF_WEEK = [
        "Senin",
        "Selasa",
        "Rabu",
        "Kamis",
        "Jumat",
        "Sabtu",
        "Minggu"
      ];
      let assignModalOpen = false;
      let activeShiftId = "";
      let activeDay = "";
      let masterModalOpen = false;
      let editingShift = null;
      const shifts = derived(() => posDb.shifts);
      const users = derived(() => posDb.users);
      const roster = derived(() => posDb.weeklyRoster);
      function openAddShift() {
        editingShift = null;
        masterModalOpen = true;
      }
      function getUserShortName(userId) {
        const user = users().find((account) => account.id === userId);
        if (!user) return { name: userId, icon: "person" };
        const icon = user.roles.includes("cashier") ? "point_of_sale" : user.roles.includes("cooker") ? "skillet" : "admin_panel_settings";
        return { name: user.name.split(" ")[0] || user.name, icon };
      }
      let $$settled = true;
      let $$inner_renderer;
      function $$render_inner($$renderer3) {
        $$renderer3.push(`<div class="w-full">`);
        push_element($$renderer3, "div", 59, 0);
        $$renderer3.push(`<div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-5">`);
        push_element($$renderer3, "div", 61, 2);
        $$renderer3.push(`<div>`);
        push_element($$renderer3, "div", 62, 4);
        $$renderer3.push(`<h2 class="text-lg font-extrabold text-slate-900">`);
        push_element($$renderer3, "h2", 63, 6);
        $$renderer3.push(`Jadwal Shift Kru Mingguan</h2>`);
        pop_element();
        $$renderer3.push(` <p class="text-xs text-slate-500">`);
        push_element($$renderer3, "p", 64, 6);
        $$renderer3.push(`Klik pada kotak hari untuk menugaskan staf dan peran (Kasir / Cooker / Owner).</p>`);
        pop_element();
        $$renderer3.push(`</div>`);
        pop_element();
        $$renderer3.push(` `);
        Button($$renderer3, {
          variant: "red",
          size: "sm",
          icon: "add_circle",
          class: "shadow-card font-bold",
          onclick: openAddShift,
          children: prevent_snippet_stringification(($$renderer4) => {
            $$renderer4.push(`<!---->Tambah Master Shift`);
          })
        });
        $$renderer3.push(`<!----></div>`);
        pop_element();
        $$renderer3.push(` <div class="bg-white rounded-xl border border-slate-200 shadow-card overflow-hidden mb-5 w-full">`);
        push_element($$renderer3, "div", 80, 2);
        $$renderer3.push(`<div class="p-3.5 border-b border-slate-100 bg-slate-50/70 flex items-center justify-between">`);
        push_element($$renderer3, "div", 81, 4);
        $$renderer3.push(`<div class="flex items-center gap-2">`);
        push_element($$renderer3, "div", 82, 6);
        Icon($$renderer3, { name: "calendar_month", class: "text-brand-red text-lg" });
        $$renderer3.push(`<!----> <h3 class="font-bold text-slate-900 text-xs sm:text-sm">`);
        push_element($$renderer3, "h3", 84, 8);
        $$renderer3.push(`Matriks Penugasan Shift (Senin - Minggu)</h3>`);
        pop_element();
        $$renderer3.push(`</div>`);
        pop_element();
        $$renderer3.push(` <span class="text-[11px] text-brand-green font-bold">`);
        push_element($$renderer3, "span", 86, 6);
        $$renderer3.push(`💡 Klik sel hari untuk ubah kru &amp; peran</span>`);
        pop_element();
        $$renderer3.push(`</div>`);
        pop_element();
        $$renderer3.push(` <div class="overflow-x-auto w-full">`);
        push_element($$renderer3, "div", 89, 4);
        $$renderer3.push(`<table class="w-full text-left text-xs border-collapse min-w-[800px]">`);
        push_element($$renderer3, "table", 90, 6);
        $$renderer3.push(`<thead>`);
        push_element($$renderer3, "thead", 91, 8);
        $$renderer3.push(`<tr class="border-b border-slate-200 bg-slate-100 text-slate-700 font-bold uppercase text-[10px]">`);
        push_element($$renderer3, "tr", 92, 10);
        $$renderer3.push(`<th class="py-3 px-3 w-36">`);
        push_element($$renderer3, "th", 93, 12);
        $$renderer3.push(`Slot Shift</th>`);
        pop_element();
        $$renderer3.push(`<th class="py-3 px-2 text-center">`);
        push_element($$renderer3, "th", 94, 12);
        $$renderer3.push(`Senin</th>`);
        pop_element();
        $$renderer3.push(`<th class="py-3 px-2 text-center">`);
        push_element($$renderer3, "th", 95, 12);
        $$renderer3.push(`Selasa</th>`);
        pop_element();
        $$renderer3.push(`<th class="py-3 px-2 text-center">`);
        push_element($$renderer3, "th", 96, 12);
        $$renderer3.push(`Rabu</th>`);
        pop_element();
        $$renderer3.push(`<th class="py-3 px-2 text-center">`);
        push_element($$renderer3, "th", 97, 12);
        $$renderer3.push(`Kamis</th>`);
        pop_element();
        $$renderer3.push(`<th class="py-3 px-2 text-center">`);
        push_element($$renderer3, "th", 98, 12);
        $$renderer3.push(`Jumat</th>`);
        pop_element();
        $$renderer3.push(`<th class="py-3 px-2 text-center bg-amber-50/70 text-amber-900">`);
        push_element($$renderer3, "th", 99, 12);
        $$renderer3.push(`Sabtu</th>`);
        pop_element();
        $$renderer3.push(`<th class="py-3 px-2 text-center bg-red-50/70 text-brand-red">`);
        push_element($$renderer3, "th", 100, 12);
        $$renderer3.push(`Minggu</th>`);
        pop_element();
        $$renderer3.push(`</tr>`);
        pop_element();
        $$renderer3.push(`</thead>`);
        pop_element();
        $$renderer3.push(`<tbody class="divide-y divide-slate-200">`);
        push_element($$renderer3, "tbody", 103, 8);
        $$renderer3.push(`<!--[-->`);
        const each_array = ensure_array_like(shifts());
        for (let $$index_2 = 0, $$length = each_array.length; $$index_2 < $$length; $$index_2++) {
          let shift = each_array[$$index_2];
          $$renderer3.push(`<tr class="hover:bg-slate-50 border-b border-slate-200 text-xs">`);
          push_element($$renderer3, "tr", 105, 12);
          $$renderer3.push(`<td class="py-2.5 px-3 font-bold text-slate-900 bg-slate-50/60 border-r border-slate-200">`);
          push_element($$renderer3, "td", 106, 14);
          $$renderer3.push(`<div class="font-extrabold text-xs">`);
          push_element($$renderer3, "div", 107, 16);
          $$renderer3.push(`${escape_html(shift.name)}</div>`);
          pop_element();
          $$renderer3.push(` <span class="text-[10px] font-mono text-slate-500 tabular-nums">`);
          push_element($$renderer3, "span", 108, 16);
          $$renderer3.push(`${escape_html(shift.start)} - ${escape_html(shift.end)}</span>`);
          pop_element();
          $$renderer3.push(`</td>`);
          pop_element();
          $$renderer3.push(`<!--[-->`);
          const each_array_1 = ensure_array_like(DAYS_OF_WEEK);
          for (let $$index_1 = 0, $$length2 = each_array_1.length; $$index_1 < $$length2; $$index_1++) {
            let day = each_array_1[$$index_1];
            const shiftRoster = roster()[shift.id];
            const userIds = shiftRoster && shiftRoster[day] ? shiftRoster[day] : [];
            $$renderer3.push(`<td role="button" tabindex="0" class="p-1.5 text-center cursor-pointer hover:bg-red-50/50 transition-colors border-r border-slate-100 last:border-r-0">`);
            push_element($$renderer3, "td", 113, 16);
            $$renderer3.push(`<div class="flex flex-wrap items-center justify-center gap-0.5 min-h-[34px] p-1 rounded-lg border border-dashed border-slate-200 hover:border-brand-red hover:bg-white transition-all">`);
            push_element($$renderer3, "div", 120, 18);
            if (userIds.length === 0) {
              $$renderer3.push(`<!--[0--><span class="text-[10px] text-slate-400 italic">`);
              push_element($$renderer3, "span", 122, 22);
              $$renderer3.push(`Kosong</span>`);
              pop_element();
            } else {
              $$renderer3.push(`<!--[-1--><!--[-->`);
              const each_array_2 = ensure_array_like(userIds);
              for (let $$index = 0, $$length3 = each_array_2.length; $$index < $$length3; $$index++) {
                let userId = each_array_2[$$index];
                const info = getUserShortName(userId);
                $$renderer3.push(`<span class="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-white border border-slate-200 text-slate-800 text-[10px] font-bold shadow-subtle m-0.5 truncate max-w-full">`);
                push_element($$renderer3, "span", 126, 24);
                Icon($$renderer3, { name: info.icon, class: "text-[12px] text-slate-600" });
                $$renderer3.push(`<!----> <span class="truncate">`);
                push_element($$renderer3, "span", 128, 26);
                $$renderer3.push(`${escape_html(info.name)}</span>`);
                pop_element();
                $$renderer3.push(`</span>`);
                pop_element();
              }
              $$renderer3.push(`<!--]-->`);
            }
            $$renderer3.push(`<!--]--></div>`);
            pop_element();
            $$renderer3.push(`</td>`);
            pop_element();
          }
          $$renderer3.push(`<!--]--></tr>`);
          pop_element();
        }
        $$renderer3.push(`<!--]--></tbody>`);
        pop_element();
        $$renderer3.push(`</table>`);
        pop_element();
        $$renderer3.push(`</div>`);
        pop_element();
        $$renderer3.push(`</div>`);
        pop_element();
        $$renderer3.push(` <div class="bg-white rounded-xl border border-slate-200 shadow-card overflow-hidden w-full">`);
        push_element($$renderer3, "div", 143, 2);
        $$renderer3.push(`<div class="p-3.5 border-b border-slate-100 flex items-center justify-between">`);
        push_element($$renderer3, "div", 144, 4);
        $$renderer3.push(`<h3 class="font-bold text-slate-900 text-xs sm:text-sm">`);
        push_element($$renderer3, "h3", 145, 6);
        $$renderer3.push(`Daftar Jam Kerja Master Shift</h3>`);
        pop_element();
        $$renderer3.push(` <span class="text-[11px] text-slate-400">`);
        push_element($$renderer3, "span", 146, 6);
        $$renderer3.push(`${escape_html(shifts().length)} Shift Terdaftar</span>`);
        pop_element();
        $$renderer3.push(`</div>`);
        pop_element();
        $$renderer3.push(` <div class="overflow-x-auto w-full">`);
        push_element($$renderer3, "div", 149, 4);
        $$renderer3.push(`<table class="w-full text-left text-xs">`);
        push_element($$renderer3, "table", 150, 6);
        $$renderer3.push(`<thead>`);
        push_element($$renderer3, "thead", 151, 8);
        $$renderer3.push(`<tr class="border-b border-slate-200 bg-slate-50 text-slate-600 font-bold uppercase text-[10px]">`);
        push_element($$renderer3, "tr", 152, 10);
        $$renderer3.push(`<th class="py-3 px-4">`);
        push_element($$renderer3, "th", 153, 12);
        $$renderer3.push(`Kode</th>`);
        pop_element();
        $$renderer3.push(`<th class="py-3 px-4">`);
        push_element($$renderer3, "th", 154, 12);
        $$renderer3.push(`Nama Shift</th>`);
        pop_element();
        $$renderer3.push(`<th class="py-3 px-4">`);
        push_element($$renderer3, "th", 155, 12);
        $$renderer3.push(`Jam Mulai</th>`);
        pop_element();
        $$renderer3.push(`<th class="py-3 px-4">`);
        push_element($$renderer3, "th", 156, 12);
        $$renderer3.push(`Jam Selesai</th>`);
        pop_element();
        $$renderer3.push(`<th class="py-3 px-4">`);
        push_element($$renderer3, "th", 157, 12);
        $$renderer3.push(`Total Jam</th>`);
        pop_element();
        $$renderer3.push(`<th class="py-3 px-4 text-right">`);
        push_element($$renderer3, "th", 158, 12);
        $$renderer3.push(`Aksi</th>`);
        pop_element();
        $$renderer3.push(`</tr>`);
        pop_element();
        $$renderer3.push(`</thead>`);
        pop_element();
        $$renderer3.push(`<tbody class="divide-y divide-slate-100 text-slate-700">`);
        push_element($$renderer3, "tbody", 161, 8);
        $$renderer3.push(`<!--[-->`);
        const each_array_3 = ensure_array_like(shifts());
        for (let $$index_3 = 0, $$length = each_array_3.length; $$index_3 < $$length; $$index_3++) {
          let shift = each_array_3[$$index_3];
          $$renderer3.push(`<tr class="hover:bg-slate-50">`);
          push_element($$renderer3, "tr", 163, 12);
          $$renderer3.push(`<td class="py-3 px-4 font-mono font-bold text-brand-red">`);
          push_element($$renderer3, "td", 164, 14);
          $$renderer3.push(`${escape_html(shift.id)}</td>`);
          pop_element();
          $$renderer3.push(`<td class="py-3 px-4 font-bold text-slate-900">`);
          push_element($$renderer3, "td", 165, 14);
          $$renderer3.push(`${escape_html(shift.name)}</td>`);
          pop_element();
          $$renderer3.push(`<td class="py-3 px-4 font-mono font-bold text-slate-700 tabular-nums">`);
          push_element($$renderer3, "td", 166, 14);
          $$renderer3.push(`${escape_html(shift.start)}</td>`);
          pop_element();
          $$renderer3.push(`<td class="py-3 px-4 font-mono font-bold text-slate-700 tabular-nums">`);
          push_element($$renderer3, "td", 167, 14);
          $$renderer3.push(`${escape_html(shift.end)}</td>`);
          pop_element();
          $$renderer3.push(`<td class="py-3 px-4 text-slate-500 font-medium">`);
          push_element($$renderer3, "td", 168, 14);
          $$renderer3.push(`${escape_html(shift.totalHours)}</td>`);
          pop_element();
          $$renderer3.push(`<td class="py-3 px-4 text-right">`);
          push_element($$renderer3, "td", 169, 14);
          $$renderer3.push(`<div class="flex items-center justify-end gap-1">`);
          push_element($$renderer3, "div", 170, 16);
          $$renderer3.push(`<button type="button" aria-label="Edit Shift" class="p-1 rounded text-slate-400 hover:text-brand-blue hover:bg-blue-50 cursor-pointer" title="Edit Data Shift">`);
          push_element($$renderer3, "button", 171, 18);
          Icon($$renderer3, { name: "edit", class: "text-[16px]" });
          $$renderer3.push(`<!----></button>`);
          pop_element();
          $$renderer3.push(` <button type="button" aria-label="Hapus Shift" class="p-1 rounded text-slate-400 hover:text-brand-red hover:bg-red-50 cursor-pointer" title="Hapus Shift">`);
          push_element($$renderer3, "button", 180, 18);
          Icon($$renderer3, { name: "delete", class: "text-[16px]" });
          $$renderer3.push(`<!----></button>`);
          pop_element();
          $$renderer3.push(`</div>`);
          pop_element();
          $$renderer3.push(`</td>`);
          pop_element();
          $$renderer3.push(`</tr>`);
          pop_element();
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
        Assign_shift_modal($$renderer3, {
          shiftId: activeShiftId,
          day: activeDay,
          onclose: () => assignModalOpen = false,
          get open() {
            return assignModalOpen;
          },
          set open($$value) {
            assignModalOpen = $$value;
            $$settled = false;
          }
        });
        $$renderer3.push(`<!----> `);
        Shift_master_modal($$renderer3, {
          editingShift,
          onclose: () => masterModalOpen = false,
          get open() {
            return masterModalOpen;
          },
          set open($$value) {
            masterModalOpen = $$value;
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
    Shift_schedule_view
  );
}
Shift_schedule_view.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};
_page[FILENAME] = "src/routes/owner/shift-schedule/+page.svelte";
function _page($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      Shift_schedule_view($$renderer2);
    },
    _page
  );
}
_page.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};

export { _page as default };
//# sourceMappingURL=_page.svelte-CPOgTwyn.js.map
