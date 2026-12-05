import type { AppUserRole, PaymentMethod } from '$lib/shared/types';
export type { AppUserRole, PaymentMethod };

export interface PosUser {
  id: string;
  username: string;
  pin: string;
  name: string;
  roles: AppUserRole[];
  shift: string;
  status: string;
}

export interface LoyaltyTier {
  id: string;
  name: string;
  icon: string;
  minVisits: number;
  discount: number;
  perk: string;
  color?: string;
}

export interface InventoryItem {
  id: string;
  name: string;
  unit: string;
  stock: number;
  minStock: number;
  usagePerPortion: string;
  category: string;
  status: 'Aman' | 'Menipis' | 'Kritis';
}

export interface MenuIngredientDeduction {
  id: string;
  qty: number;
}

export interface MenuItem {
  id: string;
  name: string;
  category: 'mie' | 'nasi' | 'minuman';
  price: number;
  desc: string;
  stockBahan: MenuIngredientDeduction[];
  icon: string;
  isPopular?: boolean;
  status: 'available' | 'sold_out';
}

export interface StoreProfile {
  name: string;
  address: string;
  phone: string;
  footerMessage: string;
}

export const SEED_STORE_PROFILE: StoreProfile = {
  name: 'Warmindo JOSS',
  address: 'Jl. Selera Nusantara No. 88, Kota',
  phone: '0812-3456-7890',
  footerMessage: 'Terima Kasih Atas Kunjungan Anda! • Selamat Menikmati 🍜'
};

export interface CustomerMember {
  id: string;
  name: string;
  phone: string;
  tierId: string;
  visits: number;
  totalSpend: number;
}

export interface MasterShift {
  id: string;
  name: string;
  start: string;
  end: string;
  totalHours: string;
}

export type WeeklyRosterData = Record<string, Record<string, string[]>>;

export interface KitchenQueueItemDetail {
  name: string;
  qty: number;
  spiceLevel: string;
  toppings: string[];
  note: string;
  done: boolean;
}

export interface KitchenQueueTicket {
  id: string;
  invoice: string;
  customerName: string;
  orderTime: string;
  elapsedMinutes: number;
  status: 'waiting' | 'cooking' | 'ready';
  items: KitchenQueueItemDetail[];
}

export interface OpnameLog {
  date: string;
  name: string;
  sysStock: string;
  phyStock: string;
  diff: string;
  reason: string;
}

export interface CashflowEntry {
  time: string;
  type: 'Pemasukan' | 'Pengeluaran';
  category: string;
  desc: string;
  cashierId: string;
  cashierName: string;
  shift: string;
  amount: number;
}

export interface TransactionRecord {
  invoice: string;
  time: string;
  customerName: string;
  items: string;
  method: PaymentMethod;
  total: number;
  cashierId: string;
  cashierName: string;
  shift: string;
}

export interface CartItem {
  cartId: number;
  itemId: string;
  name: string;
  basePrice: number;
  unitPrice: number;
  qty: number;
  customized: boolean;
  toppings: string[];
  spiceLevel: string;
  note: string;
  stockDeductions: MenuIngredientDeduction[];
  extraDeductions?: { name: string; qty: number }[];
}

// SEED CONSTANTS
export const SEED_USERS: PosUser[] = [
  { id: 'U01', username: 'superowner', pin: '051202', name: 'Rizzzdev', roles: ['owner', 'cashier', 'cooker'], shift: 'Semua Shift', status: 'Aktif' },
  { id: 'U02', username: 'kasir1', pin: '1234', name: 'Budi Santoso', roles: ['cashier', 'cooker'], shift: 'Shift 1 (Pagi 08:00 - 16:00)', status: 'Aktif' },
  { id: 'U03', username: 'kasir2', pin: '1234', name: 'Siti Rahma', roles: ['cashier'], shift: 'Shift 2 (Malam 16:00 - 24:00)', status: 'Aktif' },
  { id: 'U04', username: 'cooker1', pin: '1234', name: 'Kang Asep', roles: ['cooker'], shift: 'Shift 1 (Pagi 08:00 - 16:00)', status: 'Aktif' }
];

