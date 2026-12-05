import type {
  IngredientRepositoryPort,
  IngredientFilterParams
} from '$lib/core/ports/ingredient-repository.port';
import type {
  IngredientEntity,
  CreateIngredientInput,
  UpdateIngredientInput
} from '$lib/core/domain/ingredient.domain';
import { computeStockStatus } from '$lib/core/domain/ingredient.domain';
import { generateEntityId } from '$lib/core/domain/common.domain';
import { simulateNetworkDelay } from '$lib/shared/utils/delay.util';

const STORAGE_KEY = 'warmindo_pos_ingredients';

const INITIAL_INGREDIENTS: IngredientEntity[] = [
  {
    id: '019543e0-0000-7000-8000-000000000030',
    name: 'Indomie Goreng Original',
    category: 'noodle',
    unit: 'pack',
    currentStock: 48,
    minimumStockThreshold: 10,
    costPerUnit: 3100,
    status: 'safe',
    createdAt: new Date('2025-01-01T00:00:00Z'),
    updatedAt: new Date('2025-01-01T00:00:00Z'),
    deletedAt: null
  },
  {
    id: '019543e0-0000-7000-8000-000000000031',
    name: 'Indomie Kuah Ayam Bawang',
    category: 'noodle',
    unit: 'pack',
    currentStock: 35,
    minimumStockThreshold: 10,
    costPerUnit: 3100,
    status: 'safe',
    createdAt: new Date('2025-01-01T00:00:00Z'),
    updatedAt: new Date('2025-01-01T00:00:00Z'),
    deletedAt: null
  },
  {
    id: '019543e0-0000-7000-8000-000000000032',
    name: 'Indomie Kuah Soto Mie',
    category: 'noodle',
    unit: 'pack',
    currentStock: 8,
    minimumStockThreshold: 10,
    costPerUnit: 3100,
    status: 'low',
    createdAt: new Date('2025-01-01T00:00:00Z'),
    updatedAt: new Date('2025-01-01T00:00:00Z'),
    deletedAt: null
  },
  {
    id: '019543e0-0000-7000-8000-000000000033',
    name: 'Telur Ayam Segar',
    category: 'egg',
    unit: 'pcs',
    currentStock: 60,
    minimumStockThreshold: 15,
    costPerUnit: 2000,
    status: 'safe',
    createdAt: new Date('2025-01-01T00:00:00Z'),
    updatedAt: new Date('2025-01-01T00:00:00Z'),
    deletedAt: null
  },
  {
    id: '019543e0-0000-7000-8000-000000000034',
    name: 'Keju Cheddar Parut',
    category: 'topping',
    unit: 'gram',
    currentStock: 450,
    minimumStockThreshold: 100,
    costPerUnit: 40,
    status: 'safe',
    createdAt: new Date('2025-01-01T00:00:00Z'),
    updatedAt: new Date('2025-01-01T00:00:00Z'),
    deletedAt: null
  },
  {
    id: '019543e0-0000-7000-8000-000000000035',
    name: 'Kornet Sapi Olahan',
    category: 'topping',
    unit: 'gram',
    currentStock: 320,
    minimumStockThreshold: 80,
    costPerUnit: 55,
    status: 'safe',
    createdAt: new Date('2025-01-01T00:00:00Z'),
    updatedAt: new Date('2025-01-01T00:00:00Z'),
    deletedAt: null
  },
  {
    id: '019543e0-0000-7000-8000-000000000036',
    name: 'Sawi Hijau & Daun Bawang',
    category: 'vegetable',
    unit: 'gram',
    currentStock: 800,
    minimumStockThreshold: 200,
    costPerUnit: 15,
    status: 'safe',
    createdAt: new Date('2025-01-01T00:00:00Z'),
    updatedAt: new Date('2025-01-01T00:00:00Z'),
    deletedAt: null
  },
  {
    id: '019543e0-0000-7000-8000-000000000037',
    name: 'Cabai Rawit Merah (Giling)',
    category: 'condiment',
    unit: 'gram',
    currentStock: 250,
    minimumStockThreshold: 50,
    costPerUnit: 45,
    status: 'safe',
    createdAt: new Date('2025-01-01T00:00:00Z'),
    updatedAt: new Date('2025-01-01T00:00:00Z'),
    deletedAt: null
  },
  {
    id: '019543e0-0000-7000-8000-000000000038',
    name: 'Teh Celup Sariwangi',
    category: 'beverage_base',
    unit: 'pcs',
    currentStock: 80,
    minimumStockThreshold: 20,
    costPerUnit: 350,
    status: 'safe',
    createdAt: new Date('2025-01-01T00:00:00Z'),
    updatedAt: new Date('2025-01-01T00:00:00Z'),
    deletedAt: null
  },
  {
    id: '019543e0-0000-7000-8000-000000000039',
    name: 'Sachet Kopi Hitam GoodDay',
    category: 'beverage_base',
    unit: 'pcs',
    currentStock: 50,
    minimumStockThreshold: 15,
    costPerUnit: 1500,
    status: 'safe',
    createdAt: new Date('2025-01-01T00:00:00Z'),
    updatedAt: new Date('2025-01-01T00:00:00Z'),
    deletedAt: null
  }
];

export class LocalStorageIngredientRepository implements IngredientRepositoryPort {
  private memoryFallback: Map<string, IngredientEntity> = new Map();

  constructor() {
    this.ensureInitialized();
  }

  private isBrowser(): boolean {
    return typeof window !== 'undefined' && typeof localStorage !== 'undefined';
  }

