import * as dotenv from 'dotenv';
dotenv.config();

import { db, pgClient } from '../src/lib/adapters/db/postgres-client';
import {
  users,
  ingredients,
  menuItems,
  recipeItems,
  loyaltyTiers,
  customers,
  masterShifts,
  weeklyRoster,
  storeProfiles,
  cashflows
} from '../src/lib/adapters/db/schema';
import { uuidv7 } from 'uuidv7';
import { eq } from 'drizzle-orm';

async function seed() {
  console.log('🚀 [WarmindoPOS] Memulai proses Seeding ke PostgreSQL (Drizzle ORM)...');

  const ownerUsername = process.env.OWNER_USERNAME || 'superowner';
  const ownerName = process.env.OWNER_NAME || 'Rizzzdev';
  const ownerPin = process.env.OWNER_PIN || '051202';

  console.log(`📌 Kredensial Owner: ${ownerUsername} (${ownerName}) - PIN: ${ownerPin}`);

  // 1. SEED USERS
  console.log('\n--- 1. Seeding Data Pengguna (Users) ---');
  const seedUsersData = [
    {
      id: '019543e0-0000-7000-8000-000000000001',
      username: ownerUsername,
      fullName: ownerName,
      pinHash: ownerPin,
      role: 'owner' as const,
      currentShift: 'morning' as const,
      isActive: true
    },
    {
      id: '019543e0-0000-7000-8000-000000000002',
      username: 'kasir1',
      fullName: 'Budi Santoso',
      pinHash: '1234',
      role: 'cashier' as const,
      currentShift: 'morning' as const,
      isActive: true
    },
    {
      id: '019543e0-0000-7000-8000-000000000003',
      username: 'kasir2',
      fullName: 'Siti Rahma',
      pinHash: '1234',
      role: 'cashier' as const,
      currentShift: 'night' as const,
      isActive: true
    },
    {
      id: '019543e0-0000-7000-8000-000000000004',
      username: 'cooker1',
      fullName: 'Kang Asep',
      pinHash: '1234',
      role: 'cook' as const,
      currentShift: 'morning' as const,
      isActive: true
    }
  ];

  for (const u of seedUsersData) {
    try {
      await db.insert(users).values(u).onConflictDoUpdate({
        target: users.username,
        set: {
          fullName: u.fullName,
          pinHash: u.pinHash,
          role: u.role,
          isActive: u.isActive,
          updatedAt: new Date()
        }
      });
      console.log(`  ✓ User [${u.role.toUpperCase()}]: ${u.username} (${u.fullName})`);
    } catch (e: unknown) {
      console.log(`  ℹ User ${u.username} exists or skipped: ${(e as Error).message}`);
    }
  }

  // 2. SEED INGREDIENTS (BAHAN BAKU)
  console.log('\n--- 2. Seeding Data Bahan Baku (Ingredients) ---');
  const seedIngredientsData = [
    { id: '019543e0-1000-7000-8000-000000000001', name: 'Indomie Goreng (Bks)', category: 'noodle' as const, unit: 'pack' as const, currentStock: 65, minimumStockThreshold: 20, costPerUnit: 2800, status: 'safe' as const },
    { id: '019543e0-1000-7000-8000-000000000002', name: 'Indomie Kari Ayam (Bks)', category: 'noodle' as const, unit: 'pack' as const, currentStock: 42, minimumStockThreshold: 15, costPerUnit: 2900, status: 'safe' as const },
    { id: '019543e0-1000-7000-8000-000000000003', name: 'Indomie Soto Mie (Bks)', category: 'noodle' as const, unit: 'pack' as const, currentStock: 35, minimumStockThreshold: 15, costPerUnit: 2900, status: 'safe' as const },
    { id: '019543e0-1000-7000-8000-000000000004', name: 'Telur Ayam Segar', category: 'egg' as const, unit: 'pcs' as const, currentStock: 60, minimumStockThreshold: 10, costPerUnit: 2000, status: 'safe' as const },
    { id: '019543e0-1000-7000-8000-000000000005', name: 'Kornet Sapi Olahan', category: 'topping' as const, unit: 'gram' as const, currentStock: 340, minimumStockThreshold: 150, costPerUnit: 35, status: 'safe' as const },
    { id: '019543e0-1000-7000-8000-000000000006', name: 'Cabai Rawit Ulek', category: 'condiment' as const, unit: 'gram' as const, currentStock: 280, minimumStockThreshold: 100, costPerUnit: 40, status: 'safe' as const },
    { id: '019543e0-1000-7000-8000-000000000007', name: 'Keju Cheddar Blok', category: 'topping' as const, unit: 'gram' as const, currentStock: 90, minimumStockThreshold: 150, costPerUnit: 80, status: 'low' as const },
    { id: '019543e0-1000-7000-8000-000000000008', name: 'Sawi Hijau Segar', category: 'vegetable' as const, unit: 'gram' as const, currentStock: 750, minimumStockThreshold: 300, costPerUnit: 15, status: 'safe' as const },
    { id: '019543e0-1000-7000-8000-000000000009', name: 'Beras Putih Pulen', category: 'other' as const, unit: 'gram' as const, currentStock: 5000, minimumStockThreshold: 1000, costPerUnit: 14, status: 'safe' as const },
    { id: '019543e0-1000-7000-8000-000000000010', name: 'Bawang Goreng Gurih', category: 'topping' as const, unit: 'gram' as const, currentStock: 500, minimumStockThreshold: 100, costPerUnit: 60, status: 'safe' as const },
    { id: '019543e0-1000-7000-8000-000000000011', name: 'Teh Celup Melati', category: 'beverage_base' as const, unit: 'pcs' as const, currentStock: 100, minimumStockThreshold: 25, costPerUnit: 500, status: 'safe' as const },
    { id: '019543e0-1000-7000-8000-000000000012', name: 'Gula Pasir Murni', category: 'condiment' as const, unit: 'gram' as const, currentStock: 3000, minimumStockThreshold: 500, costPerUnit: 18, status: 'safe' as const },
    { id: '019543e0-1000-7000-8000-000000000013', name: 'Bubuk Kopi Robusta', category: 'beverage_base' as const, unit: 'gram' as const, currentStock: 1000, minimumStockThreshold: 200, costPerUnit: 50, status: 'safe' as const },
    { id: '019543e0-1000-7000-8000-000000000014', name: 'Jeruk Peras Segar', category: 'other' as const, unit: 'pcs' as const, currentStock: 40, minimumStockThreshold: 10, costPerUnit: 1500, status: 'safe' as const }
  ];

  const ingredientMap: Record<string, string> = {};

  for (const ing of seedIngredientsData) {
    try {
      await db.insert(ingredients).values(ing).onConflictDoUpdate({
        target: ingredients.id,
        set: {
          name: ing.name,
          currentStock: ing.currentStock,
          minimumStockThreshold: ing.minimumStockThreshold,
          costPerUnit: ing.costPerUnit,
          status: ing.status,
          updatedAt: new Date()
        }
      });
      ingredientMap[ing.name] = ing.id;
      console.log(`  ✓ Bahan Baku: ${ing.name} (${ing.currentStock} ${ing.unit})`);
    } catch (e: unknown) {
      console.log(`  ℹ Bahan ${ing.name}: ${(e as Error).message}`);
    }
  }

  // 3. SEED MENU ITEMS & RECIPES
  console.log('\n--- 3. Seeding Data Menu & Resep (BOM) ---');
  const seedMenusData = [
    {
      id: '019543e0-2000-7000-8000-000000000001',
      name: 'Indomie Goreng Original',
      category: 'noodle' as const,
      basePrice: 10000,
      estimatedCost: 3500,
      isAvailable: true,
      description: 'Bumbu khas gurih bawang goreng renyah.',
      recipe: [
        { ingredientId: seedIngredientsData[0].id, quantity: 1 },
        { ingredientId: seedIngredientsData[7].id, quantity: 20 },
        { ingredientId: seedIngredientsData[9].id, quantity: 5 }
      ]
    },
    {
      id: '019543e0-2000-7000-8000-000000000002',
      name: 'Indomie Goreng Jumbo',
      category: 'noodle' as const,
      basePrice: 15000,
      estimatedCost: 6500,
      isAvailable: true,
      description: 'Porsi dobel 2 bungkus mie goreng.',
      recipe: [
        { ingredientId: seedIngredientsData[0].id, quantity: 2 },
        { ingredientId: seedIngredientsData[7].id, quantity: 30 },
        { ingredientId: seedIngredientsData[9].id, quantity: 10 }
      ]
    },
    {
      id: '019543e0-2000-7000-8000-000000000003',
      name: 'Indomie Kuah Kari Ayam',
      category: 'noodle' as const,
      basePrice: 11000,
      estimatedCost: 3800,
      isAvailable: true,
      description: 'Kuah kari kental gurih khas rempah.',
      recipe: [
        { ingredientId: seedIngredientsData[1].id, quantity: 1 },
        { ingredientId: seedIngredientsData[7].id, quantity: 30 }
      ]
    },
    {
      id: '019543e0-2000-7000-8000-000000000004',
      name: 'Indomie Kuah Soto Mie',
      category: 'noodle' as const,
      basePrice: 11000,
      estimatedCost: 3800,
      isAvailable: true,
      description: 'Kuah soto segar aroma jeruk nipis & sawi.',
      recipe: [
        { ingredientId: seedIngredientsData[2].id, quantity: 1 },
        { ingredientId: seedIngredientsData[7].id, quantity: 30 }
      ]
    },
    {
      id: '019543e0-2000-7000-8000-000000000005',
      name: 'Mie Nyemek Pedas Spesial',
      category: 'noodle' as const,
      basePrice: 14000,
      estimatedCost: 5500,
      isAvailable: true,
      description: 'Kuah nyemek kental bumbu racik istimewa.',
      recipe: [
        { ingredientId: seedIngredientsData[0].id, quantity: 1 },
        { ingredientId: seedIngredientsData[3].id, quantity: 1 },
        { ingredientId: seedIngredientsData[5].id, quantity: 20 },
        { ingredientId: seedIngredientsData[7].id, quantity: 40 }
      ]
    },
    {
      id: '019543e0-2000-7000-8000-000000000006',
      name: 'Nasi Telur Kornet Spesial',
      category: 'package' as const,
      basePrice: 16000,
      estimatedCost: 6000,
      isAvailable: true,
      description: 'Nasi hangat + telur ceplok + kornet sapi gurih.',
      recipe: [
        { ingredientId: seedIngredientsData[8].id, quantity: 200 },
        { ingredientId: seedIngredientsData[3].id, quantity: 1 },
        { ingredientId: seedIngredientsData[4].id, quantity: 30 }
      ]
    },
    {
      id: '019543e0-2000-7000-8000-000000000007',
      name: 'Nasi Omelet Keju',
      category: 'package' as const,
      basePrice: 15000,
      estimatedCost: 5800,
      isAvailable: true,
      description: 'Nasi hangat dengan omelet telur bertabur keju.',
      recipe: [
        { ingredientId: seedIngredientsData[8].id, quantity: 200 },
        { ingredientId: seedIngredientsData[3].id, quantity: 1 },
        { ingredientId: seedIngredientsData[6].id, quantity: 25 }
      ]
    },
    {
      id: '019543e0-2000-7000-8000-000000000008',
      name: 'Es Teh Manis Jumbo',
      category: 'beverage' as const,
      basePrice: 4000,
      estimatedCost: 1000,
      isAvailable: true,
      description: 'Teh melati wangi dingin segar.',
      recipe: [
        { ingredientId: seedIngredientsData[10].id, quantity: 1 },
        { ingredientId: seedIngredientsData[11].id, quantity: 25 }
      ]
    },
    {
      id: '019543e0-2000-7000-8000-000000000009',
      name: 'Es Jeruk Peras Segar',
      category: 'beverage' as const,
      basePrice: 6000,
      estimatedCost: 3500,
      isAvailable: true,
      description: 'Jeruk peras asli manis dingin.',
      recipe: [
        { ingredientId: seedIngredientsData[13].id, quantity: 2 },
        { ingredientId: seedIngredientsData[11].id, quantity: 30 }
      ]
    },
    {
      id: '019543e0-2000-7000-8000-000000000010',
      name: 'Kopi Jos Panas',
      category: 'beverage' as const,
      basePrice: 5000,
      estimatedCost: 1500,
      isAvailable: true,
      description: 'Kopi hitam tubruk robusta hangat.',
      recipe: [
        { ingredientId: seedIngredientsData[12].id, quantity: 15 },
        { ingredientId: seedIngredientsData[11].id, quantity: 20 }
      ]
    }
  ];

  for (const m of seedMenusData) {
    try {
      await db.insert(menuItems).values({
        id: m.id,
        name: m.name,
        category: m.category,
        basePrice: m.basePrice,
        estimatedCost: m.estimatedCost,
        isAvailable: m.isAvailable,
        description: m.description
      }).onConflictDoUpdate({
        target: menuItems.id,
        set: {
          name: m.name,
          basePrice: m.basePrice,
          estimatedCost: m.estimatedCost,
          isAvailable: m.isAvailable,
          description: m.description,
          updatedAt: new Date()
        }
      });

      // Insert recipe items
      for (const r of m.recipe) {
        await db.insert(recipeItems).values({
          id: uuidv7(),
          menuItemId: m.id,
          ingredientId: r.ingredientId,
          quantityRequired: r.quantity
        }).onConflictDoNothing();
      }

      console.log(`  ✓ Menu: ${m.name} (Rp ${m.basePrice.toLocaleString('id-ID')}) - ${m.recipe.length} Resep Bahan`);
    } catch (e: unknown) {
      console.log(`  ℹ Menu ${m.name}: ${(e as Error).message}`);
    }
  }

  // 4. SEED LOYALTY TIERS
  console.log('\n--- 4. Seeding Tier Loyalitas Member ---');
  const seedTiersData = [
    { id: '019543e0-3000-7000-8000-000000000001', name: 'Bronze Member', iconName: 'military_tech', minVisits: 1, discountPercentage: 0, perkDescription: 'Stempel Poin Transaksi Standar', badgeColor: 'amber' },
    { id: '019543e0-3000-7000-8000-000000000002', name: 'Silver Member', iconName: 'workspace_premium', minVisits: 5, discountPercentage: 5, perkDescription: 'Diskon 5% + Hadiah Minuman', badgeColor: 'slate' },
    { id: '019543e0-3000-7000-8000-000000000003', name: 'Gold VIP Member', iconName: 'diamond', minVisits: 10, discountPercentage: 10, perkDescription: 'Diskon 10% + Bebas 1 Topping', badgeColor: 'yellow' }
  ];

  for (const t of seedTiersData) {
    try {
      await db.insert(loyaltyTiers).values(t).onConflictDoUpdate({
        target: loyaltyTiers.id,
        set: {
          name: t.name,
          discountPercentage: t.discountPercentage,
          perkDescription: t.perkDescription,
          badgeColor: t.badgeColor,
          updatedAt: new Date()
        }
      });
      console.log(`  ✓ Tier: ${t.name} (Diskon ${t.discountPercentage}%)`);
    } catch (e: unknown) {
      console.log(`  ℹ Tier ${t.name}: ${(e as Error).message}`);
    }
  }

  // 5. SEED MASTER SHIFTS
  console.log('\n--- 5. Seeding Data Master Shift ---');
  const seedShiftsData = [
    { id: '019543e0-5000-7000-8000-000000000001', name: 'Shift 1 (Pagi)', startTime: '08:00', endTime: '16:00', totalHours: '8 Jam' },
    { id: '019543e0-5000-7000-8000-000000000002', name: 'Shift 2 (Malam)', startTime: '16:00', endTime: '24:00', totalHours: '8 Jam' }
  ];
  for (const s of seedShiftsData) {
    try {
      await db.insert(masterShifts).values(s).onConflictDoUpdate({
        target: masterShifts.id,
        set: { name: s.name, startTime: s.startTime, endTime: s.endTime, totalHours: s.totalHours, updatedAt: new Date() }
      });
      console.log(`  ✓ Shift: ${s.name} (${s.startTime} - ${s.endTime})`);
    } catch (e: unknown) { console.log(`  ℹ Shift ${s.name}: ${(e as Error).message}`); }
  }

  // 6. SEED WEEKLY ROSTER
  console.log('\n--- 6. Seeding Data Roster Mingguan ---');
  const days = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'];
  const shift1Id = seedShiftsData[0].id;
  const shift2Id = seedShiftsData[1].id;
  const userKasir1 = seedUsersData[1].id;
  const userKasir2 = seedUsersData[2].id;
  const userCooker = seedUsersData[3].id;
  for (const day of days) {
    try {
      await db.insert(weeklyRoster).values({ id: uuidv7(), shiftId: shift1Id, dayOfWeek: day, userId: userKasir1, createdAt: new Date(), updatedAt: new Date() }).onConflictDoNothing();
      await db.insert(weeklyRoster).values({ id: uuidv7(), shiftId: shift2Id, dayOfWeek: day, userId: userKasir2, createdAt: new Date(), updatedAt: new Date() }).onConflictDoNothing();
    } catch { /* skip duplicates */ }
  }
  console.log(`  ✓ Roster: ${days.length} hari x 2 shift`);

  // 7. SEED STORE PROFILE
  console.log('\n--- 7. Seeding Data Profil Warung ---');
  const seedProfile = { name: 'Warmindo JOSS', address: 'Jl. Selera Nusantara No. 88, Kota', phone: '0812-3456-7890', footerMessage: 'Terima Kasih Atas Kunjungan Anda! • Selamat Menikmati 🍜' };
  try {
    const existing = await db.select().from(storeProfiles).limit(1);
    if (existing.length === 0) {
      await db.insert(storeProfiles).values(seedProfile);
    }
    console.log(`  ✓ Profil: ${seedProfile.name}`);
  } catch (e: unknown) { console.log(`  ℹ Profil: ${(e as Error).message}`); }

  // 8. SEED SAMPLE CASHFLOWS
  console.log('\n--- 8. Seeding Data Contoh Arus Kas ---');
  const ownerId = seedUsersData[0].id;
  const seedCashflowData = [
    { type: 'expense' as const, category: 'raw_material_purchase' as const, amount: 92000, description: 'Belanja Sayur Sawi & Cabai di Pasar', cashierId: userKasir1, cashierName: 'Budi Santoso', shift: 'morning' as const },
    { type: 'expense' as const, category: 'operational_utilities' as const, amount: 48000, description: 'Isi Ulang Gas Elpiji 3kg', cashierId: userKasir2, cashierName: 'Siti Rahma', shift: 'night' as const },
    { type: 'income' as const, category: 'other_income' as const, amount: 430000, description: 'Akumulasi Nota Kasir Shift 1', cashierId: userKasir1, cashierName: 'Budi Santoso', shift: 'morning' as const }
  ];
  for (const c of seedCashflowData) {
    try {
      await db.insert(cashflows).values({ ...c, id: uuidv7(), createdAt: new Date(), updatedAt: new Date(), deletedAt: null });
      console.log(`  ✓ Kas: ${c.type} ${c.description} (Rp ${c.amount.toLocaleString('id-ID')})`);
    } catch (e: unknown) { console.log(`  ℹ Kas: ${(e as Error).message}`); }
  }

  // 9. SEED CUSTOMERS
  console.log('\n--- 9. Seeding Data Pelanggan ---');
  const tierIds = seedTiersData.map(t => t.id);
  const seedCustomersData = [
    { name: 'Kak Dito Pratama', phoneNumber: '081234567890', tierId: tierIds[2], totalVisits: 12, totalSpent: 285000 },
    { name: 'Mbak Rina Wati', phoneNumber: '085712345678', tierId: tierIds[1], totalVisits: 6, totalSpent: 110000 },
    { name: 'Mas Dimas Aditya', phoneNumber: '089612345678', tierId: tierIds[0], totalVisits: 2, totalSpent: 35000 }
  ];
  for (const c of seedCustomersData) {
    try {
      await db.insert(customers).values({ ...c, id: uuidv7(), lastVisitAt: null, createdAt: new Date(), updatedAt: new Date(), deletedAt: null });
      console.log(`  ✓ Pelanggan: ${c.name} (${c.phoneNumber})`);
    } catch (e: unknown) { console.log(`  ℹ Pelanggan: ${(e as Error).message}`); }
  }

  console.log('\n======================================================');
  console.log('🎉 [WarmindoPOS] SEEDING DATABASE DRIZZLE BERHASIL!');
  console.log(`👑 Owner Login: ${ownerUsername} | PIN: ${ownerPin}`);
  console.log('======================================================');

  await pgClient.end({ timeout: 5 });
}

seed().catch((err) => {
  console.error('❌ Error saat seeding Drizzle:', err);
  process.exit(1);
});
