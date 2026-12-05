import { database } from '$lib/adapters/db';
import type { DatabasePort } from '$lib/core/ports/database.port';
import type {
  PosUser,
  LoyaltyTier,
  InventoryItem,
  MenuItem,
  CustomerMember,
  MasterShift,
  WeeklyRosterData,
  KitchenQueueTicket,
  OpnameLog,
  CashflowEntry,
  TransactionRecord,
  StoreProfile
} from './pos-db.types';

// Re-export stable types and seed data that UI still references
export type {
  PosUser,
  LoyaltyTier,
  InventoryItem,
  MenuItem,
  CustomerMember,
  MasterShift,
  WeeklyRosterData,
  KitchenQueueTicket,
  OpnameLog,
  CashflowEntry,
  TransactionRecord,
  StoreProfile
};
export { SEED_LOYALTY_TIERS, SEED_STORE_PROFILE } from './pos-db.types';

// ────────────────────────────────────────────────────────────────────────────
// Mapping helpers: domain entities → legacy PosDb types for UI compatibility
// ────────────────────────────────────────────────────────────────────────────

function mapUserToPosUser(u: { id: string; username: string; fullName: string; role: string; currentShift: string; isActive: boolean }): PosUser {
  const roles = u.role === 'owner' ? (['owner', 'cashier', 'cooker'] as const)
    : u.role === 'cook' ? (['cooker'] as const)
    : (['cashier'] as const);
  return {
    id: u.id,
    username: u.username,
    pin: '',
    name: u.fullName,
    roles: [...roles],
    shift: u.currentShift ?? '',
    status: u.isActive ? 'Aktif' : 'Nonaktif'
  };
}

function mapIngredientToInventory(item: { id: string; name: string; unit: string; currentStock: number; minimumStockThreshold: number; category: string }): InventoryItem {
  const stock = item.currentStock;
  const minStock = item.minimumStockThreshold;
  let status: 'Aman' | 'Menipis' | 'Kritis' = 'Aman';
  if (stock <= 0) status = 'Kritis';
  else if (stock <= minStock) status = 'Menipis';
  return { id: item.id, name: item.name, unit: item.unit, stock, minStock, usagePerPortion: '', category: item.category, status };
}

function mapMenuItem(item: { id: string; name: string; category: string; basePrice: number; description?: string; recipe?: { ingredientId: string; quantityRequired: number }[]; isAvailable: boolean }): MenuItem {
  return {
    id: item.id,
    name: item.name,
    category: (item.category === 'beverage' ? 'minuman' : item.category === 'noodle' ? 'mie' : 'nasi') as MenuItem['category'],
    price: item.basePrice,
    desc: item.description ?? '',
    stockBahan: (item.recipe ?? []).map((r) => ({ id: r.ingredientId, qty: r.quantityRequired })),
    icon: 'ramen_dining',
    isPopular: false,
    status: item.isAvailable ? 'available' : 'sold_out'
  };
}

function mapCustomerToMember(c: { id: string; name: string; phoneNumber: string; tierId: string; totalVisits: number; totalSpent: number }): CustomerMember {
  return { id: c.id, name: c.name, phone: c.phoneNumber, tierId: c.tierId, visits: c.totalVisits, totalSpend: c.totalSpent };
}

function mapShift(s: { id: string; name: string; startTime?: string; endTime?: string; totalHours?: string; start?: string; end?: string }): MasterShift {
  return {
    id: s.id,
    name: s.name,
    start: s.startTime ?? s.start ?? '',
    end: s.endTime ?? s.end ?? '',
    totalHours: s.totalHours ?? ''
  };
}

function mapOrderToTransaction(o: { invoiceNumber: string; createdAt: string | Date; customerName?: string | null; items?: { quantity: number; menuItemName: string }[]; paymentMethod: string; totalAmount: number; cashierId: string; cashierName: string; shift: string }): TransactionRecord {
  const items = o.items ?? [];
  const itemStr = items.map((i) => `${i.quantity}x ${i.menuItemName}`).join(', ');
  const methodMap: Record<string, string> = { cash: 'Tunai', qris: 'QRIS', bank_transfer: 'Transfer' };
  return {
    invoice: o.invoiceNumber,
    time: new Date(o.createdAt).toLocaleDateString('id-ID', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }),
    customerName: o.customerName ?? 'Umum',
    items: itemStr,
    method: (methodMap[o.paymentMethod] ?? 'Tunai') as TransactionRecord['method'],
    total: o.totalAmount,
    cashierId: o.cashierId,
    cashierName: o.cashierName,
    shift: o.shift
  };
}

