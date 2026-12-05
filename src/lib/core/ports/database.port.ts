import type { UserRepositoryPort } from './user-repository.port';
import type { MenuItemRepositoryPort } from './menu-item-repository.port';
import type { IngredientRepositoryPort } from './ingredient-repository.port';
import type { CustomerRepositoryPort } from './customer-repository.port';
import type { OrderRepositoryPort } from './order-repository.port';
import type { CashflowRepositoryPort } from './cashflow-repository.port';
import type { ShiftRepositoryPort } from './shift-repository.port';
import type { StoreProfileRepositoryPort } from './store-profile-repository.port';
import type { KitchenQueueRepositoryPort } from './kitchen-queue-repository.port';
import type { StockOpnameRepositoryPort } from './stock-opname-repository.port';

/**
 * Unified database port that aggregates all repository ports.
 * Swapping between Drizzle (PostgreSQL) and localStorage only requires
 * changing the adapter instantiation in `src/lib/adapters/db/index.ts`.
 */
export interface DatabasePort {
  users: UserRepositoryPort;
  menuItems: MenuItemRepositoryPort;
  ingredients: IngredientRepositoryPort;
  customers: CustomerRepositoryPort;
  orders: OrderRepositoryPort;
  cashflows: CashflowRepositoryPort;
  shifts: ShiftRepositoryPort;
  storeProfile: StoreProfileRepositoryPort;
  kitchenQueue: KitchenQueueRepositoryPort;
  stockOpnames: StockOpnameRepositoryPort;
}
