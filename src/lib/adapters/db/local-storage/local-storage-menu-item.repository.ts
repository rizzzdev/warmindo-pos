import type {
  MenuItemRepositoryPort,
  MenuItemFilterParams
} from '$lib/core/ports/menu-item-repository.port';
import type {
  MenuItemEntity,
  MenuItemWithRecipe,
  CreateMenuItemInput,
  UpdateMenuItemInput
} from '$lib/core/domain/menu-item.domain';
import type { RecipeItemEntity } from '$lib/core/domain/recipe.domain';
import { generateEntityId } from '$lib/core/domain/common.domain';
import { simulateNetworkDelay } from '$lib/shared/utils/delay.util';

const MENU_STORAGE_KEY = 'warmindo_pos_menu_items';
const RECIPE_STORAGE_KEY = 'warmindo_pos_recipe_items';

const INITIAL_MENU_ITEMS: MenuItemEntity[] = [
  {
    id: '019543e0-0000-7000-8000-000000000040',
    name: 'Indomie Goreng Dok-Dok',
    category: 'noodle',
    basePrice: 12000,
    estimatedCost: 6500,
    isAvailable: true,
    description: 'Mie goreng dimasak kuah nyemek bumbu spesial & sayuran segar',
    createdAt: new Date('2025-01-01T00:00:00Z'),
    updatedAt: new Date('2025-01-01T00:00:00Z'),
    deletedAt: null
  },
  {
    id: '019543e0-0000-7000-8000-000000000041',
    name: 'Indomie Kuah Soto Juara',
    category: 'noodle',
    basePrice: 10000,
    estimatedCost: 5200,
    isAvailable: true,
    description: 'Indomie rasa soto gurih harum jeruk nipis & cabai rawit',
    createdAt: new Date('2025-01-01T00:00:00Z'),
    updatedAt: new Date('2025-01-01T00:00:00Z'),
    deletedAt: null
  },
  {
    id: '019543e0-0000-7000-8000-000000000042',
    name: 'Topping Keju Cheddar',
    category: 'topping',
    basePrice: 3000,
    estimatedCost: 1000,
    isAvailable: true,
    description: 'Parutan keju melimpah di atas mie hangat',
    createdAt: new Date('2025-01-01T00:00:00Z'),
    updatedAt: new Date('2025-01-01T00:00:00Z'),
    deletedAt: null
  },
  {
    id: '019543e0-0000-7000-8000-000000000043',
    name: 'Topping Telur Dadar/Ceplok',
    category: 'topping',
    basePrice: 4000,
    estimatedCost: 2000,
    isAvailable: true,
    description: 'Telur ayam segar bisa request matang / setengah matang',
    createdAt: new Date('2025-01-01T00:00:00Z'),
    updatedAt: new Date('2025-01-01T00:00:00Z'),
    deletedAt: null
  },
  {
    id: '019543e0-0000-7000-8000-000000000044',
    name: 'Topping Kornet Gurih',
    category: 'topping',
    basePrice: 4000,
    estimatedCost: 1650,
    isAvailable: true,
    description: 'Kornet sapi tumis gurih',
    createdAt: new Date('2025-01-01T00:00:00Z'),
    updatedAt: new Date('2025-01-01T00:00:00Z'),
    deletedAt: null
  },
  {
    id: '019543e0-0000-7000-8000-000000000045',
    name: 'Es Teh Manis Jumbo',
    category: 'beverage',
    basePrice: 4000,
    estimatedCost: 800,
    isAvailable: true,
    description: 'Seduhan teh wangi dingin menyegarkan',
    createdAt: new Date('2025-01-01T00:00:00Z'),
    updatedAt: new Date('2025-01-01T00:00:00Z'),
    deletedAt: null
  },
  {
    id: '019543e0-0000-7000-8000-000000000046',
    name: 'Kopi Hitam Mantap',
    category: 'beverage',
    basePrice: 5000,
    estimatedCost: 1600,
    isAvailable: true,
    description: 'Kopi seduh panas untuk menemani begadang',
    createdAt: new Date('2025-01-01T00:00:00Z'),
    updatedAt: new Date('2025-01-01T00:00:00Z'),
    deletedAt: null
  }
];

