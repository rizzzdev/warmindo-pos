import type { DatabasePort } from '$lib/core/ports/database.port';
import { LocalStorageUserRepository } from './local-storage/local-storage-user.repository';
import { LocalStorageMenuItemRepository } from './local-storage/local-storage-menu-item.repository';
import { LocalStorageIngredientRepository } from './local-storage/local-storage-ingredient.repository';
import { LocalStorageCustomerRepository } from './local-storage/local-storage-customer.repository';
import { LocalStorageOrderRepository } from './local-storage/local-storage-order.repository';
import { LocalStorageCashflowRepository } from './local-storage/local-storage-cashflow.repository';
import { LocalStorageShiftRepository } from './local-storage/local-storage-shift.repository';
import { LocalStorageStoreProfileRepository } from './local-storage/local-storage-store-profile.repository';
import { LocalStorageKitchenQueueRepository } from './local-storage/local-storage-kitchen-queue.repository';
import { LocalStorageStockOpnameRepository } from './local-storage/local-storage-stock-opname.repository';

/**
 * Creates a DatabasePort backed by localStorage.
 * All data persists in the browser's localStorage.
 * Useful for offline mode or development without a database.
 */
export function createLocalStorageAdapter(): DatabasePort {
  return {
    users: new LocalStorageUserRepository(),
    menuItems: new LocalStorageMenuItemRepository(),
    ingredients: new LocalStorageIngredientRepository(),
    customers: new LocalStorageCustomerRepository(),
    orders: new LocalStorageOrderRepository(),
    cashflows: new LocalStorageCashflowRepository(),
    shifts: new LocalStorageShiftRepository(),
    storeProfile: new LocalStorageStoreProfileRepository(),
    kitchenQueue: new LocalStorageKitchenQueueRepository(),
    stockOpnames: new LocalStorageStockOpnameRepository()
  };
}
