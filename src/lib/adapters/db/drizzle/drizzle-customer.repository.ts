import { eq, and, isNull, or, ilike, desc, asc } from 'drizzle-orm';
import type { CustomerRepositoryPort } from '$lib/core/ports/customer-repository.port';
import type {
  CustomerEntity,
  CreateCustomerInput,
  UpdateCustomerInput,
  LoyaltyTierEntity,
  CreateLoyaltyTierInput,
  UpdateLoyaltyTierInput
} from '$lib/core/domain/customer.domain';
import { db, type AppDatabase } from '../postgres-client';
import { customers, loyaltyTiers } from '../schema';
import { uuidv7 } from 'uuidv7';

export class DrizzleCustomerRepository implements CustomerRepositoryPort {
  constructor(private readonly database: AppDatabase = db) {}

  async findCustomerById(id: string): Promise<CustomerEntity | null> {
    const rows = await this.database
      .select()
      .from(customers)
      .where(and(eq(customers.id, id), isNull(customers.deletedAt)))
      .limit(1);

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

  async findCustomerByPhone(phoneNumber: string): Promise<CustomerEntity | null> {
    const rows = await this.database
      .select()
      .from(customers)
      .where(and(eq(customers.phoneNumber, phoneNumber), isNull(customers.deletedAt)))
      .limit(1);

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

  async findAllCustomers(searchQuery?: string): Promise<CustomerEntity[]> {
    const conditions = [isNull(customers.deletedAt)];

    if (searchQuery && searchQuery.trim().length > 0) {
      const q = `%${searchQuery.trim()}%`;
      conditions.push(or(ilike(customers.name, q), ilike(customers.phoneNumber, q))!);
    }

    const rows = await this.database
      .select()
      .from(customers)
      .where(and(...conditions))
      .orderBy(desc(customers.createdAt));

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

  async createCustomer(input: CreateCustomerInput): Promise<CustomerEntity> {
    const tiers = await this.findAllTiers();
    const defaultTierId = input.tierId || (tiers[0] ? tiers[0].id : uuidv7());
    const id = uuidv7();
    const now = new Date();

    const insertedRows = await this.database
      .insert(customers)
      .values({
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
      })
      .returning();

    const row = insertedRows[0];
    if (!row) {
      throw new Error('Gagal menyimpan data pelanggan baru');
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

  async updateCustomer(id: string, input: UpdateCustomerInput): Promise<CustomerEntity | null> {
    const updateData: {
      name?: string;
      phoneNumber?: string;
      tierId?: string;
      totalVisits?: number;
      totalSpent?: number;
      lastVisitAt?: Date | null;
      updatedAt: Date;
    } = {
      updatedAt: new Date()
    };

    if (input.name !== undefined) updateData.name = input.name;
    if (input.phoneNumber !== undefined) updateData.phoneNumber = input.phoneNumber;
    if (input.tierId !== undefined) updateData.tierId = input.tierId;
    if (input.totalVisits !== undefined) updateData.totalVisits = input.totalVisits;
    if (input.totalSpent !== undefined) updateData.totalSpent = input.totalSpent;
    if (input.lastVisitAt !== undefined) updateData.lastVisitAt = input.lastVisitAt;

    const updatedRows = await this.database
      .update(customers)
      .set(updateData)
      .where(and(eq(customers.id, id), isNull(customers.deletedAt)))
      .returning();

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

  async recordCustomerVisit(id: string, spentAmount: number): Promise<CustomerEntity | null> {
    const customer = await this.findCustomerById(id);
    if (!customer) return null;

    const newTotalVisits = customer.totalVisits + 1;
    const newTotalSpent = customer.totalSpent + spentAmount;

    // Recalculate tier based on total visits
    const tiers = await this.findAllTiers();
    const eligibleTiers = [...tiers].sort((a, b) => b.minVisits - a.minVisits);
    const matchedTier = eligibleTiers.find((t) => newTotalVisits >= t.minVisits) || tiers[0];

    return this.updateCustomer(id, {
      totalVisits: newTotalVisits,
      totalSpent: newTotalSpent,
      tierId: matchedTier ? matchedTier.id : customer.tierId,
      lastVisitAt: new Date()
    });
  }

  async softDeleteCustomer(id: string): Promise<boolean> {
    const now = new Date();
    const result = await this.database
      .update(customers)
      .set({ deletedAt: now, updatedAt: now })
      .where(and(eq(customers.id, id), isNull(customers.deletedAt)))
      .returning({ id: customers.id });

    return result.length > 0;
  }

  async findAllTiers(): Promise<LoyaltyTierEntity[]> {
    const rows = await this.database
      .select()
      .from(loyaltyTiers)
      .where(isNull(loyaltyTiers.deletedAt))
      .orderBy(asc(loyaltyTiers.minVisits));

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

  async findTierById(id: string): Promise<LoyaltyTierEntity | null> {
    const rows = await this.database
      .select()
      .from(loyaltyTiers)
      .where(and(eq(loyaltyTiers.id, id), isNull(loyaltyTiers.deletedAt)))
      .limit(1);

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

  async createTier(input: CreateLoyaltyTierInput): Promise<LoyaltyTierEntity> {
    const id = uuidv7();
    const now = new Date();

    const insertedRows = await this.database
      .insert(loyaltyTiers)
      .values({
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
      })
      .returning();

    const row = insertedRows[0];
    if (!row) {
      throw new Error('Gagal menyimpan tier loyalitas baru');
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

  async updateTier(id: string, input: UpdateLoyaltyTierInput): Promise<LoyaltyTierEntity | null> {
    const updateData: {
      name?: string;
      iconName?: string;
      minVisits?: number;
      discountPercentage?: number;
      perkDescription?: string;
      badgeColor?: string;
      updatedAt: Date;
    } = {
      updatedAt: new Date()
    };

    if (input.name !== undefined) updateData.name = input.name;
    if (input.iconName !== undefined) updateData.iconName = input.iconName;
    if (input.minVisits !== undefined) updateData.minVisits = input.minVisits;
    if (input.discountPercentage !== undefined) updateData.discountPercentage = input.discountPercentage;
    if (input.perkDescription !== undefined) updateData.perkDescription = input.perkDescription;
    if (input.badgeColor !== undefined) updateData.badgeColor = input.badgeColor;

    const updatedRows = await this.database
      .update(loyaltyTiers)
      .set(updateData)
      .where(and(eq(loyaltyTiers.id, id), isNull(loyaltyTiers.deletedAt)))
      .returning();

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

  async deleteTier(id: string): Promise<boolean> {
    const now = new Date();
    const result = await this.database
      .update(loyaltyTiers)
      .set({ deletedAt: now, updatedAt: now })
      .where(and(eq(loyaltyTiers.id, id), isNull(loyaltyTiers.deletedAt)))
      .returning({ id: loyaltyTiers.id });

    return result.length > 0;
  }
}
