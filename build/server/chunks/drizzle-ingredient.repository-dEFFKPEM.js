import { and, eq, isNull, or, ilike, desc } from 'drizzle-orm';
import { c as computeStockStatus } from './ingredient.domain-BqtC3Vp8.js';
import { d as db, i as ingredients } from './postgres-client-DciuZ7dA.js';
import { uuidv7 } from 'uuidv7';

class DrizzleIngredientRepository {
  constructor(database = db) {
    this.database = database;
  }
  async findById(id) {
    const rows = await this.database.select().from(ingredients).where(and(eq(ingredients.id, id), isNull(ingredients.deletedAt))).limit(1);
    const row = rows[0];
    if (!row) return null;
    return {
      id: row.id,
      name: row.name,
      category: row.category,
      unit: row.unit,
      currentStock: row.currentStock,
      minimumStockThreshold: row.minimumStockThreshold,
      costPerUnit: row.costPerUnit,
      status: row.status,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
      deletedAt: row.deletedAt
    };
  }
  async findByName(name) {
    const rows = await this.database.select().from(ingredients).where(and(eq(ingredients.name, name), isNull(ingredients.deletedAt))).limit(1);
    const row = rows[0];
    if (!row) return null;
    return {
      id: row.id,
      name: row.name,
      category: row.category,
      unit: row.unit,
      currentStock: row.currentStock,
      minimumStockThreshold: row.minimumStockThreshold,
      costPerUnit: row.costPerUnit,
      status: row.status,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
      deletedAt: row.deletedAt
    };
  }
  async findAll(filter) {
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
          or(eq(ingredients.status, "low"), eq(ingredients.status, "out_of_stock"))
        );
      }
      if (filter.searchQuery && filter.searchQuery.trim().length > 0) {
        const q = `%${filter.searchQuery.trim()}%`;
        conditions.push(ilike(ingredients.name, q));
      }
    }
    const rows = await this.database.select().from(ingredients).where(and(...conditions)).orderBy(desc(ingredients.createdAt));
    return rows.map((row) => ({
      id: row.id,
      name: row.name,
      category: row.category,
      unit: row.unit,
      currentStock: row.currentStock,
      minimumStockThreshold: row.minimumStockThreshold,
      costPerUnit: row.costPerUnit,
      status: row.status,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
      deletedAt: row.deletedAt
    }));
  }
  async create(input) {
    const id = uuidv7();
    const now = /* @__PURE__ */ new Date();
    const status = computeStockStatus(input.currentStock, input.minimumStockThreshold);
    const insertedRows = await this.database.insert(ingredients).values({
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
    }).returning();
    const row = insertedRows[0];
    if (!row) {
      throw new Error("Gagal menyimpan bahan baku baru");
    }
    return {
      id: row.id,
      name: row.name,
      category: row.category,
      unit: row.unit,
      currentStock: row.currentStock,
      minimumStockThreshold: row.minimumStockThreshold,
      costPerUnit: row.costPerUnit,
      status: row.status,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
      deletedAt: row.deletedAt
    };
  }
  async update(id, input) {
    const existing = await this.findById(id);
    if (!existing) return null;
    const newStock = input.currentStock !== void 0 ? input.currentStock : existing.currentStock;
    const newThreshold = input.minimumStockThreshold !== void 0 ? input.minimumStockThreshold : existing.minimumStockThreshold;
    const newStatus = input.status ?? computeStockStatus(newStock, newThreshold);
    const updateData = {
      currentStock: newStock,
      minimumStockThreshold: newThreshold,
      status: newStatus,
      updatedAt: /* @__PURE__ */ new Date()
    };
    if (input.name !== void 0) updateData.name = input.name;
    if (input.category !== void 0) updateData.category = input.category;
    if (input.unit !== void 0) updateData.unit = input.unit;
    if (input.costPerUnit !== void 0) updateData.costPerUnit = input.costPerUnit;
    const updatedRows = await this.database.update(ingredients).set(updateData).where(and(eq(ingredients.id, id), isNull(ingredients.deletedAt))).returning();
    const row = updatedRows[0];
    if (!row) return null;
    return {
      id: row.id,
      name: row.name,
      category: row.category,
      unit: row.unit,
      currentStock: row.currentStock,
      minimumStockThreshold: row.minimumStockThreshold,
      costPerUnit: row.costPerUnit,
      status: row.status,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
      deletedAt: row.deletedAt
    };
  }
  async adjustStock(id, deltaAmount) {
    const existing = await this.findById(id);
    if (!existing) return null;
    const newStock = Math.max(0, existing.currentStock + deltaAmount);
    return this.update(id, {
      currentStock: newStock,
      status: computeStockStatus(newStock, existing.minimumStockThreshold)
    });
  }
  async setExactStock(id, newStock) {
    const existing = await this.findById(id);
    if (!existing) return null;
    return this.update(id, {
      currentStock: Math.max(0, newStock),
      status: computeStockStatus(newStock, existing.minimumStockThreshold)
    });
  }
  async softDelete(id) {
    const now = /* @__PURE__ */ new Date();
    const result = await this.database.update(ingredients).set({ deletedAt: now, updatedAt: now }).where(and(eq(ingredients.id, id), isNull(ingredients.deletedAt))).returning({ id: ingredients.id });
    return result.length > 0;
  }
}

export { DrizzleIngredientRepository as D };
//# sourceMappingURL=drizzle-ingredient.repository-dEFFKPEM.js.map
