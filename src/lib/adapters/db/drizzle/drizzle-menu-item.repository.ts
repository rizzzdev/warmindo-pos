import { eq, and, isNull, ilike, desc } from 'drizzle-orm';
import type {
  MenuItemRepositoryPort,
  MenuItemFilterParams
} from '$lib/core/ports/menu-item-repository.port';
import type {
  MenuItemEntity,
  MenuItemWithRecipe,
  CreateMenuItemInput,
  UpdateMenuItemInput,
  MenuCategory
} from '$lib/core/domain/menu-item.domain';
import type { RecipeItemEntity } from '$lib/core/domain/recipe.domain';
import type { IngredientUnit } from '$lib/core/domain/ingredient.domain';
import { db, type AppDatabase } from '../postgres-client';
import { menuItems, recipeItems, ingredients } from '../schema';
import { uuidv7 } from 'uuidv7';

export class DrizzleMenuItemRepository implements MenuItemRepositoryPort {
  constructor(private readonly database: AppDatabase = db) {}

  async findById(id: string): Promise<MenuItemEntity | null> {
    const rows = await this.database
      .select()
      .from(menuItems)
      .where(and(eq(menuItems.id, id), isNull(menuItems.deletedAt)))
      .limit(1);

    const row = rows[0];
    if (!row) return null;

    return {
      id: row.id,
      name: row.name,
      category: row.category as MenuCategory,
      basePrice: row.basePrice,
      estimatedCost: row.estimatedCost,
      isAvailable: row.isAvailable,
      imageUrl: row.imageUrl ?? undefined,
      description: row.description ?? undefined,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
      deletedAt: row.deletedAt
    };
  }

  async findByIdWithRecipe(id: string): Promise<MenuItemWithRecipe | null> {
    const item = await this.findById(id);
    if (!item) return null;

    const recipeRows = await this.database
      .select({
        id: recipeItems.id,
        menuItemId: recipeItems.menuItemId,
        ingredientId: recipeItems.ingredientId,
        quantityRequired: recipeItems.quantityRequired,
        ingredientName: ingredients.name,
        unit: ingredients.unit,
        createdAt: recipeItems.createdAt,
        updatedAt: recipeItems.updatedAt,
        deletedAt: recipeItems.deletedAt
      })
      .from(recipeItems)
      .leftJoin(ingredients, eq(recipeItems.ingredientId, ingredients.id))
      .where(and(eq(recipeItems.menuItemId, id), isNull(recipeItems.deletedAt)));

    const recipe: RecipeItemEntity[] = recipeRows.map((r) => ({
      id: r.id,
      menuItemId: r.menuItemId,
      ingredientId: r.ingredientId,
      ingredientName: r.ingredientName ?? undefined,
      quantityRequired: r.quantityRequired,
      unit: (r.unit as IngredientUnit) ?? 'pcs',
      createdAt: r.createdAt,
      updatedAt: r.updatedAt,
      deletedAt: r.deletedAt
    }));

    return {
      ...item,
      recipe
    };
  }

  async findAll(filter?: MenuItemFilterParams): Promise<MenuItemEntity[]> {
    const conditions = [isNull(menuItems.deletedAt)];

    if (filter) {
      if (filter.category) {
        conditions.push(eq(menuItems.category, filter.category));
      }
      if (filter.availableOnly !== undefined) {
        conditions.push(eq(menuItems.isAvailable, filter.availableOnly));
      }
      if (filter.searchQuery && filter.searchQuery.trim().length > 0) {
        const q = `%${filter.searchQuery.trim()}%`;
        conditions.push(ilike(menuItems.name, q));
      }
    }

    const rows = await this.database
      .select()
      .from(menuItems)
      .where(and(...conditions))
      .orderBy(desc(menuItems.createdAt));

    return rows.map((row) => ({
      id: row.id,
      name: row.name,
      category: row.category as MenuCategory,
      basePrice: row.basePrice,
      estimatedCost: row.estimatedCost,
      isAvailable: row.isAvailable,
      imageUrl: row.imageUrl ?? undefined,
      description: row.description ?? undefined,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
      deletedAt: row.deletedAt
    }));
  }

  async findAllWithRecipes(filter?: MenuItemFilterParams): Promise<MenuItemWithRecipe[]> {
    const items = await this.findAll(filter);
    const result: MenuItemWithRecipe[] = [];

    for (const item of items) {
      const withRecipe = await this.findByIdWithRecipe(item.id);
      if (withRecipe) {
        result.push(withRecipe);
      }
    }

    return result;
  }

