import { eq, and, isNull, or, ilike, desc } from 'drizzle-orm';
import type {
  IngredientRepositoryPort,
  IngredientFilterParams
} from '$lib/core/ports/ingredient-repository.port';
import type {
  IngredientEntity,
  CreateIngredientInput,
  UpdateIngredientInput,
  StockStatus,
  IngredientUnit,
  IngredientCategory
} from '$lib/core/domain/ingredient.domain';
import { computeStockStatus } from '$lib/core/domain/ingredient.domain';
import { db, type AppDatabase } from '../postgres-client';
import { ingredients } from '../schema';
import { uuidv7 } from 'uuidv7';

export class DrizzleIngredientRepository implements IngredientRepositoryPort {
  constructor(private readonly database: AppDatabase = db) {}

  async findById(id: string): Promise<IngredientEntity | null> {
    const rows = await this.database
      .select()
      .from(ingredients)
      .where(and(eq(ingredients.id, id), isNull(ingredients.deletedAt)))
      .limit(1);

    const row = rows[0];
    if (!row) return null;

    return {
      id: row.id,
      name: row.name,
      category: row.category as IngredientCategory,
      unit: row.unit as IngredientUnit,
      currentStock: row.currentStock,
      minimumStockThreshold: row.minimumStockThreshold,
      costPerUnit: row.costPerUnit,
      status: row.status as StockStatus,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
      deletedAt: row.deletedAt
    };
  }

  async findByName(name: string): Promise<IngredientEntity | null> {
    const rows = await this.database
      .select()
      .from(ingredients)
      .where(and(eq(ingredients.name, name), isNull(ingredients.deletedAt)))
      .limit(1);

    const row = rows[0];
    if (!row) return null;

    return {
      id: row.id,
      name: row.name,
      category: row.category as IngredientCategory,
      unit: row.unit as IngredientUnit,
      currentStock: row.currentStock,
      minimumStockThreshold: row.minimumStockThreshold,
      costPerUnit: row.costPerUnit,
      status: row.status as StockStatus,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
      deletedAt: row.deletedAt
    };
  }

  async findAll(filter?: IngredientFilterParams): Promise<IngredientEntity[]> {
    const conditions = [isNull(ingredients.deletedAt)];

    if (filter) {
      if (filter.category) {
        conditions.push(eq(ingredients.category, filter.category));
      }
      if (filter.status) {
        conditions.push(eq(ingredients.status, filter.status));
      }
      if (filter.lowStockOnly) {
        conditions.push(
          or(eq(ingredients.status, 'low'), eq(ingredients.status, 'out_of_stock'))!
        );
      }
      if (filter.searchQuery && filter.searchQuery.trim().length > 0) {
        const q = `%${filter.searchQuery.trim()}%`;
        conditions.push(ilike(ingredients.name, q));
      }
    }

    const rows = await this.database
      .select()
      .from(ingredients)
      .where(and(...conditions))
      .orderBy(desc(ingredients.createdAt));

    return rows.map((row) => ({
      id: row.id,
      name: row.name,
      category: row.category as IngredientCategory,
      unit: row.unit as IngredientUnit,
      currentStock: row.currentStock,
      minimumStockThreshold: row.minimumStockThreshold,
      costPerUnit: row.costPerUnit,
      status: row.status as StockStatus,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
      deletedAt: row.deletedAt
    }));
  }

  async create(input: CreateIngredientInput): Promise<IngredientEntity> {
    const id = uuidv7();
    const now = new Date();
    const status = computeStockStatus(input.currentStock, input.minimumStockThreshold);

    const insertedRows = await this.database
      .insert(ingredients)
      .values({
        id,
        name: input.name,
        category: input.category,
        unit: input.unit,
        currentStock: input.currentStock,
        minimumStockThreshold: input.minimumStockThreshold,
        costPerUnit: input.costPerUnit,
        status,
        createdAt: now,
        updatedAt: now,
        deletedAt: null
      })
      .returning();

    const row = insertedRows[0];
    if (!row) {
      throw new Error('Gagal menyimpan bahan baku baru');
    }

    return {
      id: row.id,
      name: row.name,
      category: row.category as IngredientCategory,
      unit: row.unit as IngredientUnit,
      currentStock: row.currentStock,
      minimumStockThreshold: row.minimumStockThreshold,
      costPerUnit: row.costPerUnit,
      status: row.status as StockStatus,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
      deletedAt: row.deletedAt
    };
  }

  async update(id: string, input: UpdateIngredientInput): Promise<IngredientEntity | null> {
    const existing = await this.findById(id);
    if (!existing) return null;

    const newStock = input.currentStock !== undefined ? input.currentStock : existing.currentStock;
    const newThreshold =
      input.minimumStockThreshold !== undefined
        ? input.minimumStockThreshold
        : existing.minimumStockThreshold;

    const newStatus = input.status ?? computeStockStatus(newStock, newThreshold);

    const updateData: {
      name?: string;
      category?: IngredientCategory;
      unit?: IngredientUnit;
      currentStock: number;
      minimumStockThreshold: number;
      costPerUnit?: number;
      status: StockStatus;
      updatedAt: Date;
    } = {
      currentStock: newStock,
      minimumStockThreshold: newThreshold,
      status: newStatus,
      updatedAt: new Date()
    };

    if (input.name !== undefined) updateData.name = input.name;
    if (input.category !== undefined) updateData.category = input.category;
    if (input.unit !== undefined) updateData.unit = input.unit;
    if (input.costPerUnit !== undefined) updateData.costPerUnit = input.costPerUnit;

    const updatedRows = await this.database
      .update(ingredients)
      .set(updateData)
      .where(and(eq(ingredients.id, id), isNull(ingredients.deletedAt)))
      .returning();

    const row = updatedRows[0];
    if (!row) return null;

    return {
      id: row.id,
      name: row.name,
      category: row.category as IngredientCategory,
      unit: row.unit as IngredientUnit,
      currentStock: row.currentStock,
      minimumStockThreshold: row.minimumStockThreshold,
      costPerUnit: row.costPerUnit,
      status: row.status as StockStatus,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
      deletedAt: row.deletedAt
    };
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
    const now = new Date();
    const result = await this.database
      .update(ingredients)
      .set({ deletedAt: now, updatedAt: now })
      .where(and(eq(ingredients.id, id), isNull(ingredients.deletedAt)))
      .returning({ id: ingredients.id });

    return result.length > 0;
  }
}
