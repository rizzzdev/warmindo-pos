import { j as json } from './index.js-CqOAbHPq.js';
import { d as db, s as stockOpnames, i as ingredients } from './postgres-client-DciuZ7dA.js';
import { and, eq, isNull, desc, gte, lte, sql } from 'drizzle-orm';
import { uuidv7 } from 'uuidv7';
import 'drizzle-orm/postgres-js';
import 'postgres';
import 'drizzle-orm/pg-core';

class DrizzleStockOpnameRepository {
  constructor(database = db) {
    this.database = database;
  }
  async findById(id) {
    const rows = await this.database.select().from(stockOpnames).where(and(eq(stockOpnames.id, id), isNull(stockOpnames.deletedAt))).limit(1);
    const row = rows[0];
    if (!row) return null;
    return {
      id: row.id,
      ingredientId: row.ingredientId,
      ingredientName: row.ingredientName,
      unit: row.unit,
      systemStock: row.systemStock,
      physicalStock: row.physicalStock,
      discrepancyQuantity: row.discrepancyQuantity,
      reason: row.reason,
      adjustedByUserId: row.adjustedByUserId,
      adjustedByUserName: row.adjustedByUserName,
      notes: row.notes ?? void 0,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
      deletedAt: row.deletedAt
    };
  }
  async findByIngredientId(ingredientId, limit) {
    const query = this.database.select().from(stockOpnames).where(and(eq(stockOpnames.ingredientId, ingredientId), isNull(stockOpnames.deletedAt))).orderBy(desc(stockOpnames.createdAt));
    const rows = limit ? await query.limit(limit) : await query;
    return rows.map((row) => ({
      id: row.id,
      ingredientId: row.ingredientId,
      ingredientName: row.ingredientName,
      unit: row.unit,
      systemStock: row.systemStock,
      physicalStock: row.physicalStock,
      discrepancyQuantity: row.discrepancyQuantity,
      reason: row.reason,
      adjustedByUserId: row.adjustedByUserId,
      adjustedByUserName: row.adjustedByUserName,
      notes: row.notes ?? void 0,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
      deletedAt: row.deletedAt
    }));
  }
  async findPaginated(filter) {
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
    const countRows = await this.database.select({ count: sql`count(*)` }).from(stockOpnames).where(and(...conditions));
    const totalCount = Number(countRows[0]?.count ?? 0);
    const page = Math.max(1, filter.page ?? 1);
    const pageSize = Math.max(1, filter.pageSize ?? 20);
    const totalPages = Math.ceil(totalCount / pageSize) || 1;
    const offset = (page - 1) * pageSize;
    const rows = await this.database.select().from(stockOpnames).where(and(...conditions)).orderBy(desc(stockOpnames.createdAt)).limit(pageSize).offset(offset);
    const items = rows.map((row) => ({
      id: row.id,
      ingredientId: row.ingredientId,
      ingredientName: row.ingredientName,
      unit: row.unit,
      systemStock: row.systemStock,
      physicalStock: row.physicalStock,
      discrepancyQuantity: row.discrepancyQuantity,
      reason: row.reason,
      adjustedByUserId: row.adjustedByUserId,
      adjustedByUserName: row.adjustedByUserName,
      notes: row.notes ?? void 0,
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
  async create(input) {
    const id = uuidv7();
    const now = /* @__PURE__ */ new Date();
    return await this.database.transaction(async (tx) => {
      const ingRows = await tx.select().from(ingredients).where(and(eq(ingredients.id, input.ingredientId), isNull(ingredients.deletedAt))).limit(1);
      const ingredient = ingRows[0];
      if (!ingredient) {
        throw new Error(`Bahan baku dengan ID ${input.ingredientId} tidak ditemukan`);
      }
      const systemStock = ingredient.currentStock;
      const physicalStock = input.physicalStock;
      const discrepancyQuantity = physicalStock - systemStock;
      const insertedRows = await tx.insert(stockOpnames).values({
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
      }).returning();
      await tx.update(ingredients).set({
        currentStock: physicalStock,
        updatedAt: now
      }).where(eq(ingredients.id, ingredient.id));
      const row = insertedRows[0];
      if (!row) {
        throw new Error("Gagal mencatat data stock opname");
      }
      return {
        id: row.id,
        ingredientId: row.ingredientId,
        ingredientName: row.ingredientName,
        unit: row.unit,
        systemStock: row.systemStock,
        physicalStock: row.physicalStock,
        discrepancyQuantity: row.discrepancyQuantity,
        reason: row.reason,
        adjustedByUserId: row.adjustedByUserId,
        adjustedByUserName: row.adjustedByUserName,
        notes: row.notes ?? void 0,
        createdAt: row.createdAt,
        updatedAt: row.updatedAt,
        deletedAt: row.deletedAt
      };
    });
  }
  async softDelete(id) {
    const now = /* @__PURE__ */ new Date();
    const result = await this.database.update(stockOpnames).set({ deletedAt: now, updatedAt: now }).where(and(eq(stockOpnames.id, id), isNull(stockOpnames.deletedAt))).returning({ id: stockOpnames.id });
    return result.length > 0;
  }
}
const repo = new DrizzleStockOpnameRepository(db);
const GET = async ({ url }) => {
  try {
    const page = parseInt(url.searchParams.get("page") || "1");
    const limit = parseInt(url.searchParams.get("limit") || "20");
    const ingredientId = url.searchParams.get("ingredientId") || void 0;
    const startDate = url.searchParams.get("startDate") ? new Date(url.searchParams.get("startDate")) : void 0;
    const endDate = url.searchParams.get("endDate") ? new Date(url.searchParams.get("endDate")) : void 0;
    const result = await repo.findPaginated({ page, pageSize: limit, ingredientId, startDate, endDate });
    return json(result);
  } catch (error) {
    console.error("[stock-opnames GET]", error);
    return json({ error: "Gagal mengambil data opname" }, { status: 500 });
  }
};
const POST = async ({ request }) => {
  try {
    const input = await request.json();
    const record = await repo.create(input);
    return json(record, { status: 201 });
  } catch (error) {
    console.error("[stock-opnames POST]", error);
    return json({ error: "Gagal mencatat opname stok" }, { status: 500 });
  }
};

export { GET, POST };
//# sourceMappingURL=_server.ts-t0BfEhsY.js.map