export const SEED_LOYALTY_TIERS: LoyaltyTier[] = [
  { id: 'T01', name: 'Bronze Member', icon: 'military_tech', minVisits: 1, discount: 0, perk: 'Stempel Poin Transaksi Standar', color: 'amber' },
  { id: 'T02', name: 'Silver Member', icon: 'workspace_premium', minVisits: 5, discount: 5, perk: 'Diskon 5% + Hadiah Minuman', color: 'slate' },
  { id: 'T03', name: 'Gold VIP Member', icon: 'diamond', minVisits: 10, discount: 10, perk: 'Diskon 10% + Bebas 1 Topping', color: 'yellow' }
];

export const SEED_INVENTORY: InventoryItem[] = [
  { id: 'B01', name: 'Indomie Goreng (Bks)', unit: 'bks', stock: 65, minStock: 20, usagePerPortion: '1 bks/porsi', category: 'Mie Instan', status: 'Aman' },
  { id: 'B02', name: 'Indomie Kari Ayam (Bks)', unit: 'bks', stock: 42, minStock: 15, usagePerPortion: '1 bks/porsi', category: 'Mie Instan', status: 'Aman' },
  { id: 'B03', name: 'Indomie Soto Mie (Bks)', unit: 'bks', stock: 35, minStock: 15, usagePerPortion: '1 bks/porsi', category: 'Mie Instan', status: 'Aman' },
  { id: 'B04', name: 'Telur Ayam Segar', unit: 'butir', stock: 6, minStock: 10, usagePerPortion: '1 butir/porsi', category: 'Topping Pokok', status: 'Kritis' },
  { id: 'B05', name: 'Kornet Sapi Olahan', unit: 'gram', stock: 340, minStock: 150, usagePerPortion: '30 gram/porsi', category: 'Topping Daging', status: 'Aman' },
  { id: 'B06', name: 'Cabai Rawit Ulek', unit: 'gram', stock: 280, minStock: 100, usagePerPortion: '10g - 30g/level', category: 'Bumbu Pedas', status: 'Aman' },
  { id: 'B07', name: 'Keju Cheddar Blok', unit: 'gram', stock: 90, minStock: 150, usagePerPortion: '25 gram/porsi', category: 'Topping Keju', status: 'Kritis' },
  { id: 'B08', name: 'Sawi Hijau Segar', unit: 'gram', stock: 750, minStock: 300, usagePerPortion: '40 gram/porsi', category: 'Sayuran', status: 'Aman' },
  { id: 'B09', name: 'Beras Putih Pulen', unit: 'porsi', stock: 50, minStock: 15, usagePerPortion: '1 porsi/piring', category: 'Bahan Pokok', status: 'Aman' }
];