function mapCashflowEntry(e: { createdAt: string | Date; type: string; category: string; description: string; cashierId: string; cashierName: string; shift: string; amount: number }): CashflowEntry {
  const methodMap: Record<string, string> = { income: 'Pemasukan', expense: 'Pengeluaran' };
  return {
    time: e.createdAt ? new Date(e.createdAt).toLocaleDateString('id-ID') : '',
    type: (methodMap[e.type] ?? 'Pemasukan') as CashflowEntry['type'],
    category: e.category ?? '',
    desc: e.description ?? '',
    cashierId: e.cashierId ?? '',
    cashierName: e.cashierName ?? '',
    shift: e.shift ?? '',
    amount: e.amount ?? 0
  };
}

// ────────────────────────────────────────────────────────────────────────────
// PosDatabase Store — uses DatabasePort adapter for all operations
// ────────────────────────────────────────────────────────────────────────────

class PosDatabase {
  private db: DatabasePort = database;

  storeProfile = $state<StoreProfile>({ name: 'Warmindo JOSS', address: '', phone: '', footerMessage: '' });
  users = $state<PosUser[]>([]);
  loyaltyTiers = $state<LoyaltyTier[]>([]);
  inventory = $state<InventoryItem[]>([]);
  menus = $state<MenuItem[]>([]);
  customers = $state<CustomerMember[]>([]);
  shifts = $state<MasterShift[]>([]);
  weeklyRoster = $state<WeeklyRosterData>({});
  kitchenQueue = $state<KitchenQueueTicket[]>([]);
  opnameLogs = $state<OpnameLog[]>([]);
  cashflow = $state<CashflowEntry[]>([]);
  transactions = $state<TransactionRecord[]>([]);
  isLoaded = $state<boolean>(false);

  constructor() {
    if (typeof window !== 'undefined') {
      this.initDatabase();
    }
  }

  async initDatabase(): Promise<void> {
    try {
      const [users, ingredients, menuItems, customersData, shiftsResult, roster, orders, cashflows, profile] = await Promise.allSettled([
        this.db.users.findAll(true),
        this.db.ingredients.findAll(),
        this.db.menuItems.findAllWithRecipes(),
        this.db.customers.findAllCustomers(),
        this.db.shifts.findAllShifts(),
        this.db.shifts.getRoster(),
        this.db.orders.findPaginated({ pageSize: 50 }),
        this.db.cashflows.findPaginated({ pageSize: 50 }),
        this.db.storeProfile.get()
      ]);

      if (users.status === 'fulfilled') this.users = users.value.map(mapUserToPosUser);
      if (ingredients.status === 'fulfilled') this.inventory = ingredients.value.map(mapIngredientToInventory);
      if (menuItems.status === 'fulfilled') this.menus = menuItems.value.map(mapMenuItem);
      if (customersData.status === 'fulfilled') this.customers = customersData.value.map(mapCustomerToMember);
      if (shiftsResult.status === 'fulfilled') this.shifts = shiftsResult.value.map(mapShift);
      if (roster.status === 'fulfilled') this.weeklyRoster = roster.value ?? {};
      if (orders.status === 'fulfilled') this.transactions = orders.value.items.map(mapOrderToTransaction);
      if (cashflows.status === 'fulfilled') this.cashflow = cashflows.value.items.map(mapCashflowEntry);
      if (profile.status === 'fulfilled' && profile.value) {
        this.storeProfile = { name: profile.value.name, address: profile.value.address, phone: profile.value.phone, footerMessage: profile.value.footerMessage };
      }
    } catch (error) {
      console.error('[posDb] Failed to initialize from adapter', error);
    } finally {
      this.isLoaded = true;
    }
  }

  // ── Users ──────────────────────────────────────────────────────────────

  async addUser(input: { username: string; fullName: string; pin: string; role: 'owner' | 'cashier' | 'cook'; currentShift: string }): Promise<PosUser | null> {
    try {
      const created = await this.db.users.create({ username: input.username, fullName: input.fullName, pin: input.pin, role: input.role, currentShift: input.currentShift as never });
      const posUser = mapUserToPosUser(created);
      this.users = [...this.users, posUser];
      return posUser;
    } catch (e) { console.error('[posDb] addUser', e); return null; }
  }

  async updateUser(id: string, input: { fullName?: string; pin?: string; role?: 'owner' | 'cashier' | 'cook'; currentShift?: string; isActive?: boolean }): Promise<PosUser | null> {
    try {
      const updated = await this.db.users.update(id, input as never);
      if (!updated) return null;
      const posUser = mapUserToPosUser(updated);
      this.users = this.users.map((u) => u.id === id ? posUser : u);
      return posUser;
    } catch (e) { console.error('[posDb] updateUser', e); return null; }
  }