const INITIAL_RECIPES: RecipeItemEntity[] = [
  // Indomie Dok-Dok -> 1 bks mie goreng, 1 butir telur, 30g sayur
  {
    id: '019543e0-0000-7000-8000-000000000050',
    menuItemId: '019543e0-0000-7000-8000-000000000040',
    ingredientId: '019543e0-0000-7000-8000-000000000030',
    quantityRequired: 1,
    unit: 'pack',
    createdAt: new Date('2025-01-01T00:00:00Z'),
    updatedAt: new Date('2025-01-01T00:00:00Z'),
    deletedAt: null
  },
  {
    id: '019543e0-0000-7000-8000-000000000051',
    menuItemId: '019543e0-0000-7000-8000-000000000040',
    ingredientId: '019543e0-0000-7000-8000-000000000033',
    quantityRequired: 1,
    unit: 'pcs',
    createdAt: new Date('2025-01-01T00:00:00Z'),
    updatedAt: new Date('2025-01-01T00:00:00Z'),
    deletedAt: null
  },
  {
    id: '019543e0-0000-7000-8000-000000000052',
    menuItemId: '019543e0-0000-7000-8000-000000000040',
    ingredientId: '019543e0-0000-7000-8000-000000000036',
    quantityRequired: 30,
    unit: 'gram',
    createdAt: new Date('2025-01-01T00:00:00Z'),
    updatedAt: new Date('2025-01-01T00:00:00Z'),
    deletedAt: null
  },
  // Topping Keju -> 25g keju
  {
    id: '019543e0-0000-7000-8000-000000000053',
    menuItemId: '019543e0-0000-7000-8000-000000000042',
    ingredientId: '019543e0-0000-7000-8000-000000000034',
    quantityRequired: 25,
    unit: 'gram',
    createdAt: new Date('2025-01-01T00:00:00Z'),
    updatedAt: new Date('2025-01-01T00:00:00Z'),
    deletedAt: null
  },
  // Topping Kornet -> 30g kornet
  {
    id: '019543e0-0000-7000-8000-000000000054',
    menuItemId: '019543e0-0000-7000-8000-000000000044',
    ingredientId: '019543e0-0000-7000-8000-000000000035',
    quantityRequired: 30,
    unit: 'gram',
    createdAt: new Date('2025-01-01T00:00:00Z'),
    updatedAt: new Date('2025-01-01T00:00:00Z'),
    deletedAt: null
  }
];

export class LocalStorageMenuItemRepository implements MenuItemRepositoryPort {
  private memoryMenuItems: Map<string, MenuItemEntity> = new Map();
  private memoryRecipes: Map<string, RecipeItemEntity> = new Map();

  constructor() {
    this.ensureInitialized();
  }

  private isBrowser(): boolean {
    return typeof window !== 'undefined' && typeof localStorage !== 'undefined';
  }

  private ensureInitialized(): void {
    if (this.isBrowser()) {
      if (!localStorage.getItem(MENU_STORAGE_KEY)) {
        localStorage.setItem(MENU_STORAGE_KEY, JSON.stringify(INITIAL_MENU_ITEMS));
      }
      if (!localStorage.getItem(RECIPE_STORAGE_KEY)) {
        localStorage.setItem(RECIPE_STORAGE_KEY, JSON.stringify(INITIAL_RECIPES));
      }
    } else {
      if (this.memoryMenuItems.size === 0) {
        INITIAL_MENU_ITEMS.forEach((m) => this.memoryMenuItems.set(m.id, { ...m }));
      }
      if (this.memoryRecipes.size === 0) {
        INITIAL_RECIPES.forEach((r) => this.memoryRecipes.set(r.id, { ...r }));
      }
    }
  }

