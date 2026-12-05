import type { DatabasePort } from '$lib/core/ports/database.port';
import type { UserRepositoryPort } from '$lib/core/ports/user-repository.port';
import type { MenuItemRepositoryPort } from '$lib/core/ports/menu-item-repository.port';
import type { IngredientRepositoryPort } from '$lib/core/ports/ingredient-repository.port';
import type { CustomerRepositoryPort } from '$lib/core/ports/customer-repository.port';
import type { OrderRepositoryPort } from '$lib/core/ports/order-repository.port';
import type { CashflowRepositoryPort } from '$lib/core/ports/cashflow-repository.port';
import type { ShiftRepositoryPort } from '$lib/core/ports/shift-repository.port';
import type { StoreProfileRepositoryPort } from '$lib/core/ports/store-profile-repository.port';
import type { KitchenQueueRepositoryPort } from '$lib/core/ports/kitchen-queue-repository.port';
import type { StockOpnameRepositoryPort } from '$lib/core/ports/stock-opname-repository.port';
import type { UserEntity, CreateUserInput, UpdateUserInput } from '$lib/core/domain/user.domain';
import type { MenuItemEntity, MenuItemWithRecipe, CreateMenuItemInput, UpdateMenuItemInput } from '$lib/core/domain/menu-item.domain';
import type { MenuItemFilterParams } from '$lib/core/ports/menu-item-repository.port';
import type { RecipeItemEntity } from '$lib/core/domain/recipe.domain';
import type { IngredientEntity, CreateIngredientInput, UpdateIngredientInput } from '$lib/core/domain/ingredient.domain';
import type { IngredientFilterParams } from '$lib/core/ports/ingredient-repository.port';
import type { CustomerEntity, CreateCustomerInput, UpdateCustomerInput, LoyaltyTierEntity, CreateLoyaltyTierInput, UpdateLoyaltyTierInput } from '$lib/core/domain/customer.domain';
import type { OrderEntity, CreateOrderInput, OrderFilterParams, OrderStatus } from '$lib/core/domain/order.domain';
import type { CashflowEntity, CreateCashflowInput, CashflowFilterParams, CashflowSummary } from '$lib/core/domain/cashflow.domain';
import type { MasterShiftEntity, WeeklyRosterMap, WeeklyRosterEntry, CreateMasterShiftInput, UpdateMasterShiftInput } from '$lib/core/domain/shift.domain';
import type { StoreProfileEntity, UpdateStoreProfileInput } from '$lib/core/domain/store-profile.domain';
import type { KitchenQueueTicketEntity, KitchenQueueStatus, CreateKitchenQueueTicketInput } from '$lib/core/domain/kitchen-queue.domain';
import type { StockOpnameEntity, CreateStockOpnameInput, StockOpnameFilterParams } from '$lib/core/domain/stock-opname.domain';
import type { PaginatedResult } from '$lib/core/domain/common.domain';

// ── Lightweight fetch wrapper ────────────────────────────────────────────────

async function api<T>(url: string, init?: RequestInit): Promise<T> {
  const r = await fetch(url, init);
  if (!r.ok) throw new Error(`API ${r.status}: ${r.statusText}`);
  return r.json() as Promise<T>;
}

// ── Repositories ─────────────────────────────────────────────────────────────

