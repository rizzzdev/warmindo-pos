import type { CustomerRepositoryPort } from '$lib/core/ports/customer-repository.port';
import type {
  CustomerEntity,
  CreateCustomerInput,
  UpdateCustomerInput,
  LoyaltyTierEntity,
  CreateLoyaltyTierInput,
  UpdateLoyaltyTierInput
} from '$lib/core/domain/customer.domain';
import { generateEntityId } from '$lib/core/domain/common.domain';

const CUSTOMERS_KEY = 'warmindo_pos_customers';
const TIERS_KEY = 'warmindo_pos_tiers';

const INITIAL_TIERS: LoyaltyTierEntity[] = [
  {
    id: '019543e0-0000-7000-8000-000000000010',
    name: 'Warga Biasa',
    iconName: 'military_tech',
    minVisits: 0,
    discountPercentage: 0,
    perkDescription: 'Harga normal & senyuman ramah kasir',
    badgeColor: 'slate',
    createdAt: new Date('2025-01-01T00:00:00Z'),
    updatedAt: new Date('2025-01-01T00:00:00Z'),
    deletedAt: null
  },
  {
    id: '019543e0-0000-7000-8000-000000000011',
    name: 'Pelanggan Setia',
    iconName: 'workspace_premium',
    minVisits: 5,
    discountPercentage: 5,
    perkDescription: 'Diskon 5% tiap makan di tempat',
    badgeColor: 'amber',
    createdAt: new Date('2025-01-01T00:00:00Z'),
    updatedAt: new Date('2025-01-01T00:00:00Z'),
    deletedAt: null
  },
  {
    id: '019543e0-0000-7000-8000-000000000012',
    name: 'Sultan Warmindo',
    iconName: 'diamond',
    minVisits: 15,
    discountPercentage: 10,
    perkDescription: 'Diskon 10% + Es Teh Manis gratis per transaksi',
    badgeColor: 'purple',
    createdAt: new Date('2025-01-01T00:00:00Z'),
    updatedAt: new Date('2025-01-01T00:00:00Z'),
    deletedAt: null
  }
];

const INITIAL_CUSTOMERS: CustomerEntity[] = [
  {
    id: '019543e0-0000-7000-8000-000000000020',
    name: 'Dimas Aditya',
    phoneNumber: '081234567890',
    tierId: '019543e0-0000-7000-8000-000000000011',
    totalVisits: 8,
    totalSpent: 160000,
    lastVisitAt: new Date('2025-08-28T12:00:00Z'),
    createdAt: new Date('2025-01-01T00:00:00Z'),
    updatedAt: new Date('2025-08-28T12:00:00Z'),
    deletedAt: null
  },
  {
    id: '019543e0-0000-7000-8000-000000000021',
    name: 'Siti Rahmawati',
    phoneNumber: '085712345678',
    tierId: '019543e0-0000-7000-8000-000000000012',
    totalVisits: 22,
    totalSpent: 450000,
    lastVisitAt: new Date('2025-08-29T18:30:00Z'),
    createdAt: new Date('2025-01-01T00:00:00Z'),
    updatedAt: new Date('2025-08-29T18:30:00Z'),
    deletedAt: null
  }
];

export class LocalStorageCustomerRepository implements CustomerRepositoryPort {
  private memoryCustomers: Map<string, CustomerEntity> = new Map();
  private memoryTiers: Map<string, LoyaltyTierEntity> = new Map();

  constructor() {
    this.ensureInitialized();
  }

  private isBrowser(): boolean {
    return typeof window !== 'undefined' && typeof localStorage !== 'undefined';
  }

  private ensureInitialized(): void {
    if (this.isBrowser()) {
      if (!localStorage.getItem(TIERS_KEY)) {
        localStorage.setItem(TIERS_KEY, JSON.stringify(INITIAL_TIERS));
      }
      if (!localStorage.getItem(CUSTOMERS_KEY)) {
        localStorage.setItem(CUSTOMERS_KEY, JSON.stringify(INITIAL_CUSTOMERS));
      }
    } else {
      if (this.memoryTiers.size === 0) {
        INITIAL_TIERS.forEach((t) => this.memoryTiers.set(t.id, { ...t }));
      }
      if (this.memoryCustomers.size === 0) {
        INITIAL_CUSTOMERS.forEach((c) => this.memoryCustomers.set(c.id, { ...c }));
      }
    }
  }