  private getMenuItemsFromStorage(): MenuItemEntity[] {
    if (this.isBrowser()) {
      const raw = localStorage.getItem(MENU_STORAGE_KEY);
      if (!raw) return [];
      try {
        const parsed = JSON.parse(raw) as Array<MenuItemEntity & { createdAt: string; updatedAt: string; deletedAt?: string | null }>;
        return parsed.map((item) => ({
          ...item,
          createdAt: new Date(item.createdAt),
          updatedAt: new Date(item.updatedAt),
          deletedAt: item.deletedAt ? new Date(item.deletedAt) : null
        }));
      } catch (errorRaw: unknown) {
        const error = errorRaw instanceof Error ? errorRaw : new Error(String(errorRaw));
        console.error('Failed to parse menu items from localStorage:', error.message);
        return [];
      }
    }
    return Array.from(this.memoryMenuItems.values());
  }

  private saveMenuItemsToStorage(items: MenuItemEntity[]): void {
    if (this.isBrowser()) {
      localStorage.setItem(MENU_STORAGE_KEY, JSON.stringify(items));
    } else {
      this.memoryMenuItems.clear();
      items.forEach((m) => this.memoryMenuItems.set(m.id, { ...m }));
    }
  }

  private getRecipesFromStorage(): RecipeItemEntity[] {
    if (this.isBrowser()) {
      const raw = localStorage.getItem(RECIPE_STORAGE_KEY);
      if (!raw) return [];
      try {
        const parsed = JSON.parse(raw) as Array<RecipeItemEntity & { createdAt: string; updatedAt: string; deletedAt?: string | null }>;
        return parsed.map((item) => ({
          ...item,
          createdAt: new Date(item.createdAt),
          updatedAt: new Date(item.updatedAt),
          deletedAt: item.deletedAt ? new Date(item.deletedAt) : null
        }));
      } catch (errorRaw: unknown) {
        const error = errorRaw instanceof Error ? errorRaw : new Error(String(errorRaw));
        console.error('Failed to parse recipes from localStorage:', error.message);
        return [];
      }
    }
    return Array.from(this.memoryRecipes.values());
  }

  private saveRecipesToStorage(recipes: RecipeItemEntity[]): void {
    if (this.isBrowser()) {
      localStorage.setItem(RECIPE_STORAGE_KEY, JSON.stringify(recipes));
    } else {
      this.memoryRecipes.clear();
      recipes.forEach((r) => this.memoryRecipes.set(r.id, { ...r }));
    }
  }

  async findById(id: string): Promise<MenuItemEntity | null> {
    await simulateNetworkDelay();
    const list = this.getMenuItemsFromStorage();
    const item = list.find((m) => m.id === id && m.deletedAt === null);
    return item ? { ...item } : null;
  }

  async findByIdWithRecipe(id: string): Promise<MenuItemWithRecipe | null> {
    await simulateNetworkDelay();
    const item = await this.findById(id);
    if (!item) return null;

    const allRecipes = this.getRecipesFromStorage();
    const recipe = allRecipes.filter((r) => r.menuItemId === id && r.deletedAt === null);

    return {
      ...item,
      recipe
    };
  }

  async findAll(filter?: MenuItemFilterParams): Promise<MenuItemEntity[]> {
    await simulateNetworkDelay();
    let list = this.getMenuItemsFromStorage().filter((m) => m.deletedAt === null);

    if (filter) {
      if (filter.category) {
        list = list.filter((m) => m.category === filter.category);
      }
      if (filter.availableOnly !== undefined) {
        list = list.filter((m) => m.isAvailable === filter.availableOnly);
      }
      if (filter.searchQuery && filter.searchQuery.trim().length > 0) {
        const query = filter.searchQuery.toLowerCase().trim();
        list = list.filter((m) => m.name.toLowerCase().includes(query));
      }
    }

    return list;
  }

  async findAllWithRecipes(filter?: MenuItemFilterParams): Promise<MenuItemWithRecipe[]> {
    await simulateNetworkDelay();
    const menuItems = await this.findAll(filter);
    const allRecipes = this.getRecipesFromStorage().filter((r) => r.deletedAt === null);

    return menuItems.map((item) => {
      const itemRecipes = allRecipes.filter((r) => r.menuItemId === item.id);
      return {
        ...item,
        recipe: itemRecipes
      };
    });
  }