  async deleteUser(id: string): Promise<boolean> {
    try {
      const ok = await this.db.users.softDelete(id);
      if (ok) this.users = this.users.filter((u) => u.id !== id);
      return ok;
    } catch (e) { console.error('[posDb] deleteUser', e); return false; }
  }

  async reloadUsers(): Promise<void> {
    try {
      const users = await this.db.users.findAll(true);
      this.users = users.map(mapUserToPosUser);
    } catch (e) { console.error('[posDb] reloadUsers', e); }
  }

  // ── Store Profile ──────────────────────────────────────────────────────

  async updateStoreProfile(input: { name?: string; address?: string; phone?: string; footerMessage?: string }): Promise<void> {
    try {
      const updated = await this.db.storeProfile.upsert(input);
      this.storeProfile = { name: updated.name, address: updated.address, phone: updated.phone, footerMessage: updated.footerMessage };
    } catch (e) { console.error('[posDb] updateStoreProfile', e); }
  }

  // ── Menu Items ─────────────────────────────────────────────────────────

  async addMenuItem(input: { name: string; category: string; basePrice: number; description: string; isAvailable: boolean; recipeItems: { ingredientId: string; quantityRequired: number }[] }): Promise<MenuItem | null> {
    try {
      const created = await this.db.menuItems.create(input as never);
      const mapped = mapMenuItem(created as never);
      this.menus = [...this.menus, mapped];
      return mapped;
    } catch (e) { console.error('[posDb] addMenuItem', e); return null; }
  }

  async updateMenuItem(id: string, input: Record<string, unknown>): Promise<void> {
    try {
      await this.db.menuItems.update(id, input as never);
      const items = await this.db.menuItems.findAllWithRecipes();
      this.menus = items.map(mapMenuItem);
    } catch (e) { console.error('[posDb] updateMenuItem', e); }
  }

  async deleteMenuItem(id: string): Promise<void> {
    try {
      await this.db.menuItems.softDelete(id);
      this.menus = this.menus.filter((m) => m.id !== id);
    } catch (e) { console.error('[posDb] deleteMenuItem', e); }
  }

  // ── Ingredients ────────────────────────────────────────────────────────

  async addIngredient(input: { name: string; unit: string; currentStock: number; minimumStockThreshold: number; category: string }): Promise<InventoryItem | null> {
    try {
      const created = await this.db.ingredients.create(input as never);
      const mapped = mapIngredientToInventory(created as never);
      this.inventory = [...this.inventory, mapped];
      return mapped;
    } catch (e) { console.error('[posDb] addIngredient', e); return null; }
  }

  async updateIngredient(id: string, input: Record<string, unknown>): Promise<void> {
    try {
      await this.db.ingredients.update(id, input as never);
      const items = await this.db.ingredients.findAll();
      this.inventory = items.map(mapIngredientToInventory);
    } catch (e) { console.error('[posDb] updateIngredient', e); }
  }

  async adjustIngredientStock(id: string, delta: number): Promise<void> {
    try {
      await this.db.ingredients.adjustStock(id, delta);
      const items = await this.db.ingredients.findAll();
      this.inventory = items.map(mapIngredientToInventory);
    } catch (e) { console.error('[posDb] adjustIngredientStock', e); }
  }

  async deleteIngredient(id: string): Promise<void> {
    try {
      await this.db.ingredients.softDelete(id);
      this.inventory = this.inventory.filter((i) => i.id !== id);
    } catch (e) { console.error('[posDb] deleteIngredient', e); }
  }

  // ── Customers ──────────────────────────────────────────────────────────

  async addCustomer(input: { name: string; phoneNumber: string; tierId?: string }): Promise<CustomerMember | null> {
    try {
      const created = await this.db.customers.createCustomer(input as never);
      const mapped = mapCustomerToMember(created as never);
      this.customers = [...this.customers, mapped];
      return mapped;
    } catch (e) { console.error('[posDb] addCustomer', e); return null; }
  }

  async updateCustomer(id: string, input: Record<string, unknown>): Promise<void> {
    try {
      await this.db.customers.updateCustomer(id, input as never);
      const items = await this.db.customers.findAllCustomers();
      this.customers = items.map(mapCustomerToMember);
    } catch (e) { console.error('[posDb] updateCustomer', e); }
  }

