import type { UserRole, WorkShift } from './user.domain';
import type { IngredientUnit, IngredientCategory, StockStatus } from './ingredient.domain';
import type { MenuCategory } from './menu-item.domain';
import type { PaymentMethod, OrderStatus } from './order.domain';
import type { OpnameReason } from './stock-opname.domain';
import type { CashflowType, CashflowCategory } from './cashflow.domain';

export interface EnumMeta {
  label: string;
  badgeClass: string;
  icon?: string;
}

export const USER_ROLE_MAP: Record<UserRole, EnumMeta> = {
  owner: { label: 'Pemilik (Owner)', badgeClass: 'bg-purple-100 text-purple-800 border-purple-200', icon: 'shield_person' },
  cashier: { label: 'Kasir', badgeClass: 'bg-blue-100 text-blue-800 border-blue-200', icon: 'point_of_sale' },
  cook: { label: 'Juru Masak (Cooker)', badgeClass: 'bg-amber-100 text-amber-800 border-amber-200', icon: 'skillet' }
};

export const WORK_SHIFT_MAP: Record<WorkShift, EnumMeta> = {
  morning: { label: 'Shift Pagi', badgeClass: 'bg-emerald-100 text-emerald-800 border-emerald-200', icon: 'wb_sunny' },
  afternoon: { label: 'Shift Siang / Sore', badgeClass: 'bg-amber-100 text-amber-800 border-amber-200', icon: 'wb_twilight' },
  night: { label: 'Shift Malam', badgeClass: 'bg-indigo-100 text-indigo-800 border-indigo-200', icon: 'nights_stay' }
};

export const INGREDIENT_UNIT_MAP: Record<IngredientUnit, EnumMeta> = {
  gram: { label: 'Gram (g)', badgeClass: 'bg-slate-100 text-slate-800 border-slate-200' },
  pcs: { label: 'Pcs / Butir', badgeClass: 'bg-slate-100 text-slate-800 border-slate-200' },
  pack: { label: 'Bungkus (Bks)', badgeClass: 'bg-slate-100 text-slate-800 border-slate-200' },
  ml: { label: 'Mililiter (ml)', badgeClass: 'bg-slate-100 text-slate-800 border-slate-200' }
};

export const INGREDIENT_CATEGORY_MAP: Record<IngredientCategory, EnumMeta> = {
  noodle: { label: 'Mie Instan', badgeClass: 'bg-red-100 text-red-800 border-red-200', icon: 'ramen_dining' },
  topping: { label: 'Topping & Lauk', badgeClass: 'bg-amber-100 text-amber-800 border-amber-200', icon: 'egg' },
  vegetable: { label: 'Sayuran & Bumbu', badgeClass: 'bg-green-100 text-green-800 border-green-200', icon: 'eco' },
  egg: { label: 'Telur Ayam', badgeClass: 'bg-yellow-100 text-yellow-800 border-yellow-200', icon: 'egg' },
  condiment: { label: 'Saus & Sambal', badgeClass: 'bg-orange-100 text-orange-800 border-orange-200', icon: 'local_fire_department' },
  beverage_base: { label: 'Bahan Minuman', badgeClass: 'bg-cyan-100 text-cyan-800 border-cyan-200', icon: 'local_cafe' },
  other: { label: 'Lainnya', badgeClass: 'bg-slate-100 text-slate-800 border-slate-200', icon: 'category' }
};

export const STOCK_STATUS_MAP: Record<StockStatus, EnumMeta> = {
  safe: { label: 'Aman', badgeClass: 'bg-emerald-100 text-emerald-800 border-emerald-200', icon: 'check_circle' },
  low: { label: 'Menipis', badgeClass: 'bg-amber-100 text-amber-800 border-amber-200', icon: 'warning' },
  out_of_stock: { label: 'Habis', badgeClass: 'bg-red-100 text-red-800 border-red-200', icon: 'cancel' }
};

