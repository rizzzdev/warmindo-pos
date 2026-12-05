import { j as json } from './index.js-CqOAbHPq.js';
import { d as db, a as customers, l as loyaltyTiers } from './postgres-client-DciuZ7dA.js';
import { and, eq, isNull, or, ilike, desc, asc } from 'drizzle-orm';
import { uuidv7 } from 'uuidv7';
import 'drizzle-orm/postgres-js';
import 'postgres';
import 'drizzle-orm/pg-core';

class DrizzleCustomerRepository {
  constructor(database = db) {
    this.database = database;
  }
  async findCustomerById(id) {
    const rows = await this.database.select().from(customers).where(and(eq(customers.id, id), isNull(customers.deletedAt))).limit(1);
    const row = rows[0];
    if (!row) return null;
    return {
      id: row.id,
      name: row.name,
      phoneNumber: row.phoneNumber,
      tierId: row.tierId,
      totalVisits: row.totalVisits,
      totalSpent: row.totalSpent,
      lastVisitAt: row.lastVisitAt,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
      deletedAt: row.deletedAt
    };
  }
  async findCustomerByPhone(phoneNumber) {
    const rows = await this.database.select().from(customers).where(and(eq(customers.phoneNumber, phoneNumber), isNull(customers.deletedAt))).limit(1);
    const row = rows[0];
    if (!row) return null;
    return {
      id: row.id,
      name: row.name,
      phoneNumber: row.phoneNumber,
      tierId: row.tierId,
      totalVisits: row.totalVisits,
      totalSpent: row.totalSpent,
      lastVisitAt: row.lastVisitAt,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
      deletedAt: row.deletedAt
    };
  }
  async findAllCustomers(searchQuery) {
    const conditions = [isNull(customers.deletedAt)];
    if (searchQuery && searchQuery.trim().length > 0) {
      const q = `%${searchQuery.trim()}%`;
      conditions.push(or(ilike(customers.name, q), ilike(customers.phoneNumber, q)));
    }
    const rows = await this.database.select().from(customers).where(and(...conditions)).orderBy(desc(customers.createdAt));
    return rows.map((row) => ({
      id: row.id,
      name: row.name,
      phoneNumber: row.phoneNumber,
      tierId: row.tierId,
      totalVisits: row.totalVisits,
      totalSpent: row.totalSpent,
      lastVisitAt: row.lastVisitAt,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
      deletedAt: row.deletedAt
    }));
  }
  async createCustomer(input) {
    const tiers = await this.findAllTiers();
    const defaultTierId = input.tierId || (tiers[0] ? tiers[0].id : uuidv7());
    const id = uuidv7();
    const now = /* @__PURE__ */ new Date();
    const insertedRows = await this.database.insert(customers).values({
      id,
      name: input.name,
      phoneNumber: input.phoneNumber,
      tierId: defaultTierId,
      totalVisits: 0,
      totalSpent: 0,
      lastVisitAt: null,
      createdAt: now,
      updatedAt: now,
      deletedAt: null
    }).returning();
    const row = insertedRows[0];
    if (!row) {
      throw new Error("Gagal menyimpan data pelanggan baru");
    }
    return {
      id: row.id,
      name: row.name,
      phoneNumber: row.phoneNumber,
      tierId: row.tierId,
      totalVisits: row.totalVisits,
      totalSpent: row.totalSpent,
      lastVisitAt: row.lastVisitAt,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
      deletedAt: row.deletedAt
    };
  }
  async updateCustomer(id, input) {
    const updateData = {
      updatedAt: /* @__PURE__ */ new Date()
    };
    if (input.name !== void 0) updateData.name = input.name;
    if (input.phoneNumber !== void 0) updateData.phoneNumber = input.phoneNumber;
    if (input.tierId !== void 0) updateData.tierId = input.tierId;
    if (input.totalVisits !== void 0) updateData.totalVisits = input.totalVisits;
    if (input.totalSpent !== void 0) updateData.totalSpent = input.totalSpent;
    if (input.lastVisitAt !== void 0) updateData.lastVisitAt = input.lastVisitAt;
    const updatedRows = await this.database.update(customers).set(updateData).where(and(eq(customers.id, id), isNull(customers.deletedAt))).returning();
    const row = updatedRows[0];
    if (!row) return null;
    return {
      id: row.id,
      name: row.name,
      phoneNumber: row.phoneNumber,
      tierId: row.tierId,
      totalVisits: row.totalVisits,
      totalSpent: row.totalSpent,
      lastVisitAt: row.lastVisitAt,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
      deletedAt: row.deletedAt
    };
  }
  async recordCustomerVisit(id, spentAmount) {
    const customer = await this.findCustomerById(id);
    if (!customer) return null;
    const newTotalVisits = customer.totalVisits + 1;
    const newTotalSpent = customer.totalSpent + spentAmount;
    const tiers = await this.findAllTiers();
    const eligibleTiers = [...tiers].sort((a, b) => b.minVisits - a.minVisits);
    const matchedTier = eligibleTiers.find((t) => newTotalVisits >= t.minVisits) || tiers[0];
    return this.updateCustomer(id, {
      totalVisits: newTotalVisits,
      totalSpent: newTotalSpent,
      tierId: matchedTier ? matchedTier.id : customer.tierId,
      lastVisitAt: /* @__PURE__ */ new Date()
    });
  }
  async softDeleteCustomer(id) {
    const now = /* @__PURE__ */ new Date();
    const result = await this.database.update(customers).set({ deletedAt: now, updatedAt: now }).where(and(eq(customers.id, id), isNull(customers.deletedAt))).returning({ id: customers.id });
    return result.length > 0;
  }
  async findAllTiers() {
    const rows = await this.database.select().from(loyaltyTiers).where(isNull(loyaltyTiers.deletedAt)).orderBy(asc(loyaltyTiers.minVisits));
    return rows.map((row) => ({
      id: row.id,
      name: row.name,
      iconName: row.iconName,
      minVisits: row.minVisits,
      discountPercentage: row.discountPercentage,
      perkDescription: row.perkDescription,
      badgeColor: row.badgeColor,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
      deletedAt: row.deletedAt
    }));
  }
  async findTierById(id) {
    const rows = await this.database.select().from(loyaltyTiers).where(and(eq(loyaltyTiers.id, id), isNull(loyaltyTiers.deletedAt))).limit(1);
    const row = rows[0];
    if (!row) return null;
    return {
      id: row.id,
      name: row.name,
      iconName: row.iconName,
      minVisits: row.minVisits,
      discountPercentage: row.discountPercentage,
      perkDescription: row.perkDescription,
      badgeColor: row.badgeColor,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
      deletedAt: row.deletedAt
    };
  }
  async createTier(input) {
    const id = uuidv7();
    const now = /* @__PURE__ */ new Date();
    const insertedRows = await this.database.insert(loyaltyTiers).values({
      id,
      name: input.name,
      iconName: input.iconName,
      minVisits: input.minVisits,
      discountPercentage: input.discountPercentage,
      perkDescription: input.perkDescription,
      badgeColor: input.badgeColor,
      createdAt: now,
      updatedAt: now,
      deletedAt: null
    }).returning();
    const row = insertedRows[0];
    if (!row) {
      throw new Error("Gagal menyimpan tier loyalitas baru");
    }
    return {
      id: row.id,
      name: row.name,
      iconName: row.iconName,
      minVisits: row.minVisits,
      discountPercentage: row.discountPercentage,
      perkDescription: row.perkDescription,
      badgeColor: row.badgeColor,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
      deletedAt: row.deletedAt
    };
  }
  async updateTier(id, input) {
    const updateData = {
      updatedAt: /* @__PURE__ */ new Date()
    };
    if (input.name !== void 0) updateData.name = input.name;
    if (input.iconName !== void 0) updateData.iconName = input.iconName;
    if (input.minVisits !== void 0) updateData.minVisits = input.minVisits;
    if (input.discountPercentage !== void 0) updateData.discountPercentage = input.discountPercentage;
    if (input.perkDescription !== void 0) updateData.perkDescription = input.perkDescription;
    if (input.badgeColor !== void 0) updateData.badgeColor = input.badgeColor;
    const updatedRows = await this.database.update(loyaltyTiers).set(updateData).where(and(eq(loyaltyTiers.id, id), isNull(loyaltyTiers.deletedAt))).returning();
    const row = updatedRows[0];
    if (!row) return null;
    return {
      id: row.id,
      name: row.name,
      iconName: row.iconName,
      minVisits: row.minVisits,
      discountPercentage: row.discountPercentage,
      perkDescription: row.perkDescription,
      badgeColor: row.badgeColor,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
      deletedAt: row.deletedAt
    };
  }
  async deleteTier(id) {
    const now = /* @__PURE__ */ new Date();
    const result = await this.database.update(loyaltyTiers).set({ deletedAt: now, updatedAt: now }).where(and(eq(loyaltyTiers.id, id), isNull(loyaltyTiers.deletedAt))).returning({ id: loyaltyTiers.id });
    return result.length > 0;
  }
}
const repo = new DrizzleCustomerRepository(db);
const GET = async ({ url }) => {
  try {
    const searchQuery = url.searchParams.get("q") || void 0;
    const customers2 = await repo.findAllCustomers(searchQuery);
    return json(customers2);
  } catch (error) {
    console.error("[customers GET]", error);
    return json({ error: "Gagal mengambil data pelanggan" }, { status: 500 });
  }
};
const POST = async ({ request }) => {
  try {
    const input = await request.json();
    const customer = await repo.createCustomer(input);
    return json(customer, { status: 201 });
  } catch (error) {
    console.error("[customers POST]", error);
    return json({ error: "Gagal membuat pelanggan baru" }, { status: 500 });
  }
};

export { GET, POST };
//# sourceMappingURL=_server.ts-BzdsJMmf.js.map