  async create(input: CreateMenuItemInput): Promise<MenuItemWithRecipe> {
    const id = uuidv7();
    const now = new Date();

    const insertedRows = await this.database
      .insert(menuItems)
      .values({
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
      })
      .returning();

    const row = insertedRows[0];
    if (!row) {
      throw new Error('Gagal menyimpan menu item baru');
    }

    const recipeEntities: RecipeItemEntity[] = [];

    if (input.recipe && input.recipe.length > 0) {
      for (const r of input.recipe) {
        const recipeId = uuidv7();
        const insertedRecipe = await this.database
          .insert(recipeItems)
          .values({
            id: recipeId,
            menuItemId: id,
            ingredientId: r.ingredientId,
            quantityRequired: r.quantityRequired,
            createdAt: now,
            updatedAt: now,
            deletedAt: null
          })
          .returning();

        const recRow = insertedRecipe[0];
        if (recRow) {
          recipeEntities.push({
            id: recRow.id,
            menuItemId: recRow.menuItemId,
            ingredientId: recRow.ingredientId,
            quantityRequired: recRow.quantityRequired,
            unit: 'pcs',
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
      category: row.category as MenuCategory,
      basePrice: row.basePrice,
      estimatedCost: row.estimatedCost,
      isAvailable: row.isAvailable,
      imageUrl: row.imageUrl ?? undefined,
      description: row.description ?? undefined,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
      deletedAt: row.deletedAt,
      recipe: recipeEntities
    };
  }

  async update(id: string, input: UpdateMenuItemInput): Promise<MenuItemEntity | null> {
    const updateData: {
      name?: string;
      category?: MenuCategory;
      basePrice?: number;
      estimatedCost?: number;
      isAvailable?: boolean;
      imageUrl?: string | null;
      description?: string | null;
      updatedAt: Date;
    } = {
      updatedAt: new Date()
    };

    if (input.name !== undefined) updateData.name = input.name;
    if (input.category !== undefined) updateData.category = input.category;
    if (input.basePrice !== undefined) updateData.basePrice = input.basePrice;
    if (input.estimatedCost !== undefined) updateData.estimatedCost = input.estimatedCost;
    if (input.isAvailable !== undefined) updateData.isAvailable = input.isAvailable;
    if (input.imageUrl !== undefined) updateData.imageUrl = input.imageUrl;
    if (input.description !== undefined) updateData.description = input.description;

    const updatedRows = await this.database
      .update(menuItems)
      .set(updateData)
      .where(and(eq(menuItems.id, id), isNull(menuItems.deletedAt)))
      .returning();

    const row = updatedRows[0];
    if (!row) return null;

    return {
      id: row.id,
      name: row.name,
      category: row.category as MenuCategory,
      basePrice: row.basePrice,
      estimatedCost: row.estimatedCost,
      isAvailable: row.isAvailable,
      imageUrl: row.imageUrl ?? undefined,
      description: row.description ?? undefined,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
      deletedAt: row.deletedAt
    };
  }

  async setRecipe(
    menuItemId: string,
    items: Array<{ ingredientId: string; quantityRequired: number }>
  ): Promise<RecipeItemEntity[]> {
    const now = new Date();

    // Soft delete existing recipe items
    await this.database
      .update(recipeItems)
      .set({ deletedAt: now, updatedAt: now })
      .where(and(eq(recipeItems.menuItemId, menuItemId), isNull(recipeItems.deletedAt)));

    const created: RecipeItemEntity[] = [];

    for (const item of items) {
      const id = uuidv7();
      const rows = await this.database
        .insert(recipeItems)
        .values({
          id,
          menuItemId,
          ingredientId: item.ingredientId,
          quantityRequired: item.quantityRequired,
          createdAt: now,
          updatedAt: now,
          deletedAt: null
        })
        .returning();

      const r = rows[0];
      if (r) {
        created.push({
          id: r.id,
          menuItemId: r.menuItemId,
          ingredientId: r.ingredientId,
          quantityRequired: r.quantityRequired,
          unit: 'pcs',
          createdAt: r.createdAt,
          updatedAt: r.updatedAt,
          deletedAt: r.deletedAt
        });
      }
    }

    return created;
  }

  async toggleAvailability(id: string, isAvailable: boolean): Promise<MenuItemEntity | null> {
    return this.update(id, { isAvailable });
  }

  async softDelete(id: string): Promise<boolean> {
    const now = new Date();
    const result = await this.database
      .update(menuItems)
      .set({ deletedAt: now, updatedAt: now })
      .where(and(eq(menuItems.id, id), isNull(menuItems.deletedAt)))
      .returning({ id: menuItems.id });

    return result.length > 0;
  }
}
