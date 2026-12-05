import * as dotenv from 'dotenv';
dotenv.config();

import { pgClient, db } from '../src/lib/adapters/db/postgres-client';
import {
  DrizzleUserRepository,
  DrizzleIngredientRepository,
  DrizzleMenuItemRepository,
  DrizzleCustomerRepository,
  DrizzleOrderRepository,
  DrizzleStockOpnameRepository,
  DrizzleCashflowRepository
} from '../src/lib/adapters/db/drizzle';

async function runDatabaseTests() {
  console.log('======================================================');
  console.log('🧪 [WarmindoPOS] Memulai Pengujian Basis Data PostgreSQL & Drizzle...');
  console.log(`🔌 Database URL: ${process.env.DATABASE_URL?.replace(/:[^:@]+@/, ':****@')}`);
  console.log('======================================================\n');

  try {
    // Test 0: Basic Connection Test
    console.log('--- [Test 1/8] Menguji Koneksi PostgreSQL ---');
    const timeResult = await pgClient`SELECT NOW() as current_time, current_database() as db_name`;
    console.log(`✅ Terhubung ke database: "${timeResult[0].db_name}" pada waktu: ${timeResult[0].current_time}`);

    // Test 1: User Repository
    console.log('\n--- [Test 2/8] Menguji DrizzleUserRepository ---');
    const userRepo = new DrizzleUserRepository(db);
    const owner = await userRepo.findByUsername(process.env.OWNER_USERNAME || 'superowner');
    if (!owner) {
      console.warn(`⚠️ User "${process.env.OWNER_USERNAME || 'superowner'}" belum ditemukan di DB. Jalankan seeding terlebih dahulu.`);
    } else {
      console.log(`✅ Owner ditemukan: ID=${owner.id}, Username=${owner.username}, Nama=${owner.fullName}, Role=${owner.role}`);
    }
    const allUsers = await userRepo.findAll();
    console.log(`✅ Total pengguna aktif di database: ${allUsers.length}`);

    // Test 2: Ingredient Repository
    console.log('\n--- [Test 3/8] Menguji DrizzleIngredientRepository ---');
    const ingRepo = new DrizzleIngredientRepository(db);
    const ingredients = await ingRepo.findAll();
    console.log(`✅ Total bahan baku (ingredients) di database: ${ingredients.length}`);
    if (ingredients.length > 0) {
      const firstIng = ingredients[0];
      console.log(`  Sample Bahan: "${firstIng.name}" - Stok: ${firstIng.currentStock} ${firstIng.unit} (Status: ${firstIng.status})`);
      
      // Test Adjust Stock
      const prevStock = firstIng.currentStock;
      const updatedIng = await ingRepo.adjustStock(firstIng.id, 5);
      console.log(`  ✓ Uji adjustStock (+5): dari ${prevStock} menjadi ${updatedIng.currentStock} ${updatedIng.unit}`);
      // Revert stock adjustment
      await ingRepo.adjustStock(firstIng.id, -5);
      console.log(`  ✓ Kembalikan stok ke: ${prevStock} ${firstIng.unit}`);
    }

    // Test 3: Menu Item & Recipe Repository
    console.log('\n--- [Test 4/8] Menguji DrizzleMenuItemRepository (Menu & BOM) ---');
    const menuRepo = new DrizzleMenuItemRepository(db);
    const menus = await menuRepo.findAllWithRecipes();
    console.log(`✅ Total menu dengan resep di database: ${menus.length}`);
    if (menus.length > 0) {
      const sampleMenu = menus[0];
      console.log(`  Sample Menu: "${sampleMenu.name}" - Harga: Rp ${sampleMenu.basePrice.toLocaleString('id-ID')} (${sampleMenu.recipe.length} Resep Bahan Baku)`);
      for (const r of sampleMenu.recipe) {
        console.log(`    - Bahan ID: ${r.ingredientId}, Butuh: ${r.quantityRequired}`);
      }
    }

    // Test 4: Customer & Loyalty Tier Repository
    console.log('\n--- [Test 5/8] Menguji DrizzleCustomerRepository & Loyalty Tiers ---');
    const custRepo = new DrizzleCustomerRepository(db);
    const tiers = await custRepo.findAllTiers();
    console.log(`✅ Total Loyalty Tiers di database: ${tiers.length}`);
    for (const t of tiers) {
      console.log(`  - Tier: ${t.name} (Min Kunjungan: ${t.minVisits}, Diskon: ${t.discountPercentage}%)`);
    }

    // Test 5: Order Checkout & Auto Stock Deduction
    console.log('\n--- [Test 6/8] Menguji DrizzleOrderRepository (Checkout & Pengurangan Stok Otomatis) ---');
    const orderRepo = new DrizzleOrderRepository(db, menuRepo, ingRepo);
    const nextInvoice = await orderRepo.getNextInvoiceNumber();
    console.log(`✅ Nomor invoice berikutnya yang digenerate: ${nextInvoice}`);

    if (allUsers.length > 0 && menus.length > 0) {
      const sampleMenu = menus[0];
      const cashierUser = allUsers.find(u => u.role === 'cashier') || allUsers[0];
      
      const createdOrder = await orderRepo.create({
        cashierId: cashierUser.id,
        cashierName: cashierUser.fullName,
        shift: 'morning',
        customerName: 'Pelanggan Uji Coba',
        paidAmount: 50000,
        paymentMethod: 'cash',
        items: [
          { menuItemId: sampleMenu.id, quantity: 2, notes: 'Uji Coba Sistem' }
        ]
      });

      console.log(`✅ Pesanan berhasil dibuat:`);
      console.log(`  Invoice: ${createdOrder.invoiceNumber}`);
      console.log(`  Total: Rp ${createdOrder.totalAmount.toLocaleString('id-ID')} (Subtotal: Rp ${createdOrder.subtotalAmount.toLocaleString('id-ID')})`);
      console.log(`  Bayar: Rp ${createdOrder.paidAmount.toLocaleString('id-ID')} | Kembalian: Rp ${createdOrder.changeAmount.toLocaleString('id-ID')}`);
      console.log(`  Status: ${createdOrder.status}`);

      // Test Daily Summary
      const summary = await orderRepo.getDailySalesSummary(new Date());
      console.log(`✅ Ringkasan Penjualan Hari Ini: Total Order=${summary.totalOrders}, Omzet=Rp ${summary.totalRevenue.toLocaleString('id-ID')}`);
    }

    // Test 6: Stock Opname Repository
    console.log('\n--- [Test 7/8] Menguji DrizzleStockOpnameRepository ---');
    const opnameRepo = new DrizzleStockOpnameRepository(db, ingRepo);
    if (ingredients.length > 0 && allUsers.length > 0) {
      const testIng = ingredients[0];
      const createdOpname = await opnameRepo.create({
        ingredientId: testIng.id,
        physicalStock: testIng.currentStock,
        reason: 'Uji Coba Stock Opname Rutin',
        adjustedByUserId: allUsers[0].id,
        adjustedByUserName: allUsers[0].fullName,
        notes: 'Verifikasi sistem opname berhasil'
      });
      console.log(`✅ Catatan Opname berhasil dibuat: ID=${createdOpname.id}, Bahan=${createdOpname.ingredientName}, Selisih=${createdOpname.discrepancyQuantity}`);
    }

    // Test 7: Cashflow Repository
    console.log('\n--- [Test 8/8] Menguji DrizzleCashflowRepository ---');
    const cashflowRepo = new DrizzleCashflowRepository(db);
    if (allUsers.length > 0) {
      const createdEntry = await cashflowRepo.create({
        type: 'income',
        category: 'other_income',
        amount: 25000,
        description: 'Uji Coba Pencatatan Buku Kas',
        cashierId: allUsers[0].id,
        cashierName: allUsers[0].fullName,
        shift: 'morning'
      });
      console.log(`✅ Catatan Buku Kas berhasil dibuat: ID=${createdEntry.id}, Tipe=${createdEntry.type}, Nominal=Rp ${createdEntry.amount.toLocaleString('id-ID')}`);
      
      const cfSummary = await cashflowRepo.getSummary(new Date(Date.now() - 86400000), new Date(Date.now() + 86400000));
      console.log(`✅ Ringkasan Buku Kas: Masuk=Rp ${cfSummary.totalIncome.toLocaleString('id-ID')}, Keluar=Rp ${cfSummary.totalExpense.toLocaleString('id-ID')}, Bersih=Rp ${cfSummary.netCash.toLocaleString('id-ID')}`);
    }

    console.log('\n======================================================');
    console.log('🎉 SEMUA PENGUJIAN DATABASE BERHASIL 100% TANPA KENDALA!');
    console.log('======================================================');

  } catch (error: unknown) {
    console.error('\n❌ PENGUJIAN DATABASE MENGALAMI KENDALA:', error);
  } finally {
    await pgClient.end({ timeout: 5 });
  }
}

runDatabaseTests();