  private getCustomersFromStorage(): CustomerEntity[] {
    if (this.isBrowser()) {
      const raw = localStorage.getItem(CUSTOMERS_KEY);
      if (!raw) return [];
      try {
        const parsed = JSON.parse(raw) as Array<CustomerEntity & { createdAt: string; updatedAt: string; deletedAt?: string | null; lastVisitAt?: string | null }>;
        return parsed.map((item) => ({
          ...item,
          createdAt: new Date(item.createdAt),
          updatedAt: new Date(item.updatedAt),
          deletedAt: item.deletedAt ? new Date(item.deletedAt) : null,
          lastVisitAt: item.lastVisitAt ? new Date(item.lastVisitAt) : null
        }));
      } catch (errorRaw: unknown) {
        const error = errorRaw instanceof Error ? errorRaw : new Error(String(errorRaw));
        console.error('Failed to parse customers from localStorage:', error.message);
        return [];
      }
    }
    return Array.from(this.memoryCustomers.values());
  }

  private saveCustomersToStorage(customers: CustomerEntity[]): void {
    if (this.isBrowser()) {
      localStorage.setItem(CUSTOMERS_KEY, JSON.stringify(customers));
    } else {
      this.memoryCustomers.clear();
      customers.forEach((c) => this.memoryCustomers.set(c.id, { ...c }));
    }
  }

  private getTiersFromStorage(): LoyaltyTierEntity[] {
    if (this.isBrowser()) {
      const raw = localStorage.getItem(TIERS_KEY);
      if (!raw) return [];
      try {
        const parsed = JSON.parse(raw) as Array<LoyaltyTierEntity & { createdAt: string; updatedAt: string; deletedAt?: string | null }>;
        return parsed.map((item) => ({
          ...item,
          createdAt: new Date(item.createdAt),
          updatedAt: new Date(item.updatedAt),
          deletedAt: item.deletedAt ? new Date(item.deletedAt) : null
        }));
      } catch (errorRaw: unknown) {
        const error = errorRaw instanceof Error ? errorRaw : new Error(String(errorRaw));
        console.error('Failed to parse tiers from localStorage:', error.message);
        return [];
      }
    }
    return Array.from(this.memoryTiers.values());
  }

  private saveTiersToStorage(tiers: LoyaltyTierEntity[]): void {
    if (this.isBrowser()) {
      localStorage.setItem(TIERS_KEY, JSON.stringify(tiers));
    } else {
      this.memoryTiers.clear();
      tiers.forEach((t) => this.memoryTiers.set(t.id, { ...t }));
    }
  }

  async findCustomerById(id: string): Promise<CustomerEntity | null> {
    const list = this.getCustomersFromStorage();
    const customer = list.find((c) => c.id === id && c.deletedAt === null);
    return customer ? { ...customer } : null;
  }

  async findCustomerByPhone(phoneNumber: string): Promise<CustomerEntity | null> {
    const list = this.getCustomersFromStorage();
    const customer = list.find((c) => c.phoneNumber === phoneNumber && c.deletedAt === null);
    return customer ? { ...customer } : null;
  }

  async findAllCustomers(searchQuery?: string): Promise<CustomerEntity[]> {
    let list = this.getCustomersFromStorage().filter((c) => c.deletedAt === null);
    if (searchQuery && searchQuery.trim().length > 0) {
      const query = searchQuery.toLowerCase().trim();
      list = list.filter((c) => c.name.toLowerCase().includes(query) || c.phoneNumber.includes(query));
    }
    return list;
  }

