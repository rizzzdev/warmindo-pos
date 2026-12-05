import type { DatabasePort } from '$lib/core/ports/database.port';
import type { AppDatabase } from './postgres-client';
import { DrizzleUserRepository } from './drizzle/drizzle-user.repository';
import { DrizzleMenuItemRepository } from './drizzle/drizzle-menu-item.repository';
import { DrizzleIngredientRepository } from './drizzle/drizzle-ingredient.repository';
import { DrizzleCustomerRepository } from './drizzle/drizzle-customer.repository';
import { DrizzleOrderRepository } from './drizzle/drizzle-order.repository';
import { DrizzleCashflowRepository } from './drizzle/drizzle-cashflow.repository';
import { DrizzleShiftRepository } from './drizzle/drizzle-shift.repository';
import { DrizzleStoreProfileRepository } from './drizzle/drizzle-store-profile.repository';
import { DrizzleKitchenQueueRepository } from './drizzle/drizzle-kitchen-queue.repository';
import { DrizzleStockOpnameRepository } from './drizzle/drizzle-stock-opname.repository';

/**
 * Creates a DatabasePort backed by Drizzle ORM + PostgreSQL.
 * All data is persisted to the relational database via API routes.
 */
export function createDrizzleAdapter(database: AppDatabase): DatabasePort {
  return {
    users: new DrizzleUserRepository(database),
    menuItems: new DrizzleMenuItemRepository(database),
    ingredients: new DrizzleIngredientRepository(database),
    customers: new DrizzleCustomerRepository(database),
    orders: new DrizzleOrderRepository(database),
    cashflows: new DrizzleCashflowRepository(database),
    shifts: new DrizzleShiftRepository(database),
    storeProfile: new DrizzleStoreProfileRepository(database),
    kitchenQueue: new DrizzleKitchenQueueRepository(database),
    stockOpnames: new DrizzleStockOpnameRepository(database)
  };
}
