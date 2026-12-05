import { eq, and, isNull, desc, gte, lte, sql } from 'drizzle-orm';
import type {
  CashflowRepositoryPort
} from '$lib/core/ports/cashflow-repository.port';
import type {
  CashflowEntity,
  CreateCashflowInput,
  CashflowFilterParams,
  CashflowSummary,
  CashflowType,
  CashflowCategory
} from '$lib/core/domain/cashflow.domain';
import type { WorkShift } from '$lib/core/domain/user.domain';
import type { PaginatedResult } from '$lib/core/domain/common.domain';
import { db, type AppDatabase } from '../postgres-client';
import { cashflows } from '../schema';
import { uuidv7 } from 'uuidv7';

export class DrizzleCashflowRepository implements CashflowRepositoryPort {
  constructor(private readonly database: AppDatabase = db) {}

  async findById(id: string): Promise<CashflowEntity | null> {
    const rows = await this.database
      .select()
      .from(cashflows)
      .where(and(eq(cashflows.id, id), isNull(cashflows.deletedAt)))
      .limit(1);

    const row = rows[0];
    if (!row) return null;

    return {
      id: row.id,
      type: row.type as CashflowType,
      category: row.category as CashflowCategory,
      amount: row.amount,
      description: row.description,
      cashierId: row.cashierId,
      cashierName: row.cashierName,
      shift: row.shift as WorkShift,
      referenceId: row.referenceId,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
      deletedAt: row.deletedAt
    };
  }

  async findPaginated(filter: CashflowFilterParams): Promise<PaginatedResult<CashflowEntity>> {
    const conditions = [isNull(cashflows.deletedAt)];

    if (filter.startDate) {
      conditions.push(gte(cashflows.createdAt, new Date(filter.startDate)));
    }
    if (filter.endDate) {
      conditions.push(lte(cashflows.createdAt, new Date(filter.endDate)));
    }
    if (filter.type) {
      conditions.push(eq(cashflows.type, filter.type));
    }
    if (filter.category) {
      conditions.push(eq(cashflows.category, filter.category));
    }
    if (filter.cashierId) {
      conditions.push(eq(cashflows.cashierId, filter.cashierId));
    }

    const countRows = await this.database
      .select({ count: sql<number>`count(*)` })
      .from(cashflows)
      .where(and(...conditions));

    const totalCount = Number(countRows[0]?.count ?? 0);
    const page = Math.max(1, filter.page ?? 1);
    const pageSize = Math.max(1, filter.pageSize ?? 20);
    const totalPages = Math.ceil(totalCount / pageSize) || 1;
    const offset = (page - 1) * pageSize;

    const rows = await this.database
      .select()
      .from(cashflows)
      .where(and(...conditions))
      .orderBy(desc(cashflows.createdAt))
      .limit(pageSize)
      .offset(offset);

    const items: CashflowEntity[] = rows.map((row) => ({
      id: row.id,
      type: row.type as CashflowType,
      category: row.category as CashflowCategory,
      amount: row.amount,
      description: row.description,
      cashierId: row.cashierId,
      cashierName: row.cashierName,
      shift: row.shift as WorkShift,
      referenceId: row.referenceId,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
      deletedAt: row.deletedAt
    }));

    return {
      items,
      totalCount,
      page,
      pageSize,
      totalPages
    };
  }

  async create(input: CreateCashflowInput): Promise<CashflowEntity> {
    const id = uuidv7();
    const now = new Date();

    const insertedRows = await this.database
      .insert(cashflows)
      .values({
        id,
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
      })
      .returning();

    const row = insertedRows[0];
    if (!row) {
      throw new Error('Gagal mencatat transaksi buku kas');
    }

    return {
      id: row.id,
      type: row.type as CashflowType,
      category: row.category as CashflowCategory,
      amount: row.amount,
      description: row.description,
      cashierId: row.cashierId,
      cashierName: row.cashierName,
      shift: row.shift as WorkShift,
      referenceId: row.referenceId,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
      deletedAt: row.deletedAt
    };
  }

  async getSummary(startDate: Date, endDate: Date): Promise<CashflowSummary> {
    const rows = await this.database
      .select({
        type: cashflows.type,
        total: sql<number>`COALESCE(SUM(${cashflows.amount}), 0)`
      })
      .from(cashflows)
      .where(
        and(
          isNull(cashflows.deletedAt),
          gte(cashflows.createdAt, startDate),
          lte(cashflows.createdAt, endDate)
        )
      )
      .groupBy(cashflows.type);

    let totalIncome = 0;
    let totalExpense = 0;

    for (const r of rows) {
      if (r.type === 'income') {
        totalIncome = Number(r.total);
      } else if (r.type === 'expense') {
        totalExpense = Number(r.total);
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
    const now = new Date();
    const result = await this.database
      .update(cashflows)
      .set({ deletedAt: now, updatedAt: now })
      .where(and(eq(cashflows.id, id), isNull(cashflows.deletedAt)))
      .returning({ id: cashflows.id });

    return result.length > 0;
  }
}