export const SEED_MENUS: MenuItem[] = [
  { id: 'M01', name: 'Indomie Goreng Original', category: 'mie', price: 10000, desc: 'Bumbu khas gurih bawang goreng renyah.', stockBahan: [{ id: 'B01', qty: 1 }], icon: 'ramen_dining', isPopular: true, status: 'available' },
  { id: 'M02', name: 'Indomie Goreng Jumbo', category: 'mie', price: 15000, desc: 'Porsi dobel 2 bungkus mie goreng.', stockBahan: [{ id: 'B01', qty: 2 }], icon: 'ramen_dining', isPopular: true, status: 'available' },
  { id: 'M03', name: 'Indomie Kuah Kari Ayam', category: 'mie', price: 11000, desc: 'Kuah kari kental gurih khas rempah.', stockBahan: [{ id: 'B02', qty: 1 }, { id: 'B08', qty: 30 }], icon: 'ramen_dining', status: 'available' },
  { id: 'M04', name: 'Indomie Kuah Soto Mie', category: 'mie', price: 11000, desc: 'Kuah soto segar aroma jeruk nipis & sawi.', stockBahan: [{ id: 'B03', qty: 1 }, { id: 'B08', qty: 30 }], icon: 'ramen_dining', status: 'available' },
  { id: 'M05', name: 'Mie Nyemek Pedas Spesial', category: 'mie', price: 14000, desc: 'Kuah nyemek kental bumbu racik istimewa.', stockBahan: [{ id: 'B01', qty: 1 }, { id: 'B04', qty: 1 }, { id: 'B08', qty: 40 }], icon: 'skillet', isPopular: true, status: 'available' },
  { id: 'M06', name: 'Nasi Telur Kornet Spesial', category: 'nasi', price: 16000, desc: 'Nasi hangat + telur ceplok + kornet sapi gurih.', stockBahan: [{ id: 'B09', qty: 1 }, { id: 'B04', qty: 1 }, { id: 'B05', qty: 30 }], icon: 'lunch_dining', status: 'available' },
  { id: 'M07', name: 'Nasi Omelet Keju', category: 'nasi', price: 15000, desc: 'Nasi hangat dengan omelet telur bertabur keju.', stockBahan: [{ id: 'B09', qty: 1 }, { id: 'B04', qty: 1 }, { id: 'B07', qty: 25 }], icon: 'lunch_dining', status: 'available' },
  { id: 'M08', name: 'Es Teh Manis Jumbo', category: 'minuman', price: 4000, desc: 'Teh melati wangi dingin segar.', stockBahan: [], icon: 'local_bar', status: 'available' },
  { id: 'M09', name: 'Es Jeruk Peras Segar', category: 'minuman', price: 6000, desc: 'Jeruk peras murni asam manis.', stockBahan: [], icon: 'local_bar', status: 'available' },
  { id: 'M10', name: 'Kopi Joss Arang', category: 'minuman', price: 5000, desc: 'Kopi hitam tubruk khas arang membara.', stockBahan: [], icon: 'local_cafe', status: 'available' },
  { id: 'M11', name: 'Nutrisari Dingin', category: 'minuman', price: 4000, desc: 'Pilihan rasa Jeruk Florida / Blewah.', stockBahan: [], icon: 'local_bar', status: 'available' }
];

export const SEED_CUSTOMERS: CustomerMember[] = [
  { id: 'C01', name: 'Kak Dito Pratama', phone: '081234567890', tierId: 'T03', visits: 12, totalSpend: 285000 },
  { id: 'C02', name: 'Mbak Rina Wati', phone: '085712345678', tierId: 'T02', visits: 6, totalSpend: 110000 },
  { id: 'C03', name: 'Mas Dimas Aditya', phone: '089612345678', tierId: 'T01', visits: 2, totalSpend: 35000 }
];

export const SEED_SHIFTS: MasterShift[] = [
  { id: 'S01', name: 'Shift 1 (Pagi)', start: '08:00', end: '16:00', totalHours: '8 Jam' },
  { id: 'S02', name: 'Shift 2 (Malam)', start: '16:00', end: '24:00', totalHours: '8 Jam' },
  { id: 'S03', name: 'Shift 3 (Subuh / Midnight)', start: '00:00', end: '08:00', totalHours: '8 Jam' }
];

export const SEED_WEEKLY_ROSTER: WeeklyRosterData = {
  'S01': { 'Senin': ['U02', 'U04'], 'Selasa': ['U02', 'U04'], 'Rabu': ['U02', 'U04'], 'Kamis': ['U02', 'U04'], 'Jumat': ['U02', 'U04'], 'Sabtu': ['U02', 'U03'], 'Minggu': ['U01'] },
  'S02': { 'Senin': ['U03'], 'Selasa': ['U03'], 'Rabu': ['U03'], 'Kamis': ['U03'], 'Jumat': ['U03', 'U04'], 'Sabtu': ['U04', 'U03'], 'Minggu': ['U02'] },
  'S03': { 'Senin': [], 'Selasa': [], 'Rabu': [], 'Kamis': [], 'Jumat': ['U02'], 'Sabtu': ['U04'], 'Minggu': [] }
};

