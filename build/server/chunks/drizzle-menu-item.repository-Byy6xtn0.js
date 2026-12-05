import { and, eq, isNull, ilike, desc } from 'drizzle-orm';
import { d as db, m as menuItems, r as recipeItems, i as ingredients } from './postgres-client-DciuZ7dA.js';
import { uuidv7 } from 'uuidv7';

class DrizzleMenuItemRepository {
  constructor(database = db) {
    this.database = database;
  }
  async findById(id) {
    const rows = await this.database.select().from(menuItems).where(and(eq(menuItems.id, id), isNull(menuItems.deletedAt))).limit(1);
    const row = rows[0];
    if (!row) return null;
    return {
      id: row.id,
      name: row.name,
      category: row.category,
      basePrice: row.basePrice,
      estimatedCost: row.estimatedCost,
      isAvailable: row.isAvailable,
      imageUrl: row.imageUrl ?? void 0,
      description: row.description ?? void 0,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
      deletedAt: row.deletedAt
    };
  }
  async findByIdWithRecipe(id) {
    const item = await this.findById(id);
    if (!item) return null;
    const recipeRows = await this.database.select({
      id: recipeItems.id,
      menuItemId: recipeItems.menuItemId,
      ingredientId: recipeItems.ingredientId,
      quantityRequired: recipeItems.quantityRequired,
      ingredientName: ingredients.name,
      unit: ingredients.unit,
      createdAt: recipeItems.createdAt,
      updatedAt: recipeItems.updatedAt,
      deletedAt: recipeItems.deletedAt
    }).from(recipeItems).leftJoin(ingredients, eq(recipeItems.ingredientId, ingredients.id)).where(and(eq(recipeItems.menuItemId, id), isNull(recipeItems.deletedAt)));
    const recipe = recipeRows.map((r) => ({
      id: r.id,
      menuItemId: r.menuItemId,
      ingredientId: r.ingredientId,
      ingredientName: r.ingredientName ?? void 0,
      quantityRequired: r.quantityRequired,
      unit: r.unit ?? "pcs",
      createdAt: r.createdAt,
      updatedAt: r.updatedAt,
      deletedAt: r.deletedAt
    }));
    return {
      ...item,
      recipe
    };
  }
  async findAll(filter) {
    const conditions = [isNull(menuItems.deletedAt)];
    if (filter) {
      if (filter.category) {
        conditions.push(eq(menuItems.category, filter.category));
      }
      if (filter.availableOnly !== void 0) {
        conditions.push(eq(menuItems.isAvailable, filter.availableOnly));
      }
      if (filter.searchQuery && filter.searchQuery.trim().length > 0) {
        const q = `%${filter.searchQuery.trim()}%`;
        conditions.push(ilike(menuItems.name, q));
      }
    }
    const rows = await this.database.select().from(menuItems).where(and(...conditions)).orderBy(desc(menuItems.createdAt));
    return rows.map((row) => ({
      id: row.id,
      name: row.name,
      category: row.category,
      basePrice: row.basePrice,
      estimatedCost: row.estimatedCost,
      isAvailable: row.isAvailable,
      imageUrl: row.imageUrl ?? void 0,
      description: row.description ?? void 0,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
      deletedAt: row.deletedAt
    }));
  }
  async findAllWithRecipes(filter) {
    const items = await this.findAll(filter);
    const result = [];
    for (const item of items) {
      const withRecipe = await this.findByIdWithRecipe(item.id);
      if (withRecipe) {
        result.push(withRecipe);
      }
    }
    return result;
  }
  async create(input) {
    const id = uuidv7();
    const now = /* @__PURE__ */ new Date();
    const insertedRows = await this.database.insert(menuItems).values({
      id,
      name: input.name,
      category: input.category,
      basePrice: input.basePrice,
      estimatedCost: input.estimatedCost ?? 0,
      isAvailable: input.isAvailable ?? true,
      imageUrl: input.imageUrl,
      description: input.description,
      createdAt: now,
      updatedAt: now,
      deletedAt: null
    }).returning();
    const row = insertedRows[0];
    if (!row) {
      throw new Error("Gagal menyimpan menu item baru");
    }
    const recipeEntities = [];
    if (input.recipe && input.recipe.length > 0) {
      for (const r of input.recipe) {
        const recipeId = uuidv7();
        const insertedRecipe = await this.database.insert(recipeItems).values({
          id: recipeId,
          menuItemId: id,
          ingredientId: r.ingredientId,
          quantityRequired: r.quantityRequired,
          createdAt: now,
          updatedAt: now,
          deletedAt: null
        }).returning();
        const recRow = insertedRecipe[0];
        if (recRow) {
          recipeEntities.push({
            id: recRow.id,
            menuItemId: recRow.menuItemId,
            ingredientId: recRow.ingredientId,
            quantityRequired: recRow.quantityRequired,
            unit: "pcs",
            createdAt: recRow.createdAt,
            updatedAt: recRow.updatedAt,
            deletedAt: recRow.deletedAt
          });
        }
      }
    }
    return {
      id: row.id,
      name: row.name,
      category: row.category,
      basePrice: row.basePrice,
      estimatedCost: row.estimatedCost,
      isAvailable: row.isAvailable,
      imageUrl: row.imageUrl ?? void 0,
      description: row.description ?? void 0,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
      deletedAt: row.deletedAt,
      recipe: recipeEntities
    };
  }
  async update(id, input) {
    const updateData = {
      updatedAt: /* @__PURE__ */ new Date()
    };
    if (input.name !== void 0) updateData.name = input.name;
    if (input.category !== void 0) updateData.category = input.category;
    if (input.basePrice !== void 0) updateData.basePrice = input.basePrice;
    if (input.estimatedCost !== void 0) updateData.estimatedCost = input.estimatedCost;
    if (input.isAvailable !== void 0) updateData.isAvailable = input.isAvailable;
    if (input.imageUrl !== void 0) updateData.imageUrl = input.imageUrl;
    if (input.description !== void 0) updateData.description = input.description;
    const updatedRows = await this.database.update(menuItems).set(updateData).where(and(eq(menuItems.id, id), isNull(menuItems.deletedAt))).returning();
    const row = updatedRows[0];
    if (!row) return null;
    return {
      id: row.id,
      name: row.name,
      category: row.category,
      basePrice: row.basePrice,
      estimatedCost: row.estimatedCost,
      isAvailable: row.isAvailable,
      imageUrl: row.imageUrl ?? void 0,
      description: row.description ?? void 0,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
      deletedAt: row.deletedAt
    };
  }
  async setRecipe(menuItemId, items) {
    const now = /* @__PURE__ */ new Date();
    await this.database.update(recipeItems).set({ deletedAt: now, updatedAt: now }).where(and(eq(recipeItems.menuItemId, menuItemId), isNull(recipeItems.deletedAt)));
    const created = [];
    for (const item of items) {
      const id = uuidv7();
      const rows = await this.database.insert(recipeItems).values({
        id,
        menuItemId,
        ingredientId: item.ingredientId,
        quantityRequired: item.quantityRequired,
        createdAt: now,
        updatedAt: now,
        deletedAt: null
      }).returning();
      const r = rows[0];
      if (r) {
        created.push({
          id: r.id,
          menuItemId: r.menuItemId,
          ingredientId: r.ingredientId,
          quantityRequired: r.quantityRequired,
          unit: "pcs",
          createdAt: r.createdAt,
          updatedAt: r.updatedAt,
          deletedAt: r.deletedAt
        });
      }
    }
    return created;
  }
  async toggleAvailability(id, isAvailable) {
    return this.update(id, { isAvailable });
  }
  async softDelete(id) {
    const now = /* @__PURE__ */ new Date();
    const result = await this.database.update(menuItems).set({ deletedAt: now, updatedAt: now }).where(and(eq(menuItems.id, id), isNull(menuItems.deletedAt))).returning({ id: menuItems.id });
    return result.length > 0;
  }
}

export { DrizzleMenuItemRepository as D };
//# sourceMappingURL=drizzle-menu-item.repository-Byy6xtn0.js.map
