import type { StockOpnameRepositoryPort } from '$lib/core/ports/stock-opname-repository.port';
import type {
  StockOpnameEntity,
  CreateStockOpnameInput,
  StockOpnameFilterParams
} from '$lib/core/domain/stock-opname.domain';
import type { PaginatedResult } from '$lib/core/domain/common.domain';
import { generateEntityId } from '$lib/core/domain/common.domain';
import { LocalStorageIngredientRepository } from './local-storage-ingredient.repository';
import { simulateNetworkDelay } from '$lib/shared/utils/delay.util';

const OPNAME_STORAGE_KEY = 'warmindo_pos_stock_opnames';

export class LocalStorageStockOpnameRepository implements StockOpnameRepositoryPort {
  private memoryOpnames: Map<string, StockOpnameEntity> = new Map();
  private ingredientRepo: LocalStorageIngredientRepository;

  constructor(ingredientRepo?: LocalStorageIngredientRepository) {
    this.ingredientRepo = ingredientRepo ?? new LocalStorageIngredientRepository();
    this.ensureInitialized();
  }

  private isBrowser(): boolean {
    return typeof window !== 'undefined' && typeof localStorage !== 'undefined';
  }

  private ensureInitialized(): void {
    if (this.isBrowser()) {
      if (!localStorage.getItem(OPNAME_STORAGE_KEY)) {
        localStorage.setItem(OPNAME_STORAGE_KEY, JSON.stringify([]));
      }
    }
  }

  private getOpnamesFromStorage(): StockOpnameEntity[] {
    if (this.isBrowser()) {
      const raw = localStorage.getItem(OPNAME_STORAGE_KEY);
      if (!raw) return [];
      try {
        const parsed = JSON.parse(raw) as Array<
          StockOpnameEntity & { createdAt: string; updatedAt: string; deletedAt?: string | null }
        >;
        return parsed.map((item) => ({
          ...item,
          createdAt: new Date(item.createdAt),
          updatedAt: new Date(item.updatedAt),
          deletedAt: item.deletedAt ? new Date(item.deletedAt) : null
        }));
      } catch (errorRaw: unknown) {
        const error = errorRaw instanceof Error ? errorRaw : new Error(String(errorRaw));
        console.error('Failed to parse stock opnames from localStorage:', error.message);
        return [];
      }
    }
    return Array.from(this.memoryOpnames.values());
  }

  private saveOpnamesToStorage(opnames: StockOpnameEntity[]): void {
    if (this.isBrowser()) {
      localStorage.setItem(OPNAME_STORAGE_KEY, JSON.stringify(opnames));
    } else {
      this.memoryOpnames.clear();
      opnames.forEach((o) => this.memoryOpnames.set(o.id, { ...o }));
    }
  }

  async findById(id: string): Promise<StockOpnameEntity | null> {
    await simulateNetworkDelay();
    const list = this.getOpnamesFromStorage();
    const item = list.find((o) => o.id === id && o.deletedAt === null);
    return item ? { ...item } : null;
  }

  async findByIngredientId(ingredientId: string, limit?: number): Promise<StockOpnameEntity[]> {
    await simulateNetworkDelay();
    const list = this.getOpnamesFromStorage().filter(
      (o) => o.ingredientId === ingredientId && o.deletedAt === null
    );
    list.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
    return limit ? list.slice(0, limit) : list;
  }

  async findPaginated(filter: StockOpnameFilterParams): Promise<PaginatedResult<StockOpnameEntity>> {
    await simulateNetworkDelay();
    let list = this.getOpnamesFromStorage().filter((o) => o.deletedAt === null);

    if (filter.startDate) {
      const startTime = new Date(filter.startDate).getTime();
      list = list.filter((o) => o.createdAt.getTime() >= startTime);
    }

    if (filter.endDate) {
      const endTime = new Date(filter.endDate).getTime();
      list = list.filter((o) => o.createdAt.getTime() <= endTime);
    }

    if (filter.ingredientId) {
      list = list.filter((o) => o.ingredientId === filter.ingredientId);
    }

    if (filter.reason) {
      list = list.filter((o) => o.reason === filter.reason);
    }

    list.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());

    const totalCount = list.length;
    const page = Math.max(1, filter.page ?? 1);
    const pageSize = Math.max(1, filter.pageSize ?? 20);
    const totalPages = Math.ceil(totalCount / pageSize) || 1;

    const startIndex = (page - 1) * pageSize;
    const items = list.slice(startIndex, startIndex + pageSize);

    return {
      items,
      totalCount,
      page,
      pageSize,
      totalPages
    };
  }

  async create(input: CreateStockOpnameInput): Promise<StockOpnameEntity> {
    await simulateNetworkDelay();
    const ingredient = await this.ingredientRepo.findById(input.ingredientId);
    if (!ingredient) {
      throw new Error(`Bahan baku dengan ID ${input.ingredientId} tidak ditemukan`);
    }

    const systemStock = ingredient.currentStock;
    const physicalStock = input.physicalStock;
    const discrepancyQuantity = physicalStock - systemStock;
    const now = new Date();

    const newOpname: StockOpnameEntity = {
      id: generateEntityId(),
      ingredientId: ingredient.id,
      ingredientName: ingredient.name,
      unit: ingredient.unit,
      systemStock,
      physicalStock,
      discrepancyQuantity,
      reason: input.reason,
      adjustedByUserId: input.adjustedByUserId,
      adjustedByUserName: input.adjustedByUserName,
      notes: input.notes,
      createdAt: now,
      updatedAt: now,
      deletedAt: null
    };

    // Update the ingredient stock to match physical count exactly
    await this.ingredientRepo.setExactStock(ingredient.id, physicalStock);

    const list = this.getOpnamesFromStorage();
    list.push(newOpname);
    this.saveOpnamesToStorage(list);

    return { ...newOpname };
  }

  async softDelete(id: string): Promise<boolean> {
    await simulateNetworkDelay();
    const list = this.getOpnamesFromStorage();
    const index = list.findIndex((o) => o.id === id && o.deletedAt === null);
    if (index === -1) return false;

    const existing = list[index];
    if (!existing) return false;

    list[index] = {
      ...existing,
      deletedAt: new Date(),
      updatedAt: new Date()
    };
    this.saveOpnamesToStorage(list);
    return true;
  }
}