  async deleteCustomer(id: string): Promise<void> {
    try {
      await this.db.customers.softDeleteCustomer(id);
      this.customers = this.customers.filter((c) => c.id !== id);
    } catch (e) { console.error('[posDb] deleteCustomer', e); }
  }

  // ── Cashflows ──────────────────────────────────────────────────────────

  async addCashflow(input: { type: 'income' | 'expense'; category: string; amount: number; description: string; cashierId: string; cashierName: string; shift: string }): Promise<CashflowEntry | null> {
    try {
      const created = await this.db.cashflows.create(input as never);
      const mapped = mapCashflowEntry(created as never);
      this.cashflow = [mapped, ...this.cashflow];
      return mapped;
    } catch (e) { console.error('[posDb] addCashflow', e); return null; }
  }

  async reloadCashflow(): Promise<void> {
    try {
      const result = await this.db.cashflows.findPaginated({ pageSize: 50 });
      this.cashflow = result.items.map(mapCashflowEntry);
    } catch (e) { console.error('[posDb] reloadCashflow', e); }
  }

  // ── Orders / Transactions ──────────────────────────────────────────────

  async reloadTransactions(): Promise<void> {
    try {
      const result = await this.db.orders.findPaginated({ pageSize: 50 });
      this.transactions = result.items.map(mapOrderToTransaction);
    } catch (e) { console.error('[posDb] reloadTransactions', e); }
  }

  // ── Shifts / Roster ────────────────────────────────────────────────────

  async addShift(input: { name: string; startTime: string; endTime: string; totalHours: string }): Promise<void> {
    try {
      await this.db.shifts.createShift(input);
      this.shifts = (await this.db.shifts.findAllShifts()).map(mapShift);
    } catch (e) { console.error('[posDb] addShift', e); }
  }

  async updateRoster(shiftId: string, dayOfWeek: string, userIds: string[]): Promise<void> {
    try {
      await this.db.shifts.setRosterEntry(shiftId, dayOfWeek, userIds);
      this.weeklyRoster = await this.db.shifts.getRoster();
    } catch (e) { console.error('[posDb] updateRoster', e); }
  }

  // ── Kitchen Queue ──────────────────────────────────────────────────────

  async reloadKitchenQueue(): Promise<void> {
    try {
      const tickets = await this.db.kitchenQueue.findAll();
      this.kitchenQueue = tickets.map((t) => ({
        id: t.id,
        invoice: t.invoice,
        customerName: t.customerName,
        orderTime: t.orderTime,
        elapsedMinutes: t.elapsedMinutes,
        status: t.status as KitchenQueueTicket['status'],
        items: []
      }));
    } catch (e) { console.error('[posDb] reloadKitchenQueue', e); }
  }

  async updateKdsStatus(id: string, status: 'waiting' | 'cooking' | 'ready'): Promise<void> {
    try {
      await this.db.kitchenQueue.updateTicketStatus(id, status);
      await this.reloadKitchenQueue();
    } catch (e) { console.error('[posDb] updateKdsStatus', e); }
  }

  // ── Stock Opname ───────────────────────────────────────────────────────

  async addOpnameLog(entry: OpnameLog): Promise<void> {
    this.opnameLogs = [entry, ...this.opnameLogs];
  }

  // ── Helpers ────────────────────────────────────────────────────────────

  // ── Refresh methods (called after external API writes) ─────────────────

  async refreshInventory(): Promise<void> {
    try {
      const items = await this.db.ingredients.findAll();
      this.inventory = items.map(mapIngredientToInventory);
    } catch (e) { console.error('[posDb] refreshInventory', e); }
  }

  async refreshTransactions(): Promise<void> {
    try {
      const result = await this.db.orders.findPaginated({ pageSize: 50 });
      this.transactions = result.items.map(mapOrderToTransaction);
    } catch (e) { console.error('[posDb] refreshTransactions', e); }
  }

  async refreshCashflow(): Promise<void> {
    try {
      const result = await this.db.cashflows.findPaginated({ pageSize: 50 });
      this.cashflow = result.items.map(mapCashflowEntry);
    } catch (e) { console.error('[posDb] refreshCashflow', e); }
  }

  async refreshKitchenQueue(): Promise<void> {
    await this.reloadKitchenQueue();
  }

  /** @deprecated Use specific add/update/delete methods instead */
  save(): void {
    console.warn('[posDb] save() is deprecated. Use specific add/update/delete methods that persist via the adapter.');
  }

  get lowStockItems(): InventoryItem[] {
    return this.inventory.filter((item) => item.stock <= item.minStock);
  }
}

export const posDb = new PosDatabase();
