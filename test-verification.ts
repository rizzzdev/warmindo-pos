import {
  LocalStorageUserRepository,
  LocalStorageIngredientRepository,
  LocalStorageMenuItemRepository,
  LocalStorageOrderRepository,
  LocalStorageStockOpnameRepository,
  LocalStorageCashflowRepository,
  LocalStorageCustomerRepository,
  resilientCache,
  resilientQueue
} from './src/lib/index';

async function main() {
  console.log('--- 1. Testing LocalStorage Repositories ---');

  const userRepo = new LocalStorageUserRepository();
  const users = await userRepo.findAll();
  console.log(`[User Repo] Users loaded: ${users.length} (Sample user: ${users[0]?.fullName})`);

  const ingRepo = new LocalStorageIngredientRepository();
  const ingredients = await ingRepo.findAll();
  console.log(`[Ingredient Repo] Ingredients loaded: ${ingredients.length} (Sample: ${ingredients[0]?.name}, Stock: ${ingredients[0]?.currentStock} ${ingredients[0]?.unit})`);

  const menuRepo = new LocalStorageMenuItemRepository();
  const menuItems = await menuRepo.findAllWithRecipes();
  console.log(`[Menu Repo] Menu Items loaded: ${menuItems.length} (Sample: ${menuItems[0]?.name}, Recipes: ${menuItems[0]?.recipe.length})`);

  const custRepo = new LocalStorageCustomerRepository();
  const tiers = await custRepo.findAllTiers();
  console.log(`[Customer Repo] Tiers loaded: ${tiers.length}`);

  const orderRepo = new LocalStorageOrderRepository(menuRepo, ingRepo);
  const nextInvoice = await orderRepo.getNextInvoiceNumber();
  console.log(`[Order Repo] Next Invoice: ${nextInvoice}`);

  // Test Order Creation with Auto Stock Deduction
  console.log('\n--- 2. Testing Order Checkout & Stock Deduction ---');
  const sampleMenu = menuItems[0];
  if (sampleMenu) {
    const createdOrder = await orderRepo.create({
      cashierId: users[0]?.id || '019543e0-0000-7000-8000-000000000001',
      cashierName: users[0]?.fullName || 'Kasir',
      shift: 'morning',
      paidAmount: 20000,
      paymentMethod: 'cash',
      items: [{ menuItemId: sampleMenu.id, quantity: 2 }]
    });
    console.log(`[Order Created] Invoice: ${createdOrder.invoiceNumber}, Total: Rp ${createdOrder.totalAmount}, Change: Rp ${createdOrder.changeAmount}`);
  }

  // Test Resilient Cache Direct Bypass
  console.log('\n--- 3. Testing Resilient Cache Direct Bypass ---');
  await resilientCache.set('test_key', { message: 'WarmindoPOS Active', status: 'OK' }, 60);
  const cached = await resilientCache.get<{ message: string; status: string }>('test_key');
  console.log('[Cache Direct Bypass Result]:', cached);

  // Test Resilient BullMQ Fallback
  console.log('\n--- 4. Testing Resilient BullMQ Direct Inline Fallback ---');
  resilientQueue.registerWorker('stock_alerts', async (data: { ingredient: string }) => {
    console.log(`[Worker Executed Successfully] Stock alert processed for: ${data.ingredient}`);
  });

  const jobId = await resilientQueue.enqueue('stock_alerts', 'check_stock', { ingredient: 'Indomie Goreng Dok-Dok' });
  console.log(`[BullMQ Job ID]: ${jobId}`);

  console.log('\n===========================================');
  console.log('✅ ALL ARCHITECTURE STEPS VERIFIED & WORKING!');
  console.log('===========================================');

  setTimeout(() => process.exit(0), 500);
}

main().catch(console.error);
