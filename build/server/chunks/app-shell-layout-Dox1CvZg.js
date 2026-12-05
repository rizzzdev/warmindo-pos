import { d as derived, e as escape_html, p as prevent_snippet_stringification, k as ensure_array_like, l as attr, b as attr_class, m as bind_props, g as stringify, F as FILENAME } from './index.js-CqOAbHPq.js';
import { p as push_element, a as pop_element } from './dev-JjV5T70m.js';
import './client-Bdncrg2f.js';
import { p as page } from './index-CMZMoAaS.js';
import { I as Icon } from './icon-BayBWF83.js';
import { p as posDb } from './pos-db.svelte-Bd6WnviW.js';
import { a as authStore } from './auth.store.svelte-BrWShx9m.js';

Header_bar[FILENAME] = "src/lib/components/organisms/header-bar.svelte";
function Header_bar($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let {
        subtitle = "Terminal Penjualan & Pemotongan Resep",
        onToggleMobileMenu
      } = $$props;
      const storeName = derived(() => posDb.storeProfile?.name || "Warmindo JOSS");
      $$renderer2.push(`<header class="bg-white border-b border-slate-200 sticky top-0 z-20 h-20 sm:h-24 min-h-[80px] sm:min-h-[96px] flex items-center justify-between px-4 sm:px-6 lg:px-8">`);
      push_element($$renderer2, "header", 18, 0);
      $$renderer2.push(`<div class="flex items-center gap-3">`);
      push_element($$renderer2, "div", 19, 2);
      $$renderer2.push(`<div class="md:hidden flex items-center gap-2">`);
      push_element($$renderer2, "div", 20, 4);
      $$renderer2.push(`<div class="w-9 h-9 rounded-xl bg-brand-red text-white flex items-center justify-center shadow-subtle">`);
      push_element($$renderer2, "div", 21, 6);
      Icon($$renderer2, { name: "ramen_dining", fill: true, class: "text-lg" });
      $$renderer2.push(`<!----></div>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <div>`);
      push_element($$renderer2, "div", 25, 4);
      $$renderer2.push(`<h1 class="text-lg sm:text-xl lg:text-2xl font-extrabold text-slate-900 tracking-tight">`);
      push_element($$renderer2, "h1", 26, 6);
      $$renderer2.push(`${escape_html(storeName())}</h1>`);
      pop_element();
      $$renderer2.push(` <p class="text-xs text-slate-400 mt-1 font-medium">`);
      push_element($$renderer2, "p", 29, 6);
      $$renderer2.push(`${escape_html(subtitle)}</p>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <div class="flex items-center gap-2">`);
      push_element($$renderer2, "div", 35, 2);
      $$renderer2.push(`<button type="button" aria-label="Buka Menu Navigasi" class="md:hidden w-10 h-10 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center transition-colors shadow-subtle cursor-pointer">`);
      push_element($$renderer2, "button", 36, 4);
      Icon($$renderer2, { name: "menu", class: "text-2xl" });
      $$renderer2.push(`<!----></button>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(`</header>`);
      pop_element();
    },
    Header_bar
  );
}
Header_bar.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};
Badge[FILENAME] = "src/lib/components/atoms/badge.svelte";
function Badge($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let {
        variant = "red",
        size = "sm",
        icon,
        class: className = "",
        children
      } = $$props;
      const variantStyles = {
        red: "bg-brand-red text-white shadow-subtle",
        green: "bg-brand-green text-white shadow-subtle",
        yellow: "bg-brand-yellow text-white shadow-subtle",
        blue: "bg-sky-100 text-sky-800 border border-sky-200",
        slate: "bg-slate-100 text-slate-700 border border-slate-200",
        amber: "bg-amber-100 text-amber-900 border border-amber-200",
        emerald: "bg-emerald-100 text-emerald-800 border border-emerald-200"
      };
      const sizeStyles = {
        sm: "px-2 py-0.5 text-[9px] font-extrabold uppercase rounded-full tracking-wider",
        md: "px-2.5 py-0.5 text-[10px] font-extrabold uppercase rounded-full tracking-wider"
      };
      $$renderer2.push(`<span${attr_class(`inline-flex items-center gap-1 shrink-0 ${stringify(variantStyles[variant])} ${stringify(sizeStyles[size])} ${stringify(className)}`)}>`);
      push_element($$renderer2, "span", 37, 0);
      if (icon) {
        $$renderer2.push("<!--[0-->");
        Icon($$renderer2, { name: icon, class: "text-[12px]" });
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> `);
      if (children) {
        $$renderer2.push("<!--[0-->");
        children($$renderer2);
        $$renderer2.push(`<!---->`);
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--></span>`);
      pop_element();
    },
    Badge
  );
}
Badge.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};
Sidebar_nav[FILENAME] = "src/lib/components/organisms/sidebar-nav.svelte";
function Sidebar_nav($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      const user = derived(() => authStore.currentUser);
      const currentPath = derived(() => page.url.pathname);
      const routeRole = derived(() => currentPath().startsWith("/owner") ? "owner" : currentPath().startsWith("/cooker") ? "cooker" : currentPath().startsWith("/cashier") ? "cashier" : authStore.currentActiveRole);
      const activeRole = derived(() => routeRole() || authStore.currentActiveRole);
      const navItems = derived(() => authStore.getNavItems());
      const roleBadgeVariant = derived(() => activeRole() === "owner" ? "red" : activeRole() === "cashier" ? "green" : "yellow");
      const roleBadgeText = derived(() => activeRole() === "owner" ? "Owner" : activeRole() === "cashier" ? "Kasir" : "Cooker");
      $$renderer2.push(`<aside class="hidden md:flex flex-col w-64 bg-white border-r border-slate-200 shrink-0 sticky top-0 h-screen z-30 shadow-subtle">`);
      push_element($$renderer2, "aside", 47, 0);
      $$renderer2.push(`<div class="p-4 border-b border-slate-100 flex items-center justify-between gap-2">`);
      push_element($$renderer2, "div", 51, 2);
      $$renderer2.push(`<div class="flex items-center gap-2.5 overflow-hidden">`);
      push_element($$renderer2, "div", 54, 4);
      $$renderer2.push(`<div class="relative flex items-center justify-center w-9 h-9 rounded-xl bg-brand-red text-white shadow-subtle shrink-0">`);
      push_element($$renderer2, "div", 55, 6);
      Icon($$renderer2, { name: "ramen_dining", fill: true, class: "text-lg" });
      $$renderer2.push(`<!----> <span class="absolute -top-0.5 -right-0.5 w-3 h-3 rounded-full bg-brand-yellow border-2 border-white">`);
      push_element($$renderer2, "span", 59, 8);
      $$renderer2.push(`</span>`);
      pop_element();
      $$renderer2.push(` <span class="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-brand-green border-2 border-white">`);
      push_element($$renderer2, "span", 62, 8);
      $$renderer2.push(`</span>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <div class="overflow-hidden flex flex-col">`);
      push_element($$renderer2, "div", 66, 6);
      $$renderer2.push(`<span class="font-extrabold text-sm tracking-tight text-slate-900">`);
      push_element($$renderer2, "span", 67, 8);
      $$renderer2.push(`Warmindo<span class="text-brand-red">`);
      push_element($$renderer2, "span", 68, 18);
      $$renderer2.push(`POS</span>`);
      pop_element();
      $$renderer2.push(`</span>`);
      pop_element();
      $$renderer2.push(` `);
      Badge($$renderer2, {
        variant: roleBadgeVariant(),
        size: "sm",
        class: "w-fit",
        children: prevent_snippet_stringification(($$renderer3) => {
          $$renderer3.push(`<!---->${escape_html(roleBadgeText())}`);
        })
      });
      $$renderer2.push(`<!----></div>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <div class="flex-1 overflow-y-auto p-3 space-y-1 no-scrollbar">`);
      push_element($$renderer2, "div", 78, 2);
      $$renderer2.push(`<!--[-->`);
      const each_array = ensure_array_like(navItems());
      for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
        let item = each_array[$$index];
        if (item.type === "header") {
          $$renderer2.push(`<!--[0--><div class="px-2.5 pt-3 pb-1 text-[10px] font-extrabold text-slate-400 tracking-wider uppercase">`);
          push_element($$renderer2, "div", 81, 8);
          $$renderer2.push(`${escape_html(item.label)}</div>`);
          pop_element();
        } else if (item.type === "role_switch") {
          $$renderer2.push(`<!--[1--><button type="button" class="w-full px-2.5 py-2 rounded-lg text-xs font-bold text-brand-red bg-red-50 hover:bg-brand-red hover:text-white border border-red-200/60 transition-all flex items-center gap-2 group my-0.5 cursor-pointer">`);
          push_element($$renderer2, "button", 87, 8);
          Icon($$renderer2, {
            name: item.icon,
            class: "text-[18px] text-brand-red group-hover:text-white transition-colors"
          });
          $$renderer2.push(`<!----> <span class="truncate text-xs font-bold">`);
          push_element($$renderer2, "span", 96, 10);
          $$renderer2.push(`${escape_html(item.label)}</span>`);
          pop_element();
          $$renderer2.push(` `);
          Icon($$renderer2, {
            name: "swap_horiz",
            class: "text-[14px] ml-auto group-hover:translate-x-0.5 transition-transform"
          });
          $$renderer2.push(`<!----></button>`);
          pop_element();
        } else {
          $$renderer2.push("<!--[-1-->");
          const isActive = currentPath() === item.path || currentPath() === `${item.path}/` || item.id === "pos" && currentPath().includes("/casheer");
          $$renderer2.push(`<a${attr("href", item.path)}${attr_class(`w-full px-2.5 py-2 rounded-lg text-xs transition-all flex items-center gap-2 group ${isActive ? "font-bold text-white bg-brand-red shadow-subtle" : "font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-100"}`)}>`);
          push_element($$renderer2, "a", 107, 8);
          Icon($$renderer2, {
            name: item.icon,
            class: `text-[18px] transition-colors ${isActive ? "!text-white" : "!text-slate-400 group-hover:!text-slate-600"}`
          });
          $$renderer2.push(`<!----> <span${attr_class(`truncate text-xs ${isActive ? "text-white" : "text-slate-700"}`)}>`);
          push_element($$renderer2, "span", 119, 10);
          $$renderer2.push(`${escape_html(item.label)}</span>`);
          pop_element();
          $$renderer2.push(`</a>`);
          pop_element();
        }
        $$renderer2.push(`<!--]-->`);
      }
      $$renderer2.push(`<!--]--></div>`);
      pop_element();
      $$renderer2.push(` <div class="p-3 border-t border-slate-100 bg-slate-50 flex flex-col gap-2.5">`);
      push_element($$renderer2, "div", 130, 2);
      $$renderer2.push(`<div class="flex items-center gap-2.5 overflow-hidden">`);
      push_element($$renderer2, "div", 131, 4);
      $$renderer2.push(`<div class="w-8 h-8 rounded-lg bg-brand-redLight text-brand-red flex items-center justify-center font-extrabold text-xs shrink-0">`);
      push_element($$renderer2, "div", 132, 6);
      $$renderer2.push(`${escape_html(user()?.name ? user().name.charAt(0).toUpperCase() : "U")}</div>`);
      pop_element();
      $$renderer2.push(` <div class="overflow-hidden flex-1">`);
      push_element($$renderer2, "div", 137, 6);
      $$renderer2.push(`<h4 class="text-xs font-bold text-slate-900 truncate">`);
      push_element($$renderer2, "h4", 138, 8);
      $$renderer2.push(`${escape_html(user()?.name || "Nama Pengguna")}</h4>`);
      pop_element();
      $$renderer2.push(` <p class="text-[10px] text-slate-400 truncate font-medium">`);
      push_element($$renderer2, "p", 141, 8);
      $$renderer2.push(`${escape_html(authStore.getRoleLabel(activeRole()))} • ${escape_html(user()?.shift || "Semua Shift")}</p>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <button type="button" title="Keluar dari Akun" class="w-full py-1.5 px-3 rounded-lg bg-red-50 hover:bg-brand-red hover:text-white text-brand-red border border-red-200 hover:border-brand-red flex items-center justify-center gap-1.5 text-xs font-bold transition-all group cursor-pointer">`);
      push_element($$renderer2, "button", 147, 4);
      Icon($$renderer2, {
        name: "logout",
        class: "text-[16px] group-hover:text-white transition-colors"
      });
      $$renderer2.push(`<!----> <span>`);
      push_element($$renderer2, "span", 157, 6);
      $$renderer2.push(`Keluar</span>`);
      pop_element();
      $$renderer2.push(`</button>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(`</aside>`);
      pop_element();
    },
    Sidebar_nav
  );
}
Sidebar_nav.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};
Mobile_drawer[FILENAME] = "src/lib/components/organisms/mobile-drawer.svelte";
function Mobile_drawer($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let { open = false, onclose } = $$props;
      const user = derived(() => authStore.currentUser);
      const currentPath = derived(() => page.url.pathname);
      const routeRole = derived(() => currentPath().startsWith("/owner") ? "owner" : currentPath().startsWith("/cooker") ? "cooker" : currentPath().startsWith("/cashier") ? "cashier" : authStore.currentActiveRole);
      const activeRole = derived(() => routeRole() || authStore.currentActiveRole);
      const navItems = derived(() => authStore.getNavItems());
      if (open) {
        $$renderer2.push(`<!--[0--><div role="button" tabindex="0" aria-label="Tutup Menu" class="fixed inset-0 bg-slate-900/40 backdrop-blur-xs z-50 md:hidden transition-opacity">`);
        push_element($$renderer2, "div", 36, 2);
        $$renderer2.push(`</div>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> <aside${attr_class(`fixed top-0 left-0 bottom-0 w-72 bg-white z-50 shadow-2xl flex flex-col transition-transform duration-300 md:hidden border-r border-slate-200 ${open ? "translate-x-0" : "-translate-x-full"}`)}>`);
      push_element($$renderer2, "aside", 47, 0);
      $$renderer2.push(`<div class="p-4 border-b border-slate-100 flex items-center justify-between">`);
      push_element($$renderer2, "div", 50, 2);
      $$renderer2.push(`<div class="flex items-center gap-2.5">`);
      push_element($$renderer2, "div", 51, 4);
      $$renderer2.push(`<div class="w-9 h-9 rounded-xl bg-brand-red text-white flex items-center justify-center shadow-subtle">`);
      push_element($$renderer2, "div", 52, 6);
      Icon($$renderer2, { name: "ramen_dining", fill: true, class: "text-lg" });
      $$renderer2.push(`<!----></div>`);
      pop_element();
      $$renderer2.push(` <div>`);
      push_element($$renderer2, "div", 55, 6);
      $$renderer2.push(`<span class="font-extrabold text-sm tracking-tight text-slate-900">`);
      push_element($$renderer2, "span", 56, 8);
      $$renderer2.push(`Warmindo<span class="text-brand-red">`);
      push_element($$renderer2, "span", 57, 18);
      $$renderer2.push(`POS</span>`);
      pop_element();
      $$renderer2.push(`</span>`);
      pop_element();
      $$renderer2.push(` <p class="text-[10px] text-slate-400 font-medium">`);
      push_element($$renderer2, "p", 59, 8);
      $$renderer2.push(`${escape_html(authStore.getRoleLabel(activeRole()))}</p>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <button type="button" aria-label="Tutup Menu" class="w-7 h-7 rounded-lg bg-slate-100 flex items-center justify-center text-slate-500 cursor-pointer">`);
      push_element($$renderer2, "button", 64, 4);
      Icon($$renderer2, { name: "close", class: "text-[16px]" });
      $$renderer2.push(`<!----></button>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <div class="flex-1 overflow-y-auto p-3 space-y-1 no-scrollbar">`);
      push_element($$renderer2, "div", 74, 2);
      $$renderer2.push(`<!--[-->`);
      const each_array = ensure_array_like(navItems());
      for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
        let item = each_array[$$index];
        if (item.type === "header") {
          $$renderer2.push(`<!--[0--><div class="px-2.5 pt-3 pb-1 text-[10px] font-extrabold text-slate-400 tracking-wider uppercase">`);
          push_element($$renderer2, "div", 77, 8);
          $$renderer2.push(`${escape_html(item.label)}</div>`);
          pop_element();
        } else if (item.type === "role_switch") {
          $$renderer2.push(`<!--[1--><button type="button" class="w-full px-2.5 py-2 rounded-lg text-xs font-bold text-brand-red bg-red-50 hover:bg-brand-red hover:text-white border border-red-200/60 transition-all flex items-center gap-2 group my-0.5 cursor-pointer">`);
          push_element($$renderer2, "button", 81, 8);
          Icon($$renderer2, {
            name: item.icon,
            class: "text-[18px] text-brand-red group-hover:text-white transition-colors"
          });
          $$renderer2.push(`<!----> <span class="truncate text-xs font-bold">`);
          push_element($$renderer2, "span", 87, 10);
          $$renderer2.push(`${escape_html(item.label)}</span>`);
          pop_element();
          $$renderer2.push(` `);
          Icon($$renderer2, {
            name: "swap_horiz",
            class: "text-[14px] ml-auto group-hover:translate-x-0.5 transition-transform"
          });
          $$renderer2.push(`<!----></button>`);
          pop_element();
        } else {
          $$renderer2.push("<!--[-1-->");
          const isActive = currentPath() === item.path || currentPath() === `${item.path}/` || item.id === "pos" && currentPath().includes("/casheer");
          $$renderer2.push(`<a${attr("href", item.path)}${attr_class(`w-full px-2.5 py-2 rounded-lg text-xs transition-all flex items-center gap-2 group ${isActive ? "font-bold text-white bg-brand-red shadow-subtle" : "font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-100"}`)}>`);
          push_element($$renderer2, "a", 92, 8);
          Icon($$renderer2, {
            name: item.icon,
            class: `text-[18px] transition-colors ${isActive ? "!text-white" : "!text-slate-400 group-hover:!text-slate-600"}`
          });
          $$renderer2.push(`<!----> <span${attr_class(`truncate text-xs ${isActive ? "text-white" : "text-slate-700"}`)}>`);
          push_element($$renderer2, "span", 98, 10);
          $$renderer2.push(`${escape_html(item.label)}</span>`);
          pop_element();
          $$renderer2.push(`</a>`);
          pop_element();
        }
        $$renderer2.push(`<!--]-->`);
      }
      $$renderer2.push(`<!--]--></div>`);
      pop_element();
      $$renderer2.push(` <div class="p-3 border-t border-slate-100 bg-slate-50 flex flex-col gap-2.5">`);
      push_element($$renderer2, "div", 104, 2);
      $$renderer2.push(`<div class="flex items-center gap-2.5 overflow-hidden">`);
      push_element($$renderer2, "div", 105, 4);
      $$renderer2.push(`<div class="w-8 h-8 rounded-lg bg-brand-redLight text-brand-red flex items-center justify-center font-extrabold text-xs shrink-0">`);
      push_element($$renderer2, "div", 106, 6);
      $$renderer2.push(`${escape_html(user()?.name ? user().name.charAt(0).toUpperCase() : "U")}</div>`);
      pop_element();
      $$renderer2.push(` <div class="overflow-hidden flex-1">`);
      push_element($$renderer2, "div", 109, 6);
      $$renderer2.push(`<h4 class="text-xs font-bold text-slate-900 truncate">`);
      push_element($$renderer2, "h4", 110, 8);
      $$renderer2.push(`${escape_html(user()?.name || "Nama Pengguna")}</h4>`);
      pop_element();
      $$renderer2.push(` <p class="text-[10px] text-slate-400 truncate">`);
      push_element($$renderer2, "p", 113, 8);
      $$renderer2.push(`${escape_html(user()?.shift || "Shift 1")}</p>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <button type="button" class="w-full py-1.5 rounded-lg bg-red-50 hover:bg-brand-red hover:text-white text-brand-red border border-red-200 text-xs font-bold flex items-center justify-center gap-1.5 transition-all group cursor-pointer">`);
      push_element($$renderer2, "button", 118, 4);
      Icon($$renderer2, {
        name: "logout",
        class: "text-[16px] group-hover:text-white transition-colors"
      });
      $$renderer2.push(`<!----> <span>`);
      push_element($$renderer2, "span", 124, 6);
      $$renderer2.push(`Keluar</span>`);
      pop_element();
      $$renderer2.push(`</button>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(`</aside>`);
      pop_element();
      bind_props($$props, { open });
    },
    Mobile_drawer
  );
}
Mobile_drawer.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};
App_loader[FILENAME] = "src/lib/components/organisms/app-loader.svelte";
function App_loader($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let { message = "Memuat data sistem & sesi WarmindoPOS..." } = $$props;
      $$renderer2.push(`<div class="fixed inset-0 z-50 bg-slate-100/90 backdrop-blur-md flex flex-col items-center justify-center p-4 transition-all duration-300">`);
      push_element($$renderer2, "div", 11, 0);
      $$renderer2.push(`<div class="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-modal flex flex-col items-center max-w-xs text-center space-y-4 animate-in fade-in zoom-in-95 duration-200">`);
      push_element($$renderer2, "div", 12, 2);
      $$renderer2.push(`<div class="relative flex items-center justify-center w-16 h-16 rounded-2xl bg-brand-red text-white shadow-card">`);
      push_element($$renderer2, "div", 14, 4);
      Icon($$renderer2, {
        name: "ramen_dining",
        fill: true,
        class: "text-3xl animate-bounce"
      });
      $$renderer2.push(`<!----> <span class="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-brand-yellow border-2 border-white animate-ping">`);
      push_element($$renderer2, "span", 16, 6);
      $$renderer2.push(`</span>`);
      pop_element();
      $$renderer2.push(` <span class="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-brand-green border-2 border-white">`);
      push_element($$renderer2, "span", 17, 6);
      $$renderer2.push(`</span>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <div>`);
      push_element($$renderer2, "div", 21, 4);
      $$renderer2.push(`<h1 class="text-xl font-black text-slate-900 tracking-tight">`);
      push_element($$renderer2, "h1", 22, 6);
      $$renderer2.push(`Warmindo<span class="text-brand-red">`);
      push_element($$renderer2, "span", 23, 16);
      $$renderer2.push(`POS</span>`);
      pop_element();
      $$renderer2.push(`</h1>`);
      pop_element();
      $$renderer2.push(` <p class="text-xs text-slate-500 font-medium mt-1">`);
      push_element($$renderer2, "p", 25, 6);
      $$renderer2.push(`Sistem Kasir &amp; Operasional Cepat Warung</p>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <div class="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-700 shadow-2xs">`);
      push_element($$renderer2, "div", 31, 4);
      $$renderer2.push(`<div class="w-3.5 h-3.5 border-2 border-brand-red border-t-transparent rounded-full animate-spin">`);
      push_element($$renderer2, "div", 32, 6);
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <span class="text-[11px] font-medium text-slate-600">`);
      push_element($$renderer2, "span", 33, 6);
      $$renderer2.push(`${escape_html(message)}</span>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
    },
    App_loader
  );
}
App_loader.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};
App_shell_layout[FILENAME] = "src/lib/components/templates/app-shell-layout.svelte";
function App_shell_layout($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let { role, children } = $$props;
      let mobileDrawerOpen = false;
      const isReady = derived(() => authStore.isInitialized && posDb.isLoaded);
      const getPageSubtitle = (path) => {
        if (path.includes("/audit-reports")) return "Audit Omzet & Kas • Monitoring Pendapatan, Pengeluaran & Setoran Bersih";
        if (path.includes("/shift-schedule")) return "Jadwal & Shift Kru • Master Jam Shift & Matriks Penugasan 1 Minggu Penuh";
        if (path.includes("/kds")) return "Antrian Dapur (KDS Live) • Sistem Tiket Pesanan & Checklist Takaran Koki";
        if (path.includes("/pos") || path.includes("/casheer")) return "Kasir (POS) • Pencatatan Pesanan Kilat & Pemotongan Resep";
        if (path.includes("/history")) return "Riwayat Nota Shift • Daftar Transaksi Kasir pada Shift Ini";
        if (path.includes("/menu-management")) return "Kelola Menu & Resep • Manajemen Katalog Menu & Resep Multi-Bahan Dinamis";
        if (path.includes("/customers-loyalty")) return "Pelanggan & Loyalitas • Database Member, Tiering Kartu & Privilege Reward";
        if (path.includes("/cashier-management")) return "Kelola Pengguna • Pendaftaran Akun Staf dengan Dukungan Multi-Role";
        if (path.includes("/inventory")) return "Bahan Baku & Opname • Monitoring Stok Gramasi & Log Penyesuaian Selisih";
        if (path.includes("/cashflow")) return "Buku Kas Warung • Arus Kas Operasional Harian Warung";
        if (path.includes("/store-profile")) return "Profil & Nota Warung • Pengaturan Identitas Outlet, Alamat & Format Struk Thermal";
        return "Terminal Kasir & Manajemen Operasional Warung";
      };
      const currentPath = derived(() => page.url.pathname);
      const subtitle = derived(() => getPageSubtitle(currentPath()));
      let $$settled = true;
      let $$inner_renderer;
      function $$render_inner($$renderer3) {
        if (!isReady()) {
          $$renderer3.push("<!--[0-->");
          App_loader($$renderer3, { message: "Memuat sesi & data WarmindoPOS..." });
        } else {
          $$renderer3.push(`<!--[-1--><div class="min-h-full flex flex-row w-full bg-slate-100/70 font-sans text-slate-800 antialiased selection:bg-brand-red selection:text-white">`);
          push_element($$renderer3, "div", 66, 2);
          Sidebar_nav($$renderer3);
          $$renderer3.push(`<!----> `);
          Mobile_drawer($$renderer3, {
            onclose: () => mobileDrawerOpen = false,
            get open() {
              return mobileDrawerOpen;
            },
            set open($$value) {
              mobileDrawerOpen = $$value;
              $$settled = false;
            }
          });
          $$renderer3.push(`<!----> <div class="flex-1 flex flex-col min-h-screen w-full overflow-x-hidden">`);
          push_element($$renderer3, "div", 74, 4);
          Header_bar($$renderer3, {
            subtitle: subtitle(),
            onToggleMobileMenu: () => mobileDrawerOpen = true
          });
          $$renderer3.push(`<!----> <main class="flex-1 w-full px-4 sm:px-6 lg:px-8 py-5">`);
          push_element($$renderer3, "main", 79, 6);
          if (children) {
            $$renderer3.push("<!--[0-->");
            children($$renderer3);
            $$renderer3.push(`<!---->`);
          } else {
            $$renderer3.push("<!--[-1-->");
          }
          $$renderer3.push(`<!--]--></main>`);
          pop_element();
          $$renderer3.push(`</div>`);
          pop_element();
          $$renderer3.push(`</div>`);
          pop_element();
        }
        $$renderer3.push(`<!--]-->`);
      }
      do {
        $$settled = true;
        $$inner_renderer = $$renderer2.copy();
        $$render_inner($$inner_renderer);
      } while (!$$settled);
      $$renderer2.subsume($$inner_renderer);
    },
    App_shell_layout
  );
}
App_shell_layout.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};

export { App_shell_layout as A };
//# sourceMappingURL=app-shell-layout-Dox1CvZg.js.map