export const MENU_CATEGORY_MAP: Record<MenuCategory, EnumMeta> = {
  noodle: { label: 'Mie Olahan', badgeClass: 'bg-red-100 text-red-800 border-red-200', icon: 'ramen_dining' },
  beverage: { label: 'Minuman Segar', badgeClass: 'bg-blue-100 text-blue-800 border-blue-200', icon: 'local_cafe' },
  topping: { label: 'Topping Tambahan', badgeClass: 'bg-amber-100 text-amber-800 border-amber-200', icon: 'add_circle' },
  package: { label: 'Paket Hemat', badgeClass: 'bg-purple-100 text-purple-800 border-purple-200', icon: 'inventory_2' },
  snack: { label: 'Camilan / Snack', badgeClass: 'bg-orange-100 text-orange-800 border-orange-200', icon: 'fastfood' },
  other: { label: 'Menu Lainnya', badgeClass: 'bg-slate-100 text-slate-800 border-slate-200', icon: 'more_horiz' }
};

export const PAYMENT_METHOD_MAP: Record<PaymentMethod, EnumMeta> = {
  cash: { label: 'Tunai', badgeClass: 'bg-emerald-100 text-emerald-800 border-emerald-200', icon: 'payments' },
  qris: { label: 'QRIS Statis', badgeClass: 'bg-blue-100 text-blue-800 border-blue-200', icon: 'qr_code_2' },
  bank_transfer: { label: 'Transfer Bank', badgeClass: 'bg-purple-100 text-purple-800 border-purple-200', icon: 'account_balance' }
};

export const ORDER_STATUS_MAP: Record<OrderStatus, EnumMeta> = {
  completed: { label: 'Selesai', badgeClass: 'bg-emerald-100 text-emerald-800 border-emerald-200', icon: 'check_circle' },
  cancelled: { label: 'Dibatalkan', badgeClass: 'bg-red-100 text-red-800 border-red-200', icon: 'cancel' },
  pending: { label: 'Menunggu', badgeClass: 'bg-amber-100 text-amber-800 border-amber-200', icon: 'schedule' }
};

export const OPNAME_REASON_MAP: Record<OpnameReason, EnumMeta> = {
  daily_routine: { label: 'Rutin Harian', badgeClass: 'bg-blue-100 text-blue-800 border-blue-200', icon: 'event_repeat' },
  damaged_goods: { label: 'Bahan Rusak / Basi', badgeClass: 'bg-orange-100 text-orange-800 border-orange-200', icon: 'broken_image' },
  spilled_wasted: { label: 'Tumpah / Terbuang', badgeClass: 'bg-red-100 text-red-800 border-red-200', icon: 'delete' },
  unrecorded_discrepancy: { label: 'Selisih Tak Tercatat', badgeClass: 'bg-purple-100 text-purple-800 border-purple-200', icon: 'help_outline' }
};

export const CASHFLOW_TYPE_MAP: Record<CashflowType, EnumMeta> = {
  income: { label: 'Pemasukan Lain', badgeClass: 'bg-emerald-100 text-emerald-800 border-emerald-200', icon: 'arrow_downward' },
  expense: { label: 'Pengeluaran Operasional', badgeClass: 'bg-red-100 text-red-800 border-red-200', icon: 'arrow_upward' }
};

export const CASHFLOW_CATEGORY_MAP: Record<CashflowCategory, EnumMeta> = {
  raw_material_purchase: { label: 'Belanja Bahan & Sayur', badgeClass: 'bg-amber-100 text-amber-800 border-amber-200', icon: 'shopping_cart' },
  operational_utilities: { label: 'Operasional / Gas / Listrik / Es', badgeClass: 'bg-blue-100 text-blue-800 border-blue-200', icon: 'bolt' },
  staff_meal_salary: { label: 'Gaji / Uang Makan Kru', badgeClass: 'bg-purple-100 text-purple-800 border-purple-200', icon: 'group' },
  other_income: { label: 'Pemasukan Lain-lain', badgeClass: 'bg-emerald-100 text-emerald-800 border-emerald-200', icon: 'paid' },
  other_expense: { label: 'Pengeluaran Tak Terduga', badgeClass: 'bg-slate-100 text-slate-800 border-slate-200', icon: 'receipt_long' }
};
