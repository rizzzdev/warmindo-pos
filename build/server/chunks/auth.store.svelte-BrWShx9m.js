import { g as goto } from './client-Bdncrg2f.js';

class AuthStore {
  currentUser = null;
  currentActiveRole = "cashier";
  isInitialized = false;
  constructor() {
    if (typeof window !== "undefined") {
      this.initSession();
    }
  }
  mapDbRoleToAppRole(role) {
    if (role === "owner") return "owner";
    if (role === "cook") return "cooker";
    return "cashier";
  }
  async initSession() {
    try {
      const res = await fetch("/api/auth/me");
      const { user } = await res.json();
      if (user) {
        this.currentUser = {
          id: user.userId ?? user.id,
          username: user.username,
          name: user.fullName,
          roles: this.deriveRoles(user),
          shift: user.currentShift ?? "morning",
          status: "Aktif",
          activeRole: user.activeRole
        };
        const path = typeof window !== "undefined" ? window.location.pathname : "";
        let determinedRole = user.activeRole ?? this.mapDbRoleToAppRole(user.role);
        if (path.startsWith("/owner") && this.currentUser.roles.includes("owner")) {
          determinedRole = "owner";
        } else if (path.startsWith("/cooker") && this.currentUser.roles.includes("cooker")) {
          determinedRole = "cooker";
        } else if (path.startsWith("/cashier") && this.currentUser.roles.includes("cashier")) {
          determinedRole = "cashier";
        }
        this.currentActiveRole = determinedRole;
      }
    } catch (err) {
      console.error("[auth] Failed to load session", err);
    } finally {
      this.isInitialized = true;
    }
  }
  deriveRoles(sessionUser) {
    const role = sessionUser.role;
    if (role === "owner") return ["owner", "cashier", "cooker"];
    if (role === "cook") return ["cooker"];
    return ["cashier"];
  }
  async getAllUsers() {
    try {
      const res = await fetch("/api/users");
      const users = await res.json();
      return users.map((u) => ({
        id: u.id,
        username: u.username,
        name: u.fullName,
        roles: this.deriveRoles(u),
        shift: u.currentShift ?? "morning",
        status: u.isActive ? "Aktif" : "Nonaktif"
      }));
    } catch {
      return [];
    }
  }
  async login(usernameInput, pinInput) {
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: usernameInput.trim().toLowerCase(),
          pin: pinInput.trim()
        })
      });
      const data = await res.json();
      if (!res.ok) {
        return { success: false, message: data.error ?? "Login gagal" };
      }
      const user = data.user;
      this.currentUser = {
        id: user.userId,
        username: user.username,
        name: user.fullName,
        roles: this.deriveRoles(user),
        shift: user.currentShift ?? "morning",
        status: "Aktif",
        activeRole: user.activeRole
      };
      const roles = this.currentUser.roles;
      if (roles.includes("owner")) {
        this.currentActiveRole = "owner";
      } else if (roles.includes("cashier")) {
        this.currentActiveRole = "cashier";
      } else {
        this.currentActiveRole = "cooker";
      }
      return { success: true };
    } catch (err) {
      console.error("[auth] Login error", err);
      return { success: false, message: "Terjadi kesalahan jaringan" };
    }
  }
  async logout() {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } catch {
    }
    this.currentUser = null;
    goto();
  }
  switchRole(role) {
    if (!this.currentUser || !this.currentUser.roles.includes(role)) return;
    this.currentActiveRole = role;
    if (role === "owner") {
      goto();
    } else if (role === "cashier") {
      goto();
    } else {
      goto();
    }
  }
  getRoleLabel(role) {
    if (role === "owner") return "Owner (Pemilik)";
    if (role === "cashier") return "Kasir (POS)";
    if (role === "cooker") return "Cooker (Koki Dapur)";
    return role;
  }
  getNavItems() {
    const role = this.currentActiveRole;
    let items = [];
    if (role === "owner") {
      items = [
        { type: "header", label: "ANALISIS & AUDIT" },
        {
          type: "link",
          id: "audit-reports",
          path: "/owner/audit-reports",
          icon: "monitoring",
          label: "Audit Shift & Laporan"
        },
        { type: "header", label: "OPERASIONAL & JADWAL" },
        {
          type: "link",
          id: "shift-schedule",
          path: "/owner/shift-schedule",
          icon: "calendar_month",
          label: "Jadwal Shift Kru"
        },
        {
          type: "link",
          id: "kds",
          path: "/owner/kds",
          icon: "skillet",
          label: "Antrian Dapur (KDS)"
        },
        {
          type: "link",
          id: "pos",
          path: "/owner/pos",
          icon: "point_of_sale",
          label: "Terminal Kasir (POS)"
        },
        { type: "header", label: "MASTER DATA" },
        {
          type: "link",
          id: "menu-management",
          path: "/owner/menu-management",
          icon: "restaurant_menu",
          label: "Kelola Menu & Resep"
        },
        {
          type: "link",
          id: "customers-loyalty",
          path: "/owner/customers-loyalty",
          icon: "loyalty",
          label: "Pelanggan & Loyalitas"
        },
        {
          type: "link",
          id: "cashier-management",
          path: "/owner/cashier-management",
          icon: "manage_accounts",
          label: "Kelola Akun Multi-Role"
        },
        {
          type: "link",
          id: "inventory",
          path: "/owner/inventory",
          icon: "inventory_2",
          label: "Bahan Baku & Opname"
        },
        { type: "header", label: "KEUANGAN" },
        {
          type: "link",
          id: "cashflow",
          path: "/owner/cashflow",
          icon: "account_balance_wallet",
          label: "Buku Kas Warung"
        },
        { type: "header", label: "PENGATURAN WARUNG" },
        {
          type: "link",
          id: "store-profile",
          path: "/owner/store-profile",
          icon: "storefront",
          label: "Profil & Nota Warung"
        }
      ];
    } else if (role === "cashier") {
      items = [
        { type: "header", label: "OPERASIONAL KASIR" },
        {
          type: "link",
          id: "pos",
          path: "/cashier/pos",
          icon: "point_of_sale",
          label: "Kasir (POS Kilat)"
        },
        {
          type: "link",
          id: "history",
          path: "/cashier/history",
          icon: "receipt_long",
          label: "Riwayat Nota Shift"
        },
        {
          type: "link",
          id: "customers-loyalty",
          path: "/cashier/customers-loyalty",
          icon: "loyalty",
          label: "Cek Member Loyalitas"
        }
      ];
    } else {
      items = [
        { type: "header", label: "OPERASIONAL DAPUR" },
        {
          type: "link",
          id: "kds",
          path: "/cooker/kds",
          icon: "skillet",
          label: "Antrian Dapur (KDS)"
        },
        {
          type: "link",
          id: "inventory",
          path: "/cooker/inventory",
          icon: "inventory_2",
          label: "Cek Stok Bahan Dapur"
        }
      ];
    }
    if (this.currentUser && this.currentUser.roles.length > 1) {
      items.push({ type: "header", label: "GANTI POSISI KERJA" });
      const otherRoles = this.currentUser.roles.filter((roleItem) => roleItem !== this.currentActiveRole);
      otherRoles.forEach((targetRole) => {
        const icon = targetRole === "owner" ? "admin_panel_settings" : targetRole === "cashier" ? "point_of_sale" : "skillet";
        const label = targetRole === "owner" ? "Mode Owner" : targetRole === "cashier" ? "Mode Kasir (POS)" : "Mode Cooker Dapur";
        const path = targetRole === "owner" ? "/owner/audit-reports" : targetRole === "cashier" ? "/cashier/pos" : "/cooker/kds";
        items.push({ type: "role_switch", targetRole, icon, label, path });
      });
    }
    return items;
  }
}
const authStore = new AuthStore();

export { authStore as a };
//# sourceMappingURL=auth.store.svelte-BrWShx9m.js.map