  async createCustomer(input: CreateCustomerInput): Promise<CustomerEntity> {
    const list = this.getCustomersFromStorage();
    const tiers = await this.findAllTiers();
    const defaultTierId = input.tierId || (tiers[0] ? tiers[0].id : 'default');

    const now = new Date();
    const newCustomer: CustomerEntity = {
      id: generateEntityId(),
      name: input.name,
      phoneNumber: input.phoneNumber,
      tierId: defaultTierId,
      totalVisits: 0,
      totalSpent: 0,
      lastVisitAt: null,
      createdAt: now,
      updatedAt: now,
      deletedAt: null
    };

    list.push(newCustomer);
    this.saveCustomersToStorage(list);
    return { ...newCustomer };
  }

  async updateCustomer(id: string, input: UpdateCustomerInput): Promise<CustomerEntity | null> {
    const list = this.getCustomersFromStorage();
    const index = list.findIndex((c) => c.id === id && c.deletedAt === null);
    if (index === -1) return null;

    const existing = list[index];
    if (!existing) return null;

    const updated: CustomerEntity = {
      ...existing,
      name: input.name ?? existing.name,
      phoneNumber: input.phoneNumber ?? existing.phoneNumber,
      tierId: input.tierId ?? existing.tierId,
      totalVisits: input.totalVisits ?? existing.totalVisits,
      totalSpent: input.totalSpent ?? existing.totalSpent,
      lastVisitAt: input.lastVisitAt !== undefined ? input.lastVisitAt : existing.lastVisitAt,
      updatedAt: new Date()
    };

    list[index] = updated;
    this.saveCustomersToStorage(list);
    return { ...updated };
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
    const list = this.getCustomersFromStorage();
    const index = list.findIndex((c) => c.id === id && c.deletedAt === null);
    if (index === -1) return false;

    const existing = list[index];
    if (!existing) return false;

    list[index] = {
      ...existing,
      deletedAt: new Date(),
      updatedAt: new Date()
    };
    this.saveCustomersToStorage(list);
    return true;
  }

  async findAllTiers(): Promise<LoyaltyTierEntity[]> {
    const list = this.getTiersFromStorage();
    return list.filter((t) => t.deletedAt === null).sort((a, b) => a.minVisits - b.minVisits);
  }

  async findTierById(id: string): Promise<LoyaltyTierEntity | null> {
    const list = this.getTiersFromStorage();
    const tier = list.find((t) => t.id === id && t.deletedAt === null);
    return tier ? { ...tier } : null;
  }

  async createTier(input: CreateLoyaltyTierInput): Promise<LoyaltyTierEntity> {
    const list = this.getTiersFromStorage();
    const now = new Date();
    const newTier: LoyaltyTierEntity = {
      id: generateEntityId(),
      name: input.name,
      iconName: input.iconName,
      minVisits: input.minVisits,
      discountPercentage: input.discountPercentage,
      perkDescription: input.perkDescription,
      badgeColor: input.badgeColor,
      createdAt: now,
      updatedAt: now,
      deletedAt: null
    };
    list.push(newTier);
    this.saveTiersToStorage(list);
    return { ...newTier };
  }

  async updateTier(id: string, input: UpdateLoyaltyTierInput): Promise<LoyaltyTierEntity | null> {
    const list = this.getTiersFromStorage();
    const index = list.findIndex((t) => t.id === id && t.deletedAt === null);
    if (index === -1) return null;

    const existing = list[index];
    if (!existing) return null;

    const updated: LoyaltyTierEntity = {
      ...existing,
      name: input.name ?? existing.name,
      iconName: input.iconName ?? existing.iconName,
      minVisits: input.minVisits ?? existing.minVisits,
      discountPercentage: input.discountPercentage ?? existing.discountPercentage,
      perkDescription: input.perkDescription ?? existing.perkDescription,
      badgeColor: input.badgeColor ?? existing.badgeColor,
      updatedAt: new Date()
    };

    list[index] = updated;
    this.saveTiersToStorage(list);
    return { ...updated };
  }

  async deleteTier(id: string): Promise<boolean> {
    const list = this.getTiersFromStorage();
    const index = list.findIndex((t) => t.id === id && t.deletedAt === null);
    if (index === -1) return false;

    const existing = list[index];
    if (!existing) return false;

    list[index] = {
      ...existing,
      deletedAt: new Date(),
      updatedAt: new Date()
    };
    this.saveTiersToStorage(list);
    return true;
  }
}