  async create(input: CreateMenuItemInput): Promise<MenuItemWithRecipe> {
    await simulateNetworkDelay();
    const menuList = this.getMenuItemsFromStorage();
    const now = new Date();
    const newId = generateEntityId();

    const newItem: MenuItemEntity = {
      id: newId,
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
    };

    menuList.push(newItem);
    this.saveMenuItemsToStorage(menuList);

    const recipeEntities: RecipeItemEntity[] = [];
    if (input.recipe && input.recipe.length > 0) {
      const allRecipes = this.getRecipesFromStorage();
      for (const recipeItem of input.recipe) {
        const recipeEntity: RecipeItemEntity = {
          id: generateEntityId(),
          menuItemId: newId,
          ingredientId: recipeItem.ingredientId,
          quantityRequired: recipeItem.quantityRequired,
          unit: 'pcs',
          createdAt: now,
          updatedAt: now,
          deletedAt: null
        };
        allRecipes.push(recipeEntity);
        recipeEntities.push(recipeEntity);
      }
      this.saveRecipesToStorage(allRecipes);
    }

    return {
      ...newItem,
      recipe: recipeEntities
    };
  }

  async update(id: string, input: UpdateMenuItemInput): Promise<MenuItemEntity | null> {
    await simulateNetworkDelay();
    const list = this.getMenuItemsFromStorage();
    const index = list.findIndex((m) => m.id === id && m.deletedAt === null);
    if (index === -1) return null;

    const existing = list[index];
    if (!existing) return null;

    const updatedItem: MenuItemEntity = {
      ...existing,
      name: input.name ?? existing.name,
      category: input.category ?? existing.category,
      basePrice: input.basePrice ?? existing.basePrice,
      estimatedCost: input.estimatedCost ?? existing.estimatedCost,
      isAvailable: input.isAvailable !== undefined ? input.isAvailable : existing.isAvailable,
      imageUrl: input.imageUrl ?? existing.imageUrl,
      description: input.description ?? existing.description,
      updatedAt: new Date()
    };

    list[index] = updatedItem;
    this.saveMenuItemsToStorage(list);
    return { ...updatedItem };
  }

  async setRecipe(
    menuItemId: string,
    items: Array<{ ingredientId: string; quantityRequired: number }>
  ): Promise<RecipeItemEntity[]> {
    await simulateNetworkDelay();
    const allRecipes = this.getRecipesFromStorage();
    const now = new Date();

    // Mark previous active recipe items for this menu as deleted
    const filteredRecipes = allRecipes.map((r) =>
      r.menuItemId === menuItemId && r.deletedAt === null
        ? { ...r, deletedAt: now, updatedAt: now }
        : r
    );

    const newCreatedList: RecipeItemEntity[] = [];
    for (const item of items) {
      const newRecipe: RecipeItemEntity = {
        id: generateEntityId(),
        menuItemId,
        ingredientId: item.ingredientId,
        quantityRequired: item.quantityRequired,
        unit: 'pcs',
        createdAt: now,
        updatedAt: now,
        deletedAt: null
      };
      filteredRecipes.push(newRecipe);
      newCreatedList.push(newRecipe);
    }

    this.saveRecipesToStorage(filteredRecipes);
    return newCreatedList;
  }

  async toggleAvailability(id: string, isAvailable: boolean): Promise<MenuItemEntity | null> {
    return this.update(id, { isAvailable });
  }

  async softDelete(id: string): Promise<boolean> {
    await simulateNetworkDelay();
    const list = this.getMenuItemsFromStorage();
    const index = list.findIndex((m) => m.id === id && m.deletedAt === null);
    if (index === -1) return false;

    const existing = list[index];
    if (!existing) return false;

    list[index] = {
      ...existing,
      deletedAt: new Date(),
      updatedAt: new Date()
    };
    this.saveMenuItemsToStorage(list);
    return true;
  }
}