  private ensureInitialized(): void {
    if (this.isBrowser()) {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (!stored) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_INGREDIENTS));
      }
    } else {
      if (this.memoryFallback.size === 0) {
        INITIAL_INGREDIENTS.forEach((item) => this.memoryFallback.set(item.id, { ...item }));
      }
    }
  }

  private getAllFromStorage(): IngredientEntity[] {
    if (this.isBrowser()) {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      try {
        const parsed = JSON.parse(raw) as Array<IngredientEntity & { createdAt: string; updatedAt: string; deletedAt?: string | null }>;
        return parsed.map((item) => ({
          ...item,
          createdAt: new Date(item.createdAt),
          updatedAt: new Date(item.updatedAt),
          deletedAt: item.deletedAt ? new Date(item.deletedAt) : null
        }));
      } catch (errorRaw: unknown) {
        const error = errorRaw instanceof Error ? errorRaw : new Error(String(errorRaw));
        console.error('Failed to parse ingredients from localStorage:', error.message);
        return [];
      }
    }
    return Array.from(this.memoryFallback.values());
  }

  private saveToStorage(items: IngredientEntity[]): void {
    if (this.isBrowser()) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } else {
      this.memoryFallback.clear();
      items.forEach((item) => this.memoryFallback.set(item.id, { ...item }));
    }
  }

  async findById(id: string): Promise<IngredientEntity | null> {
    await simulateNetworkDelay();
    const list = this.getAllFromStorage();
    const item = list.find((i) => i.id === id && i.deletedAt === null);
    return item ? { ...item } : null;
  }

  async findByName(name: string): Promise<IngredientEntity | null> {
    await simulateNetworkDelay();
    const list = this.getAllFromStorage();
    const item = list.find((i) => i.name.toLowerCase() === name.toLowerCase() && i.deletedAt === null);
    return item ? { ...item } : null;
  }

  async findAll(filter?: IngredientFilterParams): Promise<IngredientEntity[]> {
    await simulateNetworkDelay();
    let list = this.getAllFromStorage().filter((i) => i.deletedAt === null);

    if (filter) {
      if (filter.category) {
        list = list.filter((i) => i.category === filter.category);
      }
      if (filter.status) {
        list = list.filter((i) => i.status === filter.status);
      }
      if (filter.lowStockOnly) {
        list = list.filter((i) => i.status === 'low' || i.status === 'out_of_stock');
      }
      if (filter.searchQuery && filter.searchQuery.trim().length > 0) {
        const query = filter.searchQuery.toLowerCase().trim();
        list = list.filter((i) => i.name.toLowerCase().includes(query));
      }
    }

    return list;
  }

  async create(input: CreateIngredientInput): Promise<IngredientEntity> {
    await simulateNetworkDelay();
    const list = this.getAllFromStorage();
    const now = new Date();
    const status = computeStockStatus(input.currentStock, input.minimumStockThreshold);

    const newItem: IngredientEntity = {
      id: generateEntityId(),
      name: input.name,
      category: input.category,
      unit: input.unit,
      currentStock: input.currentStock,
      minimumStockThreshold: input.minimumStockThreshold,
      costPerUnit: input.costPerUnit,
      status: status,
      createdAt: now,
      updatedAt: now,
      deletedAt: null
    };

    list.push(newItem);
    this.saveToStorage(list);
    return { ...newItem };
  }

  async update(id: string, input: UpdateIngredientInput): Promise<IngredientEntity | null> {
    await simulateNetworkDelay();
    const list = this.getAllFromStorage();
    const index = list.findIndex((i) => i.id === id && i.deletedAt === null);
    if (index === -1) return null;

    const existing = list[index];
    if (!existing) return null;

    const newStock = input.currentStock !== undefined ? input.currentStock : existing.currentStock;
    const newThreshold =
      input.minimumStockThreshold !== undefined
        ? input.minimumStockThreshold
        : existing.minimumStockThreshold;

    const newStatus = input.status ?? computeStockStatus(newStock, newThreshold);

    const updatedItem: IngredientEntity = {
      ...existing,
      name: input.name ?? existing.name,
      category: input.category ?? existing.category,
      unit: input.unit ?? existing.unit,
      currentStock: newStock,
      minimumStockThreshold: newThreshold,
      costPerUnit: input.costPerUnit ?? existing.costPerUnit,
      status: newStatus,
      updatedAt: new Date()
    };

    list[index] = updatedItem;
    this.saveToStorage(list);
    return { ...updatedItem };
  }

  async adjustStock(id: string, deltaAmount: number): Promise<IngredientEntity | null> {
    const existing = await this.findById(id);
    if (!existing) return null;

    const newStock = Math.max(0, existing.currentStock + deltaAmount);
    return this.update(id, {
      currentStock: newStock,
      status: computeStockStatus(newStock, existing.minimumStockThreshold)
    });
  }

  async setExactStock(id: string, newStock: number): Promise<IngredientEntity | null> {
    const existing = await this.findById(id);
    if (!existing) return null;

    return this.update(id, {
      currentStock: Math.max(0, newStock),
      status: computeStockStatus(newStock, existing.minimumStockThreshold)
    });
  }

  async softDelete(id: string): Promise<boolean> {
    await simulateNetworkDelay();
    const list = this.getAllFromStorage();
    const index = list.findIndex((i) => i.id === id && i.deletedAt === null);
    if (index === -1) return false;

    const existing = list[index];
    if (!existing) return false;

    list[index] = {
      ...existing,
      deletedAt: new Date(),
      updatedAt: new Date()
    };
    this.saveToStorage(list);
    return true;
  }
}
