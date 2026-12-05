import type {
  CashflowRepositoryPort
} from '$lib/core/ports/cashflow-repository.port';
import type {
  CashflowEntity,
  CreateCashflowInput,
  CashflowFilterParams,
  CashflowSummary
} from '$lib/core/domain/cashflow.domain';
import type { PaginatedResult } from '$lib/core/domain/common.domain';
import { generateEntityId } from '$lib/core/domain/common.domain';

const CASHFLOW_STORAGE_KEY = 'warmindo_pos_cashflows';

const INITIAL_CASHFLOWS: CashflowEntity[] = [
  {
    id: '019543e0-0000-7000-8000-000000000060',
    type: 'expense',
    category: 'raw_material_purchase',
    amount: 120000,
    description: 'Belanja sayur sawi & cabai rawit di pasar induk',
    cashierId: '019543e0-0000-7000-8000-000000000001',
    cashierName: 'Mas Agus (Owner)',
    shift: 'morning',
    referenceId: null,
    createdAt: new Date('2025-08-29T07:30:00Z'),
    updatedAt: new Date('2025-08-29T07:30:00Z'),
    deletedAt: null
  },
  {
    id: '019543e0-0000-7000-8000-000000000061',
    type: 'expense',
    category: 'operational_utilities',
    amount: 25000,
    description: 'Beli es batu kristal 2 karung',
    cashierId: '019543e0-0000-7000-8000-000000000002',
    cashierName: 'Budi Santoso',
    shift: 'morning',
    referenceId: null,
    createdAt: new Date('2025-08-29T10:15:00Z'),
    updatedAt: new Date('2025-08-29T10:15:00Z'),
    deletedAt: null
  }
];

export class LocalStorageCashflowRepository implements CashflowRepositoryPort {
  private memoryCashflows: Map<string, CashflowEntity> = new Map();

  constructor() {
    this.ensureInitialized();
  }

  private isBrowser(): boolean {
    return typeof window !== 'undefined' && typeof localStorage !== 'undefined';
  }

  private ensureInitialized(): void {
    if (this.isBrowser()) {
      if (!localStorage.getItem(CASHFLOW_STORAGE_KEY)) {
        localStorage.setItem(CASHFLOW_STORAGE_KEY, JSON.stringify(INITIAL_CASHFLOWS));
      }
    } else {
      if (this.memoryCashflows.size === 0) {
        INITIAL_CASHFLOWS.forEach((c) => this.memoryCashflows.set(c.id, { ...c }));
      }
    }
  }

  private getCashflowsFromStorage(): CashflowEntity[] {
    if (this.isBrowser()) {
      const raw = localStorage.getItem(CASHFLOW_STORAGE_KEY);
      if (!raw) return [];
      try {
        const parsed = JSON.parse(raw) as Array<
          CashflowEntity & { createdAt: string; updatedAt: string; deletedAt?: string | null }
        >;
        return parsed.map((item) => ({
          ...item,
          createdAt: new Date(item.createdAt),
          updatedAt: new Date(item.updatedAt),
          deletedAt: item.deletedAt ? new Date(item.deletedAt) : null
        }));
      } catch (errorRaw: unknown) {
        const error = errorRaw instanceof Error ? errorRaw : new Error(String(errorRaw));
        console.error('Failed to parse cashflows from localStorage:', error.message);
        return [];
      }
    }
    return Array.from(this.memoryCashflows.values());
  }

  private saveCashflowsToStorage(cashflows: CashflowEntity[]): void {
    if (this.isBrowser()) {
      localStorage.setItem(CASHFLOW_STORAGE_KEY, JSON.stringify(cashflows));
    } else {
      this.memoryCashflows.clear();
      cashflows.forEach((c) => this.memoryCashflows.set(c.id, { ...c }));
    }
  }

  async findById(id: string): Promise<CashflowEntity | null> {
    const list = this.getCashflowsFromStorage();
    const item = list.find((c) => c.id === id && c.deletedAt === null);
    return item ? { ...item } : null;
  }

  async findPaginated(filter: CashflowFilterParams): Promise<PaginatedResult<CashflowEntity>> {
    let list = this.getCashflowsFromStorage().filter((c) => c.deletedAt === null);

    if (filter.startDate) {
      const startTime = new Date(filter.startDate).getTime();
      list = list.filter((c) => c.createdAt.getTime() >= startTime);
    }

    if (filter.endDate) {
      const endTime = new Date(filter.endDate).getTime();
      list = list.filter((c) => c.createdAt.getTime() <= endTime);
    }

    if (filter.type) {
      list = list.filter((c) => c.type === filter.type);
    }

    if (filter.category) {
      list = list.filter((c) => c.category === filter.category);
    }

    if (filter.cashierId) {
      list = list.filter((c) => c.cashierId === filter.cashierId);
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

  async create(input: CreateCashflowInput): Promise<CashflowEntity> {
    const list = this.getCashflowsFromStorage();
    const now = new Date();

    const newCashflow: CashflowEntity = {
      id: generateEntityId(),
      type: input.type,
      category: input.category,
      amount: input.amount,
      description: input.description,
      cashierId: input.cashierId,
      cashierName: input.cashierName,
      shift: input.shift,
      referenceId: input.referenceId ?? null,
      createdAt: now,
      updatedAt: now,
      deletedAt: null
    };

    list.unshift(newCashflow);
    this.saveCashflowsToStorage(list);

    return { ...newCashflow };
  }

  async getSummary(startDate: Date, endDate: Date): Promise<CashflowSummary> {
    const list = this.getCashflowsFromStorage().filter((c) => c.deletedAt === null);
    const startTime = new Date(startDate).getTime();
    const endTime = new Date(endDate).getTime();

    const filtered = list.filter(
      (c) => c.createdAt.getTime() >= startTime && c.createdAt.getTime() <= endTime
    );

    let totalIncome = 0;
    let totalExpense = 0;

    for (const item of filtered) {
      if (item.type === 'income') {
        totalIncome += item.amount;
      } else {
        totalExpense += item.amount;
      }
    }

    return {
      totalIncome,
      totalExpense,
      netCash: totalIncome - totalExpense,
      periodStart: startDate,
      periodEnd: endDate
    };
  }

  async softDelete(id: string): Promise<boolean> {
    const list = this.getCashflowsFromStorage();
    const index = list.findIndex((c) => c.id === id && c.deletedAt === null);
    if (index === -1) return false;

    const existing = list[index];
    if (!existing) return false;

    list[index] = {
      ...existing,
      deletedAt: new Date(),
      updatedAt: new Date()
    };
    this.saveCashflowsToStorage(list);
    return true;
  }
}