class ApiUserRepo implements UserRepositoryPort {
  async findById(id: string): Promise<UserEntity | null> { return api<UserEntity | null>(`/api/users/${id}`); }
  async findByUsername(username: string): Promise<UserEntity | null> { return api<UserEntity | null>(`/api/users?username=${username}`); }
  async findAll(includeInactive?: boolean): Promise<UserEntity[]> { return api<UserEntity[]>(`/api/users?includeInactive=${includeInactive ?? false}`); }
  async create(input: CreateUserInput): Promise<UserEntity> { return api<UserEntity>('/api/users', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(input) }); }
  async update(id: string, input: UpdateUserInput): Promise<UserEntity | null> { return api<UserEntity | null>(`/api/users/${id}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(input) }); }
  async softDelete(id: string): Promise<boolean> { return api(`/api/users/${id}`, { method: 'DELETE' }).then(() => true); }
}

class ApiMenuItemRepo implements MenuItemRepositoryPort {
  async findById(id: string): Promise<MenuItemEntity | null> { return api(`/api/menu-items/${id}`); }
  async findByIdWithRecipe(id: string): Promise<MenuItemWithRecipe | null> { return api(`/api/menu-items/${id}`); }
  async findAll(f?: MenuItemFilterParams): Promise<MenuItemEntity[]> { const p = new URLSearchParams(); if (f?.category) p.set('category', f.category); if (f?.availableOnly) p.set('available', 'true'); return api(`/api/menu-items?withRecipes=false&${p}`); }
  async findAllWithRecipes(f?: MenuItemFilterParams): Promise<MenuItemWithRecipe[]> { const p = new URLSearchParams(); if (f?.category) p.set('category', f.category); if (f?.availableOnly) p.set('available', 'true'); return api(`/api/menu-items?${p}`); }
  async create(input: CreateMenuItemInput): Promise<MenuItemWithRecipe> { return api('/api/menu-items', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(input) }); }
  async update(id: string, input: UpdateMenuItemInput): Promise<MenuItemEntity | null> { return api(`/api/menu-items/${id}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(input) }); }
  async setRecipe(_menuItemId: string, _items: Array<{ ingredientId: string; quantityRequired: number }>): Promise<RecipeItemEntity[]> { return []; }
  async toggleAvailability(id: string, isAvailable: boolean): Promise<MenuItemEntity | null> { return api(`/api/menu-items/${id}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ isAvailable }) }); }
  async softDelete(id: string): Promise<boolean> { return api(`/api/menu-items/${id}`, { method: 'DELETE' }).then(() => true); }
}

class ApiIngredientRepo implements IngredientRepositoryPort {
  async findById(id: string): Promise<IngredientEntity | null> { return api(`/api/ingredients/${id}`); }
  async findByName(name: string): Promise<IngredientEntity | null> { return api(`/api/ingredients?q=${name}`); }
  async findAll(f?: IngredientFilterParams): Promise<IngredientEntity[]> { const p = new URLSearchParams(); if (f?.category) p.set('category', f.category); if (f?.status) p.set('status', f.status); if (f?.searchQuery) p.set('q', f.searchQuery); if (f?.lowStockOnly) p.set('lowStock', 'true'); return api(`/api/ingredients?${p}`); }
  async create(input: CreateIngredientInput): Promise<IngredientEntity> { return api('/api/ingredients', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(input) }); }
  async update(id: string, input: UpdateIngredientInput): Promise<IngredientEntity | null> { return api(`/api/ingredients/${id}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(input) }); }
  async adjustStock(id: string, deltaAmount: number): Promise<IngredientEntity | null> { return api(`/api/ingredients/${id}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ delta: deltaAmount }) }); }
  async setExactStock(id: string, newStock: number): Promise<IngredientEntity | null> { return api(`/api/ingredients/${id}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ stock: newStock }) }); }
  async softDelete(id: string): Promise<boolean> { return api(`/api/ingredients/${id}`, { method: 'DELETE' }).then(() => true); }
}

class ApiCustomerRepo implements CustomerRepositoryPort {
  async findCustomerById(id: string): Promise<CustomerEntity | null> { return api(`/api/customers/${id}`); }
  async findCustomerByPhone(phone: string): Promise<CustomerEntity | null> { return api(`/api/customers?q=${phone}`); }
  async findAllCustomers(q?: string): Promise<CustomerEntity[]> { return api(`/api/customers${q ? '?q=' + q : ''}`); }
  async createCustomer(input: CreateCustomerInput): Promise<CustomerEntity> { return api('/api/customers', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(input) }); }
  async updateCustomer(_id: string, _input: UpdateCustomerInput): Promise<CustomerEntity | null> { return null; }
  async recordCustomerVisit(): Promise<CustomerEntity | null> { return null; }
  async softDeleteCustomer(_id: string): Promise<boolean> { return false; }
  async findAllTiers(): Promise<LoyaltyTierEntity[]> { return []; }
  async findTierById(): Promise<LoyaltyTierEntity | null> { return null; }
  async createTier(_input: CreateLoyaltyTierInput): Promise<LoyaltyTierEntity> { return {} as LoyaltyTierEntity; }
  async updateTier(): Promise<LoyaltyTierEntity | null> { return null; }
  async deleteTier(): Promise<boolean> { return false; }
}

class ApiOrderRepo implements OrderRepositoryPort {
  async findById(id: string): Promise<OrderEntity | null> { return api(`/api/orders/${id}`); }
  async findByInvoiceNumber(inv: string): Promise<OrderEntity | null> { return api(`/api/orders?q=${inv}`); }
  async findPaginated(f?: OrderFilterParams): Promise<PaginatedResult<OrderEntity>> { const p = new URLSearchParams(); if (f?.page) p.set('page', String(f.page)); if (f?.pageSize) p.set('limit', String(f.pageSize)); if (f?.cashierId) p.set('cashierId', f.cashierId); if (f?.status) p.set('status', f.status); return api(`/api/orders?${p}`); }
  async create(input: CreateOrderInput): Promise<OrderEntity> { return api('/api/orders', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(input) }); }
  async updateStatus(_id: string, _status: OrderStatus): Promise<OrderEntity | null> { return null; }
  async getDailySalesSummary(): Promise<{ date: string; totalOrders: number; totalRevenue: number; totalDiscount: number; cashRevenue: number; qrisRevenue: number; transferRevenue: number }> { return { date: '', totalOrders: 0, totalRevenue: 0, totalDiscount: 0, cashRevenue: 0, qrisRevenue: 0, transferRevenue: 0 }; }
  async getNextInvoiceNumber(): Promise<string> { return ''; }
  async softDelete(): Promise<boolean> { return false; }
}

