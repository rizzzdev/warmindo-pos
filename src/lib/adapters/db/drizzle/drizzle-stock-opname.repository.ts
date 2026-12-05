import { eq, and, isNull, desc, gte, lte, sql } from 'drizzle-orm';
import type { StockOpnameRepositoryPort } from '$lib/core/ports/stock-opname-repository.port';
import type {
  StockOpnameEntity,
  CreateStockOpnameInput,
  StockOpnameFilterParams,
  OpnameReason
} from '$lib/core/domain/stock-opname.domain';
import type { IngredientUnit } from '$lib/core/domain/ingredient.domain';
import type { PaginatedResult } from '$lib/core/domain/common.domain';
import { db, type AppDatabase } from '../postgres-client';
import { stockOpnames, ingredients } from '../schema';
import { uuidv7 } from 'uuidv7';

export class DrizzleStockOpnameRepository implements StockOpnameRepositoryPort {
  constructor(private readonly database: AppDatabase = db) {}

  async findById(id: string): Promise<StockOpnameEntity | null> {
    const rows = await this.database
      .select()
      .from(stockOpnames)
      .where(and(eq(stockOpnames.id, id), isNull(stockOpnames.deletedAt)))
      .limit(1);

    const row = rows[0];
    if (!row) return null;

    return {
      id: row.id,
      ingredientId: row.ingredientId,
      ingredientName: row.ingredientName,
      unit: row.unit as IngredientUnit,
      systemStock: row.systemStock,
      physicalStock: row.physicalStock,
      discrepancyQuantity: row.discrepancyQuantity,
      reason: row.reason as OpnameReason,
      adjustedByUserId: row.adjustedByUserId,
      adjustedByUserName: row.adjustedByUserName,
      notes: row.notes ?? undefined,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
      deletedAt: row.deletedAt
    };
  }

  async findByIngredientId(ingredientId: string, limit?: number): Promise<StockOpnameEntity[]> {
    const query = this.database
      .select()
      .from(stockOpnames)
      .where(and(eq(stockOpnames.ingredientId, ingredientId), isNull(stockOpnames.deletedAt)))
      .orderBy(desc(stockOpnames.createdAt));

    const rows = limit ? await query.limit(limit) : await query;

    return rows.map((row) => ({
      id: row.id,
      ingredientId: row.ingredientId,
      ingredientName: row.ingredientName,
      unit: row.unit as IngredientUnit,
      systemStock: row.systemStock,
      physicalStock: row.physicalStock,
      discrepancyQuantity: row.discrepancyQuantity,
      reason: row.reason as OpnameReason,
      adjustedByUserId: row.adjustedByUserId,
      adjustedByUserName: row.adjustedByUserName,
      notes: row.notes ?? undefined,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
      deletedAt: row.deletedAt
    }));
  }

  async findPaginated(filter: StockOpnameFilterParams): Promise<PaginatedResult<StockOpnameEntity>> {
    const conditions = [isNull(stockOpnames.deletedAt)];

    if (filter.startDate) {
      conditions.push(gte(stockOpnames.createdAt, new Date(filter.startDate)));
    }
    if (filter.endDate) {
      conditions.push(lte(stockOpnames.createdAt, new Date(filter.endDate)));
    }
    if (filter.ingredientId) {
      conditions.push(eq(stockOpnames.ingredientId, filter.ingredientId));
    }
    if (filter.reason) {
      conditions.push(eq(stockOpnames.reason, filter.reason));
    }

    const countRows = await this.database
      .select({ count: sql<number>`count(*)` })
      .from(stockOpnames)
      .where(and(...conditions));

    const totalCount = Number(countRows[0]?.count ?? 0);
    const page = Math.max(1, filter.page ?? 1);
    const pageSize = Math.max(1, filter.pageSize ?? 20);
    const totalPages = Math.ceil(totalCount / pageSize) || 1;
    const offset = (page - 1) * pageSize;

    const rows = await this.database
      .select()
      .from(stockOpnames)
      .where(and(...conditions))
      .orderBy(desc(stockOpnames.createdAt))
      .limit(pageSize)
      .offset(offset);

    const items: StockOpnameEntity[] = rows.map((row) => ({
      id: row.id,
      ingredientId: row.ingredientId,
      ingredientName: row.ingredientName,
      unit: row.unit as IngredientUnit,
      systemStock: row.systemStock,
      physicalStock: row.physicalStock,
      discrepancyQuantity: row.discrepancyQuantity,
      reason: row.reason as OpnameReason,
      adjustedByUserId: row.adjustedByUserId,
      adjustedByUserName: row.adjustedByUserName,
      notes: row.notes ?? undefined,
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

  async create(input: CreateStockOpnameInput): Promise<StockOpnameEntity> {
    const id = uuidv7();
    const now = new Date();

    return await this.database.transaction(async (tx) => {
      const ingRows = await tx
        .select()
        .from(ingredients)
        .where(and(eq(ingredients.id, input.ingredientId), isNull(ingredients.deletedAt)))
        .limit(1);

      const ingredient = ingRows[0];
      if (!ingredient) {
        throw new Error(`Bahan baku dengan ID ${input.ingredientId} tidak ditemukan`);
      }

      const systemStock = ingredient.currentStock;
      const physicalStock = input.physicalStock;
      const discrepancyQuantity = physicalStock - systemStock;

      const insertedRows = await tx
        .insert(stockOpnames)
        .values({
          id,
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
        })
        .returning();

      // Update physical stock in ingredients table
      await tx
        .update(ingredients)
        .set({
          currentStock: physicalStock,
          updatedAt: now
        })
        .where(eq(ingredients.id, ingredient.id));

      const row = insertedRows[0];
      if (!row) {
        throw new Error('Gagal mencatat data stock opname');
      }

      return {
        id: row.id,
        ingredientId: row.ingredientId,
        ingredientName: row.ingredientName,
        unit: row.unit as IngredientUnit,
        systemStock: row.systemStock,
        physicalStock: row.physicalStock,
        discrepancyQuantity: row.discrepancyQuantity,
        reason: row.reason as OpnameReason,
        adjustedByUserId: row.adjustedByUserId,
        adjustedByUserName: row.adjustedByUserName,
        notes: row.notes ?? undefined,
        createdAt: row.createdAt,
        updatedAt: row.updatedAt,
        deletedAt: row.deletedAt
      };
    });
  }

  async softDelete(id: string): Promise<boolean> {
    const now = new Date();
    const result = await this.database
      .update(stockOpnames)
      .set({ deletedAt: now, updatedAt: now })
      .where(and(eq(stockOpnames.id, id), isNull(stockOpnames.deletedAt)))
      .returning({ id: stockOpnames.id });

    return result.length > 0;
  }
}