export const SEED_KITCHEN_QUEUE: KitchenQueueTicket[] = [
  {
    id: 'KQ01',
    invoice: 'WM-0829-013',
    customerName: 'Kak Dito Pratama',
    orderTime: '21:35',
    elapsedMinutes: 11,
    status: 'cooking',
    items: [
      { name: 'Indomie Goreng Original', qty: 2, spiceLevel: 'Lv 2 (20g)', toppings: ['Telur Ayam (+1 butir)'], note: 'Mie setengah matang', done: true },
      { name: 'Es Teh Manis Jumbo', qty: 1, spiceLevel: '', toppings: [], note: 'Es sedikit', done: false }
    ]
  },
  {
    id: 'KQ02',
    invoice: 'WM-0829-014',
    customerName: 'Mbak Rina Wati',
    orderTime: '21:42',
    elapsedMinutes: 4,
    status: 'waiting',
    items: [
      { name: 'Mie Nyemek Pedas Spesial', qty: 1, spiceLevel: 'Lv 3 (30g)', toppings: ['Keju Cheddar (+25g)', 'Kornet Sapi (+30g)'], note: 'Kuah kental ekstra pedas', done: false },
      { name: 'Es Jeruk Peras Segar', qty: 1, spiceLevel: '', toppings: [], note: '', done: false }
    ]
  }
];

export const SEED_OPNAME_LOGS: OpnameLog[] = [
  { date: '29/08/2026 15:30', name: 'Keju Cheddar Blok', sysStock: '115 gram', phyStock: '90 gram', diff: '-25 gram', reason: 'Tumpah/Terbuang saat parut' },
  { date: '29/08/2026 09:00', name: 'Telur Ayam Segar', sysStock: '12 butir', phyStock: '6 butir', diff: '-6 butir', reason: 'Bahan Rusak (Retak saat antar)' }
];

export const SEED_CASHFLOW: CashflowEntry[] = [
  { time: '29/08 21:40', type: 'Pemasukan', category: 'Penjualan Kasir', desc: 'Akumulasi Nota Kasir Shift 2', cashierId: 'U03', cashierName: 'Siti Rahma', shift: 'Shift 2 (Malam 16:00 - 24:00)', amount: 412000 },
  { time: '29/08 17:15', type: 'Pengeluaran', category: 'Operasional / Gas / Listrik', desc: 'Isi Ulang Gas Elpiji 3kg', cashierId: 'U03', cashierName: 'Siti Rahma', shift: 'Shift 2 (Malam 16:00 - 24:00)', amount: 48000 },
  { time: '29/08 15:50', type: 'Pemasukan', category: 'Penjualan Kasir', desc: 'Akumulasi Nota Kasir Shift 1', cashierId: 'U02', cashierName: 'Budi Santoso', shift: 'Shift 1 (Pagi 08:00 - 16:00)', amount: 430000 },
  { time: '29/08 14:20', type: 'Pengeluaran', category: 'Belanja Bahan Baku', desc: 'Beli Sayur Sawi & Cabai di Pasar', cashierId: 'U02', cashierName: 'Budi Santoso', shift: 'Shift 1 (Pagi 08:00 - 16:00)', amount: 92000 }
];

export const SEED_TRANSACTIONS: TransactionRecord[] = [
  { invoice: 'WM-0829-013', time: '29/08 21:35', customerName: 'Kak Dito Pratama', items: '2x Indomie Goreng + Telur, 1x Es Teh', method: 'QRIS', total: 32000, cashierId: 'U03', cashierName: 'Siti Rahma', shift: 'Shift 2 (Malam 16:00 - 24:00)' },
  { invoice: 'WM-0829-012', time: '29/08 21:10', customerName: 'Umum', items: '1x Mie Nyemek Lv3 + Kornet, 1x Es Jeruk', method: 'Tunai', total: 25000, cashierId: 'U03', cashierName: 'Siti Rahma', shift: 'Shift 2 (Malam 16:00 - 24:00)' },
  { invoice: 'WM-0829-011', time: '29/08 15:20', customerName: 'Mbak Rina Wati', items: '3x Indomie Kuah Kari + Keju', method: 'QRIS', total: 45000, cashierId: 'U02', cashierName: 'Budi Santoso', shift: 'Shift 1 (Pagi 08:00 - 16:00)' },
  { invoice: 'WM-0829-010', time: '29/08 14:15', customerName: 'Mas Dimas Aditya', items: '1x Nasi Telur Kornet, 1x Nutrisari', method: 'Tunai', total: 20000, cashierId: 'U02', cashierName: 'Budi Santoso', shift: 'Shift 1 (Pagi 08:00 - 16:00)' }
];