class ApiCashflowRepo implements CashflowRepositoryPort {
  async findById(id: string): Promise<CashflowEntity | null> { return api(`/api/cashflows/${id}`); }
  async findPaginated(f?: CashflowFilterParams): Promise<PaginatedResult<CashflowEntity>> { const p = new URLSearchParams(); if (f?.page) p.set('page', String(f.page)); if (f?.pageSize) p.set('limit', String(f.pageSize)); if (f?.type) p.set('type', f.type); if (f?.cashierId) p.set('cashierId', f.cashierId); return api(`/api/cashflows?${p}`); }
  async create(input: CreateCashflowInput): Promise<CashflowEntity> { return api('/api/cashflows', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(input) }); }
  async getSummary(): Promise<CashflowSummary> { return { totalIncome: 0, totalExpense: 0, netCash: 0, periodStart: new Date(), periodEnd: new Date() }; }
  async softDelete(): Promise<boolean> { return false; }
}

class ApiShiftRepo implements ShiftRepositoryPort {
  async findAllShifts(): Promise<MasterShiftEntity[]> { return api('/api/shifts'); }
  async findShiftById(id: string): Promise<MasterShiftEntity | null> { return api(`/api/shifts/${id}`); }
  async createShift(input: CreateMasterShiftInput): Promise<MasterShiftEntity> { return api('/api/shifts', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(input) }); }
  async updateShift(id: string, input: UpdateMasterShiftInput): Promise<MasterShiftEntity | null> { return api(`/api/shifts/${id}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(input) }); }
  async deleteShift(id: string): Promise<boolean> { return api(`/api/shifts/${id}`, { method: 'DELETE' }).then(() => true); }
  async getRoster(): Promise<WeeklyRosterMap> { const d = await api<{ roster: WeeklyRosterMap }>('/api/shifts?withRoster=true'); return d.roster ?? {}; }
  async setRosterEntry(): Promise<WeeklyRosterEntry[]> { return []; }
  async clearRosterEntry(): Promise<boolean> { return true; }
}

class ApiStoreProfileRepo implements StoreProfileRepositoryPort {
  async get(): Promise<StoreProfileEntity | null> { return api('/api/store-profile'); }
  async upsert(input: UpdateStoreProfileInput): Promise<StoreProfileEntity> { return api('/api/store-profile', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(input) }); }
}

class ApiKitchenQueueRepo implements KitchenQueueRepositoryPort {
  async findAll(): Promise<KitchenQueueTicketEntity[]> { return api('/api/kds'); }
  async findById(id: string): Promise<KitchenQueueTicketEntity | null> { return api(`/api/kds/${id}`); }
  async create(input: CreateKitchenQueueTicketInput): Promise<KitchenQueueTicketEntity> { return api('/api/kds', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(input) }); }
  async updateTicketStatus(id: string, status: KitchenQueueStatus): Promise<KitchenQueueTicketEntity | null> { return api(`/api/kds/${id}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ status }) }); }
  async toggleItemDone(id: string, itemId: string, isDone: boolean): Promise<boolean> { return api(`/api/kds/${id}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ itemId, isDone }) }).then(() => true); }
  async softDelete(id: string): Promise<boolean> { return api(`/api/kds/${id}`, { method: 'DELETE' }).then(() => true); }
}

class ApiStockOpnameRepo implements StockOpnameRepositoryPort {
  async findById(id: string): Promise<StockOpnameEntity | null> { return api(`/api/stock-opnames/${id}`); }
  async findPaginated(f?: StockOpnameFilterParams): Promise<PaginatedResult<StockOpnameEntity>> { const p = new URLSearchParams(); if (f?.page) p.set('page', String(f.page)); if (f?.pageSize) p.set('limit', String(f.pageSize)); if (f?.ingredientId) p.set('ingredientId', f.ingredientId); return api(`/api/stock-opnames?${p}`); }
  async create(input: CreateStockOpnameInput): Promise<StockOpnameEntity> { return api('/api/stock-opnames', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(input) }); }
  async findByIngredientId(): Promise<StockOpnameEntity[]> { return []; }
  async softDelete(): Promise<boolean> { return false; }
}

/**
 * Creates a DatabasePort backed by HTTP API routes.
 * Safe to use in the browser — no Node.js dependencies.
 */
export function createApiAdapter(): DatabasePort {
  return {
    users: new ApiUserRepo(),
    menuItems: new ApiMenuItemRepo(),
    ingredients: new ApiIngredientRepo(),
    customers: new ApiCustomerRepo(),
    orders: new ApiOrderRepo(),
    cashflows: new ApiCashflowRepo(),
    shifts: new ApiShiftRepo(),
    storeProfile: new ApiStoreProfileRepo(),
    kitchenQueue: new ApiKitchenQueueRepo(),
    stockOpnames: new ApiStockOpnameRepo()
  };
}
