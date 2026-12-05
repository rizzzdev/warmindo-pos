import { uuidv7 } from 'uuidv7';
import { c as computeStockStatus } from './ingredient.domain-BqtC3Vp8.js';

function generateEntityId() {
  return uuidv7();
}
async function simulateNetworkDelay(minMs = 300, maxMs = 1e3) {
  const delay = Math.floor(Math.random() * (maxMs - minMs + 1)) + minMs;
  return new Promise((resolve) => setTimeout(resolve, delay));
}
const STORAGE_KEY$1 = "warmindo_pos_users";
const INITIAL_USERS = [
  {
    id: "019543e0-0000-7000-8000-000000000001",
    username: "owner",
    fullName: "Mas Agus (Owner)",
    pinHash: "123456",
    role: "owner",
    currentShift: "morning",
    isActive: true,
    createdAt: /* @__PURE__ */ new Date("2025-01-01T00:00:00Z"),
    updatedAt: /* @__PURE__ */ new Date("2025-01-01T00:00:00Z"),
    deletedAt: null
  },
  {
    id: "019543e0-0000-7000-8000-000000000002",
    username: "kasir1",
    fullName: "Budi Santoso",
    pinHash: "111111",
    role: "cashier",
    currentShift: "morning",
    isActive: true,
    createdAt: /* @__PURE__ */ new Date("2025-01-01T00:00:00Z"),
    updatedAt: /* @__PURE__ */ new Date("2025-01-01T00:00:00Z"),
    deletedAt: null
  },
  {
    id: "019543e0-0000-7000-8000-000000000003",
    username: "cooker1",
    fullName: "Kang Asep",
    pinHash: "222222",
    role: "cook",
    currentShift: "morning",
    isActive: true,
    createdAt: /* @__PURE__ */ new Date("2025-01-01T00:00:00Z"),
    updatedAt: /* @__PURE__ */ new Date("2025-01-01T00:00:00Z"),
    deletedAt: null
  }
];
class LocalStorageUserRepository {
  memoryFallback = /* @__PURE__ */ new Map();
  constructor() {
    this.ensureInitialized();
  }
  isBrowser() {
    return typeof window !== "undefined" && typeof localStorage !== "undefined";
  }
  ensureInitialized() {
    if (this.isBrowser()) {
      const stored = localStorage.getItem(STORAGE_KEY$1);
      if (!stored) {
        localStorage.setItem(STORAGE_KEY$1, JSON.stringify(INITIAL_USERS));
      }
    } else {
      if (this.memoryFallback.size === 0) {
        INITIAL_USERS.forEach((u) => this.memoryFallback.set(u.id, { ...u }));
      }
    }
  }
  getAllFromStorage() {
    if (this.isBrowser()) {
      const raw = localStorage.getItem(STORAGE_KEY$1);
      if (!raw) return [];
      try {
        const parsed = JSON.parse(raw);
        return parsed.map((item) => ({
          ...item,
          createdAt: new Date(item.createdAt),
          updatedAt: new Date(item.updatedAt),
          deletedAt: item.deletedAt ? new Date(item.deletedAt) : null
        }));
      } catch (errorRaw) {
        const error = errorRaw instanceof Error ? errorRaw : new Error(String(errorRaw));
        console.error("Failed to parse users from localStorage:", error.message);
        return [];
      }
    }
    return Array.from(this.memoryFallback.values());
  }
  saveToStorage(users) {
    if (this.isBrowser()) {
      localStorage.setItem(STORAGE_KEY$1, JSON.stringify(users));
    } else {
      this.memoryFallback.clear();
      users.forEach((u) => this.memoryFallback.set(u.id, { ...u }));
    }
  }
  async findById(id) {
    await simulateNetworkDelay();
    const list = this.getAllFromStorage();
    const user = list.find((u) => u.id === id && u.deletedAt === null);
    return user ? { ...user } : null;
  }
  async findByUsername(username) {
    await simulateNetworkDelay();
    const list = this.getAllFromStorage();
    const user = list.find((u) => u.username.toLowerCase() === username.toLowerCase() && u.deletedAt === null);
    return user ? { ...user } : null;
  }
  async findAll(includeInactive = false) {
    await simulateNetworkDelay();
    const list = this.getAllFromStorage();
    return list.filter((u) => u.deletedAt === null && (includeInactive || u.isActive));
  }
  async create(input) {
    await simulateNetworkDelay();
    const list = this.getAllFromStorage();
    const now = /* @__PURE__ */ new Date();
    const newUser = {
      id: generateEntityId(),
      username: input.username,
      fullName: input.fullName,
      pinHash: input.pin,
      role: input.role,
      currentShift: input.currentShift,
      isActive: true,
      createdAt: now,
      updatedAt: now,
      deletedAt: null
    };
    list.push(newUser);
    this.saveToStorage(list);
    return { ...newUser };
  }
  async update(id, input) {
    await simulateNetworkDelay();
    const list = this.getAllFromStorage();
    const index = list.findIndex((u) => u.id === id && u.deletedAt === null);
    if (index === -1) return null;
    const existing = list[index];
    if (!existing) return null;
    const updatedUser = {
      ...existing,
      fullName: input.fullName ?? existing.fullName,
      pinHash: input.pin ?? existing.pinHash,
      role: input.role ?? existing.role,
      currentShift: input.currentShift ?? existing.currentShift,
      isActive: input.isActive ?? existing.isActive,
      updatedAt: /* @__PURE__ */ new Date()
    };
    list[index] = updatedUser;
    this.saveToStorage(list);
    return { ...updatedUser };
  }
  async softDelete(id) {
    await simulateNetworkDelay();
    const list = this.getAllFromStorage();
    const index = list.findIndex((u) => u.id === id && u.deletedAt === null);
    if (index === -1) return false;
    const existing = list[index];
    if (!existing) return false;
    list[index] = {
      ...existing,
      deletedAt: /* @__PURE__ */ new Date(),
      updatedAt: /* @__PURE__ */ new Date()
    };
    this.saveToStorage(list);
    return true;
  }
}
const MENU_STORAGE_KEY = "warmindo_pos_menu_items";
const RECIPE_STORAGE_KEY = "warmindo_pos_recipe_items";
const INITIAL_MENU_ITEMS = [
  {
    id: "019543e0-0000-7000-8000-000000000040",
    name: "Indomie Goreng Dok-Dok",
    category: "noodle",
    basePrice: 12e3,
    estimatedCost: 6500,
    isAvailable: true,
    description: "Mie goreng dimasak kuah nyemek bumbu spesial & sayuran segar",
    createdAt: /* @__PURE__ */ new Date("2025-01-01T00:00:00Z"),
    updatedAt: /* @__PURE__ */ new Date("2025-01-01T00:00:00Z"),
    deletedAt: null
  },
  {
    id: "019543e0-0000-7000-8000-000000000041",
    name: "Indomie Kuah Soto Juara",
    category: "noodle",
    basePrice: 1e4,
    estimatedCost: 5200,
    isAvailable: true,
    description: "Indomie rasa soto gurih harum jeruk nipis & cabai rawit",
    createdAt: /* @__PURE__ */ new Date("2025-01-01T00:00:00Z"),
    updatedAt: /* @__PURE__ */ new Date("2025-01-01T00:00:00Z"),
    deletedAt: null
  },
  {
    id: "019543e0-0000-7000-8000-000000000042",
    name: "Topping Keju Cheddar",
    category: "topping",
    basePrice: 3e3,
    estimatedCost: 1e3,
    isAvailable: true,
    description: "Parutan keju melimpah di atas mie hangat",
    createdAt: /* @__PURE__ */ new Date("2025-01-01T00:00:00Z"),
    updatedAt: /* @__PURE__ */ new Date("2025-01-01T00:00:00Z"),
    deletedAt: null
  },
  {
    id: "019543e0-0000-7000-8000-000000000043",
    name: "Topping Telur Dadar/Ceplok",
    category: "topping",
    basePrice: 4e3,
    estimatedCost: 2e3,
    isAvailable: true,
    description: "Telur ayam segar bisa request matang / setengah matang",
    createdAt: /* @__PURE__ */ new Date("2025-01-01T00:00:00Z"),
    updatedAt: /* @__PURE__ */ new Date("2025-01-01T00:00:00Z"),
    deletedAt: null
  },
  {
    id: "019543e0-0000-7000-8000-000000000044",
    name: "Topping Kornet Gurih",
    category: "topping",
    basePrice: 4e3,
    estimatedCost: 1650,
    isAvailable: true,
    description: "Kornet sapi tumis gurih",
    createdAt: /* @__PURE__ */ new Date("2025-01-01T00:00:00Z"),
    updatedAt: /* @__PURE__ */ new Date("2025-01-01T00:00:00Z"),
    deletedAt: null
  },
  {
    id: "019543e0-0000-7000-8000-000000000045",
    name: "Es Teh Manis Jumbo",
    category: "beverage",
    basePrice: 4e3,
    estimatedCost: 800,
    isAvailable: true,
    description: "Seduhan teh wangi dingin menyegarkan",
    createdAt: /* @__PURE__ */ new Date("2025-01-01T00:00:00Z"),
    updatedAt: /* @__PURE__ */ new Date("2025-01-01T00:00:00Z"),
    deletedAt: null
  },
  {
    id: "019543e0-0000-7000-8000-000000000046",
    name: "Kopi Hitam Mantap",
    category: "beverage",
    basePrice: 5e3,
    estimatedCost: 1600,
    isAvailable: true,
    description: "Kopi seduh panas untuk menemani begadang",
    createdAt: /* @__PURE__ */ new Date("2025-01-01T00:00:00Z"),
    updatedAt: /* @__PURE__ */ new Date("2025-01-01T00:00:00Z"),
    deletedAt: null
  }
];
const INITIAL_RECIPES = [
  // Indomie Dok-Dok -> 1 bks mie goreng, 1 butir telur, 30g sayur
  {
    id: "019543e0-0000-7000-8000-000000000050",
    menuItemId: "019543e0-0000-7000-8000-000000000040",
    ingredientId: "019543e0-0000-7000-8000-000000000030",
    quantityRequired: 1,
    unit: "pack",
    createdAt: /* @__PURE__ */ new Date("2025-01-01T00:00:00Z"),
    updatedAt: /* @__PURE__ */ new Date("2025-01-01T00:00:00Z"),
    deletedAt: null
  },
  {
    id: "019543e0-0000-7000-8000-000000000051",
    menuItemId: "019543e0-0000-7000-8000-000000000040",
    ingredientId: "019543e0-0000-7000-8000-000000000033",
    quantityRequired: 1,
    unit: "pcs",
    createdAt: /* @__PURE__ */ new Date("2025-01-01T00:00:00Z"),
    updatedAt: /* @__PURE__ */ new Date("2025-01-01T00:00:00Z"),
    deletedAt: null
  },
  {
    id: "019543e0-0000-7000-8000-000000000052",
    menuItemId: "019543e0-0000-7000-8000-000000000040",
    ingredientId: "019543e0-0000-7000-8000-000000000036",
    quantityRequired: 30,
    unit: "gram",
    createdAt: /* @__PURE__ */ new Date("2025-01-01T00:00:00Z"),
    updatedAt: /* @__PURE__ */ new Date("2025-01-01T00:00:00Z"),
    deletedAt: null
  },
  // Topping Keju -> 25g keju
  {
    id: "019543e0-0000-7000-8000-000000000053",
    menuItemId: "019543e0-0000-7000-8000-000000000042",
    ingredientId: "019543e0-0000-7000-8000-000000000034",
    quantityRequired: 25,
    unit: "gram",
    createdAt: /* @__PURE__ */ new Date("2025-01-01T00:00:00Z"),
    updatedAt: /* @__PURE__ */ new Date("2025-01-01T00:00:00Z"),
    deletedAt: null
  },
  // Topping Kornet -> 30g kornet
  {
    id: "019543e0-0000-7000-8000-000000000054",
    menuItemId: "019543e0-0000-7000-8000-000000000044",
    ingredientId: "019543e0-0000-7000-8000-000000000035",
    quantityRequired: 30,
    unit: "gram",
    createdAt: /* @__PURE__ */ new Date("2025-01-01T00:00:00Z"),
    updatedAt: /* @__PURE__ */ new Date("2025-01-01T00:00:00Z"),
    deletedAt: null
  }
];
class LocalStorageMenuItemRepository {
  memoryMenuItems = /* @__PURE__ */ new Map();
  memoryRecipes = /* @__PURE__ */ new Map();
  constructor() {
    this.ensureInitialized();
  }
  isBrowser() {
    return typeof window !== "undefined" && typeof localStorage !== "undefined";
  }
  ensureInitialized() {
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
  getMenuItemsFromStorage() {
    if (this.isBrowser()) {
      const raw = localStorage.getItem(MENU_STORAGE_KEY);
      if (!raw) return [];
      try {
        const parsed = JSON.parse(raw);
        return parsed.map((item) => ({
          ...item,
          createdAt: new Date(item.createdAt),
          updatedAt: new Date(item.updatedAt),
          deletedAt: item.deletedAt ? new Date(item.deletedAt) : null
        }));
      } catch (errorRaw) {
        const error = errorRaw instanceof Error ? errorRaw : new Error(String(errorRaw));
        console.error("Failed to parse menu items from localStorage:", error.message);
        return [];
      }
    }
    return Array.from(this.memoryMenuItems.values());
  }
  saveMenuItemsToStorage(items) {
    if (this.isBrowser()) {
      localStorage.setItem(MENU_STORAGE_KEY, JSON.stringify(items));
    } else {
      this.memoryMenuItems.clear();
      items.forEach((m) => this.memoryMenuItems.set(m.id, { ...m }));
    }
  }
  getRecipesFromStorage() {
    if (this.isBrowser()) {
      const raw = localStorage.getItem(RECIPE_STORAGE_KEY);
      if (!raw) return [];
      try {
        const parsed = JSON.parse(raw);
        return parsed.map((item) => ({
          ...item,
          createdAt: new Date(item.createdAt),
          updatedAt: new Date(item.updatedAt),
          deletedAt: item.deletedAt ? new Date(item.deletedAt) : null
        }));
      } catch (errorRaw) {
        const error = errorRaw instanceof Error ? errorRaw : new Error(String(errorRaw));
        console.error("Failed to parse recipes from localStorage:", error.message);
        return [];
      }
    }
    return Array.from(this.memoryRecipes.values());
  }
  saveRecipesToStorage(recipes) {
    if (this.isBrowser()) {
      localStorage.setItem(RECIPE_STORAGE_KEY, JSON.stringify(recipes));
    } else {
      this.memoryRecipes.clear();
      recipes.forEach((r) => this.memoryRecipes.set(r.id, { ...r }));
    }
  }
  async findById(id) {
    await simulateNetworkDelay();
    const list = this.getMenuItemsFromStorage();
    const item = list.find((m) => m.id === id && m.deletedAt === null);
    return item ? { ...item } : null;
  }
  async findByIdWithRecipe(id) {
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
  async findAll(filter) {
    await simulateNetworkDelay();
    let list = this.getMenuItemsFromStorage().filter((m) => m.deletedAt === null);
    if (filter) {
      if (filter.category) {
        list = list.filter((m) => m.category === filter.category);
      }
      if (filter.availableOnly !== void 0) {
        list = list.filter((m) => m.isAvailable === filter.availableOnly);
      }
      if (filter.searchQuery && filter.searchQuery.trim().length > 0) {
        const query = filter.searchQuery.toLowerCase().trim();
        list = list.filter((m) => m.name.toLowerCase().includes(query));
      }
    }
    return list;
  }
  async findAllWithRecipes(filter) {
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
  async create(input) {
    await simulateNetworkDelay();
    const menuList = this.getMenuItemsFromStorage();
    const now = /* @__PURE__ */ new Date();
    const newId = generateEntityId();
    const newItem = {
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
    const recipeEntities = [];
    if (input.recipe && input.recipe.length > 0) {
      const allRecipes = this.getRecipesFromStorage();
      for (const recipeItem of input.recipe) {
        const recipeEntity = {
          id: generateEntityId(),
          menuItemId: newId,
          ingredientId: recipeItem.ingredientId,
          quantityRequired: recipeItem.quantityRequired,
          unit: "pcs",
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
  async update(id, input) {
    await simulateNetworkDelay();
    const list = this.getMenuItemsFromStorage();
    const index = list.findIndex((m) => m.id === id && m.deletedAt === null);
    if (index === -1) return null;
    const existing = list[index];
    if (!existing) return null;
    const updatedItem = {
      ...existing,
      name: input.name ?? existing.name,
      category: input.category ?? existing.category,
      basePrice: input.basePrice ?? existing.basePrice,
      estimatedCost: input.estimatedCost ?? existing.estimatedCost,
      isAvailable: input.isAvailable !== void 0 ? input.isAvailable : existing.isAvailable,
      imageUrl: input.imageUrl ?? existing.imageUrl,
      description: input.description ?? existing.description,
      updatedAt: /* @__PURE__ */ new Date()
    };
    list[index] = updatedItem;
    this.saveMenuItemsToStorage(list);
    return { ...updatedItem };
  }
  async setRecipe(menuItemId, items) {
    await simulateNetworkDelay();
    const allRecipes = this.getRecipesFromStorage();
    const now = /* @__PURE__ */ new Date();
    const filteredRecipes = allRecipes.map(
      (r) => r.menuItemId === menuItemId && r.deletedAt === null ? { ...r, deletedAt: now, updatedAt: now } : r
    );
    const newCreatedList = [];
    for (const item of items) {
      const newRecipe = {
        id: generateEntityId(),
        menuItemId,
        ingredientId: item.ingredientId,
        quantityRequired: item.quantityRequired,
        unit: "pcs",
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
  async toggleAvailability(id, isAvailable) {
    return this.update(id, { isAvailable });
  }
  async softDelete(id) {
    await simulateNetworkDelay();
    const list = this.getMenuItemsFromStorage();
    const index = list.findIndex((m) => m.id === id && m.deletedAt === null);
    if (index === -1) return false;
    const existing = list[index];
    if (!existing) return false;
    list[index] = {
      ...existing,
      deletedAt: /* @__PURE__ */ new Date(),
      updatedAt: /* @__PURE__ */ new Date()
    };
    this.saveMenuItemsToStorage(list);
    return true;
  }
}
const STORAGE_KEY = "warmindo_pos_ingredients";
const INITIAL_INGREDIENTS = [
  {
    id: "019543e0-0000-7000-8000-000000000030",
    name: "Indomie Goreng Original",
    category: "noodle",
    unit: "pack",
    currentStock: 48,
    minimumStockThreshold: 10,
    costPerUnit: 3100,
    status: "safe",
    createdAt: /* @__PURE__ */ new Date("2025-01-01T00:00:00Z"),
    updatedAt: /* @__PURE__ */ new Date("2025-01-01T00:00:00Z"),
    deletedAt: null
  },
  {
    id: "019543e0-0000-7000-8000-000000000031",
    name: "Indomie Kuah Ayam Bawang",
    category: "noodle",
    unit: "pack",
    currentStock: 35,
    minimumStockThreshold: 10,
    costPerUnit: 3100,
    status: "safe",
    createdAt: /* @__PURE__ */ new Date("2025-01-01T00:00:00Z"),
    updatedAt: /* @__PURE__ */ new Date("2025-01-01T00:00:00Z"),
    deletedAt: null
  },
  {
    id: "019543e0-0000-7000-8000-000000000032",
    name: "Indomie Kuah Soto Mie",
    category: "noodle",
    unit: "pack",
    currentStock: 8,
    minimumStockThreshold: 10,
    costPerUnit: 3100,
    status: "low",
    createdAt: /* @__PURE__ */ new Date("2025-01-01T00:00:00Z"),
    updatedAt: /* @__PURE__ */ new Date("2025-01-01T00:00:00Z"),
    deletedAt: null
  },
  {
    id: "019543e0-0000-7000-8000-000000000033",
    name: "Telur Ayam Segar",
    category: "egg",
    unit: "pcs",
    currentStock: 60,
    minimumStockThreshold: 15,
    costPerUnit: 2e3,
    status: "safe",
    createdAt: /* @__PURE__ */ new Date("2025-01-01T00:00:00Z"),
    updatedAt: /* @__PURE__ */ new Date("2025-01-01T00:00:00Z"),
    deletedAt: null
  },
  {
    id: "019543e0-0000-7000-8000-000000000034",
    name: "Keju Cheddar Parut",
    category: "topping",
    unit: "gram",
    currentStock: 450,
    minimumStockThreshold: 100,
    costPerUnit: 40,
    status: "safe",
    createdAt: /* @__PURE__ */ new Date("2025-01-01T00:00:00Z"),
    updatedAt: /* @__PURE__ */ new Date("2025-01-01T00:00:00Z"),
    deletedAt: null
  },
  {
    id: "019543e0-0000-7000-8000-000000000035",
    name: "Kornet Sapi Olahan",
    category: "topping",
    unit: "gram",
    currentStock: 320,
    minimumStockThreshold: 80,
    costPerUnit: 55,
    status: "safe",
    createdAt: /* @__PURE__ */ new Date("2025-01-01T00:00:00Z"),
    updatedAt: /* @__PURE__ */ new Date("2025-01-01T00:00:00Z"),
    deletedAt: null
  },
  {
    id: "019543e0-0000-7000-8000-000000000036",
    name: "Sawi Hijau & Daun Bawang",
    category: "vegetable",
    unit: "gram",
    currentStock: 800,
    minimumStockThreshold: 200,
    costPerUnit: 15,
    status: "safe",
    createdAt: /* @__PURE__ */ new Date("2025-01-01T00:00:00Z"),
    updatedAt: /* @__PURE__ */ new Date("2025-01-01T00:00:00Z"),
    deletedAt: null
  },
  {
    id: "019543e0-0000-7000-8000-000000000037",
    name: "Cabai Rawit Merah (Giling)",
    category: "condiment",
    unit: "gram",
    currentStock: 250,
    minimumStockThreshold: 50,
    costPerUnit: 45,
    status: "safe",
    createdAt: /* @__PURE__ */ new Date("2025-01-01T00:00:00Z"),
    updatedAt: /* @__PURE__ */ new Date("2025-01-01T00:00:00Z"),
    deletedAt: null
  },
  {
    id: "019543e0-0000-7000-8000-000000000038",
    name: "Teh Celup Sariwangi",
    category: "beverage_base",
    unit: "pcs",
    currentStock: 80,
    minimumStockThreshold: 20,
    costPerUnit: 350,
    status: "safe",
    createdAt: /* @__PURE__ */ new Date("2025-01-01T00:00:00Z"),
    updatedAt: /* @__PURE__ */ new Date("2025-01-01T00:00:00Z"),
    deletedAt: null
  },
  {
    id: "019543e0-0000-7000-8000-000000000039",
    name: "Sachet Kopi Hitam GoodDay",
    category: "beverage_base",
    unit: "pcs",
    currentStock: 50,
    minimumStockThreshold: 15,
    costPerUnit: 1500,
    status: "safe",
    createdAt: /* @__PURE__ */ new Date("2025-01-01T00:00:00Z"),
    updatedAt: /* @__PURE__ */ new Date("2025-01-01T00:00:00Z"),
    deletedAt: null
  }
];
class LocalStorageIngredientRepository {
  memoryFallback = /* @__PURE__ */ new Map();
  constructor() {
    this.ensureInitialized();
  }
  isBrowser() {
    return typeof window !== "undefined" && typeof localStorage !== "undefined";
  }
  ensureInitialized() {
    if (this.isBrowser()) {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (!stored) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_INGREDIENTS));
      }
    } else {
      if (this.memoryFallback.size === 0) {
        INITIAL_INGREDIENTS.forEach((item) => this.memoryFallback.set(item.id, { ...item }));
      }
    }
  }
  getAllFromStorage() {
    if (this.isBrowser()) {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      try {
        const parsed = JSON.parse(raw);
        return parsed.map((item) => ({
          ...item,
          createdAt: new Date(item.createdAt),
          updatedAt: new Date(item.updatedAt),
          deletedAt: item.deletedAt ? new Date(item.deletedAt) : null
        }));
      } catch (errorRaw) {
        const error = errorRaw instanceof Error ? errorRaw : new Error(String(errorRaw));
        console.error("Failed to parse ingredients from localStorage:", error.message);
        return [];
      }
    }
    return Array.from(this.memoryFallback.values());
  }
  saveToStorage(items) {
    if (this.isBrowser()) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } else {
      this.memoryFallback.clear();
      items.forEach((item) => this.memoryFallback.set(item.id, { ...item }));
    }
  }
  async findById(id) {
    await simulateNetworkDelay();
    const list = this.getAllFromStorage();
    const item = list.find((i) => i.id === id && i.deletedAt === null);
    return item ? { ...item } : null;
  }
  async findByName(name) {
    await simulateNetworkDelay();
    const list = this.getAllFromStorage();
    const item = list.find((i) => i.name.toLowerCase() === name.toLowerCase() && i.deletedAt === null);
    return item ? { ...item } : null;
  }
  async findAll(filter) {
    await simulateNetworkDelay();
    let list = this.getAllFromStorage().filter((i) => i.deletedAt === null);
    if (filter) {
      if (filter.category) {
        list = list.filter((i) => i.category === filter.category);
      }
      if (filter.status) {
        list = list.filter((i) => i.status === filter.status);
      }
      if (filter.lowStockOnly) {
        list = list.filter((i) => i.status === "low" || i.status === "out_of_stock");
      }
      if (filter.searchQuery && filter.searchQuery.trim().length > 0) {
        const query = filter.searchQuery.toLowerCase().trim();
        list = list.filter((i) => i.name.toLowerCase().includes(query));
      }
    }
    return list;
  }
  async create(input) {
    await simulateNetworkDelay();
    const list = this.getAllFromStorage();
    const now = /* @__PURE__ */ new Date();
    const status = computeStockStatus(input.currentStock, input.minimumStockThreshold);
    const newItem = {
      id: generateEntityId(),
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
    };
    list.push(newItem);
    this.saveToStorage(list);
    return { ...newItem };
  }
  async update(id, input) {
    await simulateNetworkDelay();
    const list = this.getAllFromStorage();
    const index = list.findIndex((i) => i.id === id && i.deletedAt === null);
    if (index === -1) return null;
    const existing = list[index];
    if (!existing) return null;
    const newStock = input.currentStock !== void 0 ? input.currentStock : existing.currentStock;
    const newThreshold = input.minimumStockThreshold !== void 0 ? input.minimumStockThreshold : existing.minimumStockThreshold;
    const newStatus = input.status ?? computeStockStatus(newStock, newThreshold);
    const updatedItem = {
      ...existing,
      name: input.name ?? existing.name,
      category: input.category ?? existing.category,
      unit: input.unit ?? existing.unit,
      currentStock: newStock,
      minimumStockThreshold: newThreshold,
      costPerUnit: input.costPerUnit ?? existing.costPerUnit,
      status: newStatus,
      updatedAt: /* @__PURE__ */ new Date()
    };
    list[index] = updatedItem;
    this.saveToStorage(list);
    return { ...updatedItem };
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
    await simulateNetworkDelay();
    const list = this.getAllFromStorage();
    const index = list.findIndex((i) => i.id === id && i.deletedAt === null);
    if (index === -1) return false;
    const existing = list[index];
    if (!existing) return false;
    list[index] = {
      ...existing,
      deletedAt: /* @__PURE__ */ new Date(),
      updatedAt: /* @__PURE__ */ new Date()
    };
    this.saveToStorage(list);
    return true;
  }
}
const CUSTOMERS_KEY = "warmindo_pos_customers";
const TIERS_KEY = "warmindo_pos_tiers";
const INITIAL_TIERS = [
  {
    id: "019543e0-0000-7000-8000-000000000010",
    name: "Warga Biasa",
    iconName: "military_tech",
    minVisits: 0,
    discountPercentage: 0,
    perkDescription: "Harga normal & senyuman ramah kasir",
    badgeColor: "slate",
    createdAt: /* @__PURE__ */ new Date("2025-01-01T00:00:00Z"),
    updatedAt: /* @__PURE__ */ new Date("2025-01-01T00:00:00Z"),
    deletedAt: null
  },
  {
    id: "019543e0-0000-7000-8000-000000000011",
    name: "Pelanggan Setia",
    iconName: "workspace_premium",
    minVisits: 5,
    discountPercentage: 5,
    perkDescription: "Diskon 5% tiap makan di tempat",
    badgeColor: "amber",
    createdAt: /* @__PURE__ */ new Date("2025-01-01T00:00:00Z"),
    updatedAt: /* @__PURE__ */ new Date("2025-01-01T00:00:00Z"),
    deletedAt: null
  },
  {
    id: "019543e0-0000-7000-8000-000000000012",
    name: "Sultan Warmindo",
    iconName: "diamond",
    minVisits: 15,
    discountPercentage: 10,
    perkDescription: "Diskon 10% + Es Teh Manis gratis per transaksi",
    badgeColor: "purple",
    createdAt: /* @__PURE__ */ new Date("2025-01-01T00:00:00Z"),
    updatedAt: /* @__PURE__ */ new Date("2025-01-01T00:00:00Z"),
    deletedAt: null
  }
];
const INITIAL_CUSTOMERS = [
  {
    id: "019543e0-0000-7000-8000-000000000020",
    name: "Dimas Aditya",
    phoneNumber: "081234567890",
    tierId: "019543e0-0000-7000-8000-000000000011",
    totalVisits: 8,
    totalSpent: 16e4,
    lastVisitAt: /* @__PURE__ */ new Date("2025-08-28T12:00:00Z"),
    createdAt: /* @__PURE__ */ new Date("2025-01-01T00:00:00Z"),
    updatedAt: /* @__PURE__ */ new Date("2025-08-28T12:00:00Z"),
    deletedAt: null
  },
  {
    id: "019543e0-0000-7000-8000-000000000021",
    name: "Siti Rahmawati",
    phoneNumber: "085712345678",
    tierId: "019543e0-0000-7000-8000-000000000012",
    totalVisits: 22,
    totalSpent: 45e4,
    lastVisitAt: /* @__PURE__ */ new Date("2025-08-29T18:30:00Z"),
    createdAt: /* @__PURE__ */ new Date("2025-01-01T00:00:00Z"),
    updatedAt: /* @__PURE__ */ new Date("2025-08-29T18:30:00Z"),
    deletedAt: null
  }
];
class LocalStorageCustomerRepository {
  memoryCustomers = /* @__PURE__ */ new Map();
  memoryTiers = /* @__PURE__ */ new Map();
  constructor() {
    this.ensureInitialized();
  }
  isBrowser() {
    return typeof window !== "undefined" && typeof localStorage !== "undefined";
  }
  ensureInitialized() {
    if (this.isBrowser()) {
      if (!localStorage.getItem(TIERS_KEY)) {
        localStorage.setItem(TIERS_KEY, JSON.stringify(INITIAL_TIERS));
      }
      if (!localStorage.getItem(CUSTOMERS_KEY)) {
        localStorage.setItem(CUSTOMERS_KEY, JSON.stringify(INITIAL_CUSTOMERS));
      }
    } else {
      if (this.memoryTiers.size === 0) {
        INITIAL_TIERS.forEach((t) => this.memoryTiers.set(t.id, { ...t }));
      }
      if (this.memoryCustomers.size === 0) {
        INITIAL_CUSTOMERS.forEach((c) => this.memoryCustomers.set(c.id, { ...c }));
      }
    }
  }
  getCustomersFromStorage() {
    if (this.isBrowser()) {
      const raw = localStorage.getItem(CUSTOMERS_KEY);
      if (!raw) return [];
      try {
        const parsed = JSON.parse(raw);
        return parsed.map((item) => ({
          ...item,
          createdAt: new Date(item.createdAt),
          updatedAt: new Date(item.updatedAt),
          deletedAt: item.deletedAt ? new Date(item.deletedAt) : null,
          lastVisitAt: item.lastVisitAt ? new Date(item.lastVisitAt) : null
        }));
      } catch (errorRaw) {
        const error = errorRaw instanceof Error ? errorRaw : new Error(String(errorRaw));
        console.error("Failed to parse customers from localStorage:", error.message);
        return [];
      }
    }
    return Array.from(this.memoryCustomers.values());
  }
  saveCustomersToStorage(customers) {
    if (this.isBrowser()) {
      localStorage.setItem(CUSTOMERS_KEY, JSON.stringify(customers));
    } else {
      this.memoryCustomers.clear();
      customers.forEach((c) => this.memoryCustomers.set(c.id, { ...c }));
    }
  }
  getTiersFromStorage() {
    if (this.isBrowser()) {
      const raw = localStorage.getItem(TIERS_KEY);
      if (!raw) return [];
      try {
        const parsed = JSON.parse(raw);
        return parsed.map((item) => ({
          ...item,
          createdAt: new Date(item.createdAt),
          updatedAt: new Date(item.updatedAt),
          deletedAt: item.deletedAt ? new Date(item.deletedAt) : null
        }));
      } catch (errorRaw) {
        const error = errorRaw instanceof Error ? errorRaw : new Error(String(errorRaw));
        console.error("Failed to parse tiers from localStorage:", error.message);
        return [];
      }
    }
    return Array.from(this.memoryTiers.values());
  }
  saveTiersToStorage(tiers) {
    if (this.isBrowser()) {
      localStorage.setItem(TIERS_KEY, JSON.stringify(tiers));
    } else {
      this.memoryTiers.clear();
      tiers.forEach((t) => this.memoryTiers.set(t.id, { ...t }));
    }
  }
  async findCustomerById(id) {
    const list = this.getCustomersFromStorage();
    const customer = list.find((c) => c.id === id && c.deletedAt === null);
    return customer ? { ...customer } : null;
  }
  async findCustomerByPhone(phoneNumber) {
    const list = this.getCustomersFromStorage();
    const customer = list.find((c) => c.phoneNumber === phoneNumber && c.deletedAt === null);
    return customer ? { ...customer } : null;
  }
  async findAllCustomers(searchQuery) {
    let list = this.getCustomersFromStorage().filter((c) => c.deletedAt === null);
    if (searchQuery && searchQuery.trim().length > 0) {
      const query = searchQuery.toLowerCase().trim();
      list = list.filter((c) => c.name.toLowerCase().includes(query) || c.phoneNumber.includes(query));
    }
    return list;
  }
  async createCustomer(input) {
    const list = this.getCustomersFromStorage();
    const tiers = await this.findAllTiers();
    const defaultTierId = input.tierId || (tiers[0] ? tiers[0].id : "default");
    const now = /* @__PURE__ */ new Date();
    const newCustomer = {
      id: generateEntityId(),
      name: input.name,
      phoneNumber: input.phoneNumber,
      tierId: defaultTierId,
      totalVisits: 0,
      totalSpent: 0,
      lastVisitAt: null,
      createdAt: now,
      updatedAt: now,
      deletedAt: null
    };
    list.push(newCustomer);
    this.saveCustomersToStorage(list);
    return { ...newCustomer };
  }
  async updateCustomer(id, input) {
    const list = this.getCustomersFromStorage();
    const index = list.findIndex((c) => c.id === id && c.deletedAt === null);
    if (index === -1) return null;
    const existing = list[index];
    if (!existing) return null;
    const updated = {
      ...existing,
      name: input.name ?? existing.name,
      phoneNumber: input.phoneNumber ?? existing.phoneNumber,
      tierId: input.tierId ?? existing.tierId,
      totalVisits: input.totalVisits ?? existing.totalVisits,
      totalSpent: input.totalSpent ?? existing.totalSpent,
      lastVisitAt: input.lastVisitAt !== void 0 ? input.lastVisitAt : existing.lastVisitAt,
      updatedAt: /* @__PURE__ */ new Date()
    };
    list[index] = updated;
    this.saveCustomersToStorage(list);
    return { ...updated };
  }
  async recordCustomerVisit(id, spentAmount) {
    const customer = await this.findCustomerById(id);
    if (!customer) return null;
    const newTotalVisits = customer.totalVisits + 1;
    const newTotalSpent = customer.totalSpent + spentAmount;
    const tiers = await this.findAllTiers();
    const eligibleTiers = [...tiers].sort((a, b) => b.minVisits - a.minVisits);
    const matchedTier = eligibleTiers.find((t) => newTotalVisits >= t.minVisits) || tiers[0];
    return this.updateCustomer(id, {
      totalVisits: newTotalVisits,
      totalSpent: newTotalSpent,
      tierId: matchedTier ? matchedTier.id : customer.tierId,
      lastVisitAt: /* @__PURE__ */ new Date()
    });
  }
  async softDeleteCustomer(id) {
    const list = this.getCustomersFromStorage();
    const index = list.findIndex((c) => c.id === id && c.deletedAt === null);
    if (index === -1) return false;
    const existing = list[index];
    if (!existing) return false;
    list[index] = {
      ...existing,
      deletedAt: /* @__PURE__ */ new Date(),
      updatedAt: /* @__PURE__ */ new Date()
    };
    this.saveCustomersToStorage(list);
    return true;
  }
  async findAllTiers() {
    const list = this.getTiersFromStorage();
    return list.filter((t) => t.deletedAt === null).sort((a, b) => a.minVisits - b.minVisits);
  }
  async findTierById(id) {
    const list = this.getTiersFromStorage();
    const tier = list.find((t) => t.id === id && t.deletedAt === null);
    return tier ? { ...tier } : null;
  }
  async createTier(input) {
    const list = this.getTiersFromStorage();
    const now = /* @__PURE__ */ new Date();
    const newTier = {
      id: generateEntityId(),
      name: input.name,
      iconName: input.iconName,
      minVisits: input.minVisits,
      discountPercentage: input.discountPercentage,
      perkDescription: input.perkDescription,
      badgeColor: input.badgeColor,
      createdAt: now,
      updatedAt: now,
      deletedAt: null
    };
    list.push(newTier);
    this.saveTiersToStorage(list);
    return { ...newTier };
  }
  async updateTier(id, input) {
    const list = this.getTiersFromStorage();
    const index = list.findIndex((t) => t.id === id && t.deletedAt === null);
    if (index === -1) return null;
    const existing = list[index];
    if (!existing) return null;
    const updated = {
      ...existing,
      name: input.name ?? existing.name,
      iconName: input.iconName ?? existing.iconName,
      minVisits: input.minVisits ?? existing.minVisits,
      discountPercentage: input.discountPercentage ?? existing.discountPercentage,
      perkDescription: input.perkDescription ?? existing.perkDescription,
      badgeColor: input.badgeColor ?? existing.badgeColor,
      updatedAt: /* @__PURE__ */ new Date()
    };
    list[index] = updated;
    this.saveTiersToStorage(list);
    return { ...updated };
  }
  async deleteTier(id) {
    const list = this.getTiersFromStorage();
    const index = list.findIndex((t) => t.id === id && t.deletedAt === null);
    if (index === -1) return false;
    const existing = list[index];
    if (!existing) return false;
    list[index] = {
      ...existing,
      deletedAt: /* @__PURE__ */ new Date(),
      updatedAt: /* @__PURE__ */ new Date()
    };
    this.saveTiersToStorage(list);
    return true;
  }
}
const ORDERS_STORAGE_KEY = "warmindo_pos_orders";
class LocalStorageOrderRepository {
  memoryOrders = /* @__PURE__ */ new Map();
  menuItemRepo;
  ingredientRepo;
  constructor(menuItemRepo, ingredientRepo) {
    this.menuItemRepo = menuItemRepo ?? new LocalStorageMenuItemRepository();
    this.ingredientRepo = ingredientRepo ?? new LocalStorageIngredientRepository();
    this.ensureInitialized();
  }
  isBrowser() {
    return typeof window !== "undefined" && typeof localStorage !== "undefined";
  }
  ensureInitialized() {
    if (this.isBrowser()) {
      if (!localStorage.getItem(ORDERS_STORAGE_KEY)) {
        localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify([]));
      }
    }
  }
  getOrdersFromStorage() {
    if (this.isBrowser()) {
      const raw = localStorage.getItem(ORDERS_STORAGE_KEY);
      if (!raw) return [];
      try {
        const parsed = JSON.parse(raw);
        return parsed.map((order) => ({
          ...order,
          createdAt: new Date(order.createdAt),
          updatedAt: new Date(order.updatedAt),
          deletedAt: order.deletedAt ? new Date(order.deletedAt) : null,
          items: order.items.map((item) => ({
            ...item,
            createdAt: new Date(item.createdAt),
            updatedAt: new Date(item.updatedAt),
            deletedAt: item.deletedAt ? new Date(item.deletedAt) : null
          }))
        }));
      } catch (errorRaw) {
        const error = errorRaw instanceof Error ? errorRaw : new Error(String(errorRaw));
        console.error("Failed to parse orders from localStorage:", error.message);
        return [];
      }
    }
    return Array.from(this.memoryOrders.values());
  }
  saveOrdersToStorage(orders) {
    if (this.isBrowser()) {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    } else {
      this.memoryOrders.clear();
      orders.forEach((o) => this.memoryOrders.set(o.id, { ...o }));
    }
  }
  async getNextInvoiceNumber() {
    const list = this.getOrdersFromStorage();
    const today = /* @__PURE__ */ new Date();
    const dateStr = `${today.getFullYear()}${String(today.getMonth() + 1).padStart(2, "0")}${String(today.getDate()).padStart(2, "0")}`;
    const prefix = `INV-${dateStr}`;
    const todayOrders = list.filter((o) => o.invoiceNumber.startsWith(prefix));
    const nextSeq = String(todayOrders.length + 1).padStart(4, "0");
    return `${prefix}-${nextSeq}`;
  }
  async findById(id) {
    await simulateNetworkDelay();
    const list = this.getOrdersFromStorage();
    const order = list.find((o) => o.id === id && o.deletedAt === null);
    return order ? { ...order } : null;
  }
  async findByInvoiceNumber(invoiceNumber) {
    await simulateNetworkDelay();
    const list = this.getOrdersFromStorage();
    const order = list.find((o) => o.invoiceNumber === invoiceNumber && o.deletedAt === null);
    return order ? { ...order } : null;
  }
  async findPaginated(filter) {
    await simulateNetworkDelay();
    let list = this.getOrdersFromStorage().filter((o) => o.deletedAt === null);
    if (filter.startDate) {
      const startTime = new Date(filter.startDate).getTime();
      list = list.filter((o) => o.createdAt.getTime() >= startTime);
    }
    if (filter.endDate) {
      const endTime = new Date(filter.endDate).getTime();
      list = list.filter((o) => o.createdAt.getTime() <= endTime);
    }
    if (filter.paymentMethod) {
      list = list.filter((o) => o.paymentMethod === filter.paymentMethod);
    }
    if (filter.status) {
      list = list.filter((o) => o.status === filter.status);
    }
    if (filter.cashierId) {
      list = list.filter((o) => o.cashierId === filter.cashierId);
    }
    if (filter.customerId) {
      list = list.filter((o) => o.customerId === filter.customerId);
    }
    if (filter.searchInvoice && filter.searchInvoice.trim().length > 0) {
      const q = filter.searchInvoice.toLowerCase().trim();
      list = list.filter((o) => o.invoiceNumber.toLowerCase().includes(q) || o.customerName && o.customerName.toLowerCase().includes(q));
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
  async create(input) {
    await simulateNetworkDelay();
    const list = this.getOrdersFromStorage();
    const orderId = generateEntityId();
    const invoiceNumber = await this.getNextInvoiceNumber();
    const now = /* @__PURE__ */ new Date();
    const orderItems = [];
    let subtotalAmount = 0;
    for (const itemInput of input.items) {
      const menuItem = await this.menuItemRepo.findByIdWithRecipe(itemInput.menuItemId);
      if (!menuItem) {
        throw new Error(`Menu item dengan ID ${itemInput.menuItemId} tidak ditemukan`);
      }
      const itemSubtotal = menuItem.basePrice * itemInput.quantity;
      subtotalAmount += itemSubtotal;
      const orderItem = {
        id: generateEntityId(),
        orderId,
        menuItemId: menuItem.id,
        menuItemName: menuItem.name,
        unitPrice: menuItem.basePrice,
        quantity: itemInput.quantity,
        subtotal: itemSubtotal,
        notes: itemInput.notes,
        createdAt: now,
        updatedAt: now,
        deletedAt: null
      };
      orderItems.push(orderItem);
      if (menuItem.recipe && menuItem.recipe.length > 0) {
        for (const recipe of menuItem.recipe) {
          const totalDeduction = recipe.quantityRequired * itemInput.quantity;
          await this.ingredientRepo.adjustStock(recipe.ingredientId, -totalDeduction);
        }
      }
    }
    const discountAmount = input.discountAmount ?? 0;
    const totalAmount = Math.max(0, subtotalAmount - discountAmount);
    const changeAmount = Math.max(0, input.paidAmount - totalAmount);
    const newOrder = {
      id: orderId,
      invoiceNumber,
      cashierId: input.cashierId,
      cashierName: input.cashierName,
      shift: input.shift,
      customerId: input.customerId ?? null,
      customerName: input.customerName ?? null,
      subtotalAmount,
      discountAmount,
      taxAmount: 0,
      totalAmount,
      paidAmount: input.paidAmount,
      changeAmount,
      paymentMethod: input.paymentMethod,
      orderNotes: input.orderNotes,
      status: "completed",
      items: orderItems,
      createdAt: now,
      updatedAt: now,
      deletedAt: null
    };
    list.push(newOrder);
    this.saveOrdersToStorage(list);
    return { ...newOrder };
  }
  async updateStatus(id, status) {
    await simulateNetworkDelay();
    const list = this.getOrdersFromStorage();
    const index = list.findIndex((o) => o.id === id && o.deletedAt === null);
    if (index === -1) return null;
    const existing = list[index];
    if (!existing) return null;
    const updated = {
      ...existing,
      status,
      updatedAt: /* @__PURE__ */ new Date()
    };
    list[index] = updated;
    this.saveOrdersToStorage(list);
    return { ...updated };
  }
  async getDailySalesSummary(date) {
    await simulateNetworkDelay();
    const list = this.getOrdersFromStorage().filter((o) => o.deletedAt === null && o.status === "completed");
    const startOfDay = new Date(date);
    startOfDay.setHours(0, 0, 0, 0);
    const endOfDay = new Date(date);
    endOfDay.setHours(23, 59, 59, 999);
    const dayOrders = list.filter(
      (o) => o.createdAt.getTime() >= startOfDay.getTime() && o.createdAt.getTime() <= endOfDay.getTime()
    );
    let totalRevenue = 0;
    let totalDiscount = 0;
    let cashRevenue = 0;
    let qrisRevenue = 0;
    let transferRevenue = 0;
    for (const order of dayOrders) {
      totalRevenue += order.totalAmount;
      totalDiscount += order.discountAmount;
      if (order.paymentMethod === "cash") cashRevenue += order.totalAmount;
      else if (order.paymentMethod === "qris") qrisRevenue += order.totalAmount;
      else if (order.paymentMethod === "bank_transfer") transferRevenue += order.totalAmount;
    }
    const dateStr = startOfDay.toISOString().split("T")[0] || "";
    return {
      date: dateStr,
      totalOrders: dayOrders.length,
      totalRevenue,
      totalDiscount,
      cashRevenue,
      qrisRevenue,
      transferRevenue
    };
  }
  async softDelete(id) {
    await simulateNetworkDelay();
    const list = this.getOrdersFromStorage();
    const index = list.findIndex((o) => o.id === id && o.deletedAt === null);
    if (index === -1) return false;
    const existing = list[index];
    if (!existing) return false;
    list[index] = {
      ...existing,
      deletedAt: /* @__PURE__ */ new Date(),
      updatedAt: /* @__PURE__ */ new Date()
    };
    this.saveOrdersToStorage(list);
    return true;
  }
}
const CASHFLOW_STORAGE_KEY = "warmindo_pos_cashflows";
const INITIAL_CASHFLOWS = [
  {
    id: "019543e0-0000-7000-8000-000000000060",
    type: "expense",
    category: "raw_material_purchase",
    amount: 12e4,
    description: "Belanja sayur sawi & cabai rawit di pasar induk",
    cashierId: "019543e0-0000-7000-8000-000000000001",
    cashierName: "Mas Agus (Owner)",
    shift: "morning",
    referenceId: null,
    createdAt: /* @__PURE__ */ new Date("2025-08-29T07:30:00Z"),
    updatedAt: /* @__PURE__ */ new Date("2025-08-29T07:30:00Z"),
    deletedAt: null
  },
  {
    id: "019543e0-0000-7000-8000-000000000061",
    type: "expense",
    category: "operational_utilities",
    amount: 25e3,
    description: "Beli es batu kristal 2 karung",
    cashierId: "019543e0-0000-7000-8000-000000000002",
    cashierName: "Budi Santoso",
    shift: "morning",
    referenceId: null,
    createdAt: /* @__PURE__ */ new Date("2025-08-29T10:15:00Z"),
    updatedAt: /* @__PURE__ */ new Date("2025-08-29T10:15:00Z"),
    deletedAt: null
  }
];
class LocalStorageCashflowRepository {
  memoryCashflows = /* @__PURE__ */ new Map();
  constructor() {
    this.ensureInitialized();
  }
  isBrowser() {
    return typeof window !== "undefined" && typeof localStorage !== "undefined";
  }
  ensureInitialized() {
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
  getCashflowsFromStorage() {
    if (this.isBrowser()) {
      const raw = localStorage.getItem(CASHFLOW_STORAGE_KEY);
      if (!raw) return [];
      try {
        const parsed = JSON.parse(raw);
        return parsed.map((item) => ({
          ...item,
          createdAt: new Date(item.createdAt),
          updatedAt: new Date(item.updatedAt),
          deletedAt: item.deletedAt ? new Date(item.deletedAt) : null
        }));
      } catch (errorRaw) {
        const error = errorRaw instanceof Error ? errorRaw : new Error(String(errorRaw));
        console.error("Failed to parse cashflows from localStorage:", error.message);
        return [];
      }
    }
    return Array.from(this.memoryCashflows.values());
  }
  saveCashflowsToStorage(cashflows) {
    if (this.isBrowser()) {
      localStorage.setItem(CASHFLOW_STORAGE_KEY, JSON.stringify(cashflows));
    } else {
      this.memoryCashflows.clear();
      cashflows.forEach((c) => this.memoryCashflows.set(c.id, { ...c }));
    }
  }
  async findById(id) {
    const list = this.getCashflowsFromStorage();
    const item = list.find((c) => c.id === id && c.deletedAt === null);
    return item ? { ...item } : null;
  }
  async findPaginated(filter) {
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
  async create(input) {
    const list = this.getCashflowsFromStorage();
    const now = /* @__PURE__ */ new Date();
    const newCashflow = {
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
  async getSummary(startDate, endDate) {
    const list = this.getCashflowsFromStorage().filter((c) => c.deletedAt === null);
    const startTime = new Date(startDate).getTime();
    const endTime = new Date(endDate).getTime();
    const filtered = list.filter(
      (c) => c.createdAt.getTime() >= startTime && c.createdAt.getTime() <= endTime
    );
    let totalIncome = 0;
    let totalExpense = 0;
    for (const item of filtered) {
      if (item.type === "income") {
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
  async softDelete(id) {
    const list = this.getCashflowsFromStorage();
    const index = list.findIndex((c) => c.id === id && c.deletedAt === null);
    if (index === -1) return false;
    const existing = list[index];
    if (!existing) return false;
    list[index] = {
      ...existing,
      deletedAt: /* @__PURE__ */ new Date(),
      updatedAt: /* @__PURE__ */ new Date()
    };
    this.saveCashflowsToStorage(list);
    return true;
  }
}
const SHIFTS_KEY = "warmindo_pos_shifts";
const ROSTER_KEY = "warmindo_pos_roster";
const INITIAL_SHIFTS = [
  {
    id: "019543e0-0000-7000-8000-000000000070",
    name: "Shift 1 (Pagi)",
    startTime: "08:00",
    endTime: "16:00",
    totalHours: "8 Jam",
    createdAt: /* @__PURE__ */ new Date("2025-01-01T00:00:00Z"),
    updatedAt: /* @__PURE__ */ new Date("2025-01-01T00:00:00Z"),
    deletedAt: null
  },
  {
    id: "019543e0-0000-7000-8000-000000000071",
    name: "Shift 2 (Malam)",
    startTime: "16:00",
    endTime: "24:00",
    totalHours: "8 Jam",
    createdAt: /* @__PURE__ */ new Date("2025-01-01T00:00:00Z"),
    updatedAt: /* @__PURE__ */ new Date("2025-01-01T00:00:00Z"),
    deletedAt: null
  }
];
const INITIAL_ROSTER = {};
class LocalStorageShiftRepository {
  isBrowser() {
    return typeof window !== "undefined" && typeof localStorage !== "undefined";
  }
  getShiftsFromStorage() {
    if (this.isBrowser()) {
      const raw = localStorage.getItem(SHIFTS_KEY);
      if (!raw) return [...INITIAL_SHIFTS];
      try {
        const parsed = JSON.parse(raw);
        return parsed.map((item) => ({
          ...item,
          createdAt: new Date(item.createdAt),
          updatedAt: new Date(item.updatedAt),
          deletedAt: item.deletedAt ? new Date(item.deletedAt) : null
        }));
      } catch {
        return [...INITIAL_SHIFTS];
      }
    }
    return [...INITIAL_SHIFTS];
  }
  saveShiftsToStorage(shifts) {
    if (this.isBrowser()) {
      localStorage.setItem(SHIFTS_KEY, JSON.stringify(shifts));
    }
  }
  getRosterFromStorage() {
    if (this.isBrowser()) {
      const raw = localStorage.getItem(ROSTER_KEY);
      if (!raw) return { ...INITIAL_ROSTER };
      try {
        return JSON.parse(raw);
      } catch {
        return { ...INITIAL_ROSTER };
      }
    }
    return { ...INITIAL_ROSTER };
  }
  saveRosterToStorage(roster) {
    if (this.isBrowser()) {
      localStorage.setItem(ROSTER_KEY, JSON.stringify(roster));
    }
  }
  async findAllShifts() {
    return this.getShiftsFromStorage().filter((s) => s.deletedAt === null);
  }
  async findShiftById(id) {
    const shift = this.getShiftsFromStorage().find((s) => s.id === id && s.deletedAt === null);
    return shift ? { ...shift } : null;
  }
  async createShift(input) {
    const list = this.getShiftsFromStorage();
    const now = /* @__PURE__ */ new Date();
    const newShift = {
      id: generateEntityId(),
      name: input.name,
      startTime: input.startTime,
      endTime: input.endTime,
      totalHours: input.totalHours,
      createdAt: now,
      updatedAt: now,
      deletedAt: null
    };
    list.push(newShift);
    this.saveShiftsToStorage(list);
    return { ...newShift };
  }
  async updateShift(id, input) {
    const list = this.getShiftsFromStorage();
    const index = list.findIndex((s) => s.id === id && s.deletedAt === null);
    if (index === -1) return null;
    const existing = list[index];
    if (!existing) return null;
    const updated = {
      ...existing,
      name: input.name ?? existing.name,
      startTime: input.startTime ?? existing.startTime,
      endTime: input.endTime ?? existing.endTime,
      totalHours: input.totalHours ?? existing.totalHours,
      updatedAt: /* @__PURE__ */ new Date()
    };
    list[index] = updated;
    this.saveShiftsToStorage(list);
    return { ...updated };
  }
  async deleteShift(id) {
    const list = this.getShiftsFromStorage();
    const index = list.findIndex((s) => s.id === id && s.deletedAt === null);
    if (index === -1) return false;
    const existing = list[index];
    if (!existing) return false;
    list[index] = { ...existing, deletedAt: /* @__PURE__ */ new Date(), updatedAt: /* @__PURE__ */ new Date() };
    this.saveShiftsToStorage(list);
    return true;
  }
  async getRoster() {
    return this.getRosterFromStorage();
  }
  async setRosterEntry(shiftId, dayOfWeek, userIds) {
    const roster = this.getRosterFromStorage();
    if (!roster[shiftId]) roster[shiftId] = {};
    roster[shiftId][dayOfWeek] = userIds;
    this.saveRosterToStorage(roster);
    return userIds.map((uid) => ({
      id: generateEntityId(),
      shiftId,
      dayOfWeek,
      userId: uid,
      createdAt: /* @__PURE__ */ new Date(),
      updatedAt: /* @__PURE__ */ new Date(),
      deletedAt: null
    }));
  }
  async clearRosterEntry(shiftId, dayOfWeek) {
    const roster = this.getRosterFromStorage();
    if (roster[shiftId]) {
      delete roster[shiftId][dayOfWeek];
      this.saveRosterToStorage(roster);
    }
    return true;
  }
}
const PROFILE_KEY = "warmindo_pos_store_profile";
const DEFAULT_PROFILE = {
  id: "default",
  name: "Warmindo JOSS",
  address: "Jl. Selera Nusantara No. 88, Kota",
  phone: "0812-3456-7890",
  footerMessage: "Terima Kasih Atas Kunjungan Anda! • Selamat Menikmati 🍜",
  createdAt: /* @__PURE__ */ new Date("2025-01-01T00:00:00Z"),
  updatedAt: /* @__PURE__ */ new Date("2025-01-01T00:00:00Z")
};
class LocalStorageStoreProfileRepository {
  isBrowser() {
    return typeof window !== "undefined" && typeof localStorage !== "undefined";
  }
  getProfileFromStorage() {
    if (this.isBrowser()) {
      const raw = localStorage.getItem(PROFILE_KEY);
      if (!raw) return null;
      try {
        const parsed = JSON.parse(raw);
        return {
          ...parsed,
          createdAt: new Date(parsed.createdAt),
          updatedAt: new Date(parsed.updatedAt)
        };
      } catch {
        return null;
      }
    }
    return null;
  }
  saveProfileToStorage(profile) {
    if (this.isBrowser()) {
      localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
    }
  }
  async get() {
    return this.getProfileFromStorage();
  }
  async upsert(input) {
    const existing = this.getProfileFromStorage() ?? DEFAULT_PROFILE;
    const now = /* @__PURE__ */ new Date();
    const updated = {
      ...existing,
      name: input.name ?? existing.name,
      address: input.address ?? existing.address,
      phone: input.phone ?? existing.phone,
      footerMessage: input.footerMessage ?? existing.footerMessage,
      updatedAt: now
    };
    this.saveProfileToStorage(updated);
    return { ...updated };
  }
}
const KDS_KEY = "warmindo_pos_kitchen_queue";
const INITIAL_TICKETS = [];
class LocalStorageKitchenQueueRepository {
  isBrowser() {
    return typeof window !== "undefined" && typeof localStorage !== "undefined";
  }
  getTicketsFromStorage() {
    if (this.isBrowser()) {
      const raw = localStorage.getItem(KDS_KEY);
      if (!raw) return [...INITIAL_TICKETS];
      try {
        const parsed = JSON.parse(raw);
        return parsed.map((item) => ({
          ...item,
          createdAt: new Date(item.createdAt),
          updatedAt: new Date(item.updatedAt),
          deletedAt: item.deletedAt ? new Date(item.deletedAt) : null
        }));
      } catch {
        return [...INITIAL_TICKETS];
      }
    }
    return [...INITIAL_TICKETS];
  }
  saveTicketsToStorage(tickets) {
    if (this.isBrowser()) {
      localStorage.setItem(KDS_KEY, JSON.stringify(tickets));
    }
  }
  async findAll(includeCompleted) {
    const list = this.getTicketsFromStorage().filter((t) => t.deletedAt === null);
    if (includeCompleted) return list;
    return list.filter((t) => t.status !== "ready");
  }
  async findById(id) {
    const ticket = this.getTicketsFromStorage().find((t) => t.id === id && t.deletedAt === null);
    return ticket ? { ...ticket } : null;
  }
  async create(input) {
    const list = this.getTicketsFromStorage();
    const now = /* @__PURE__ */ new Date();
    const newTicket = {
      id: generateEntityId(),
      invoice: input.invoice,
      customerName: input.customerName,
      orderTime: input.orderTime,
      elapsedMinutes: 0,
      status: "waiting",
      createdAt: now,
      updatedAt: now,
      deletedAt: null
    };
    list.unshift(newTicket);
    this.saveTicketsToStorage(list);
    return { ...newTicket };
  }
  async updateTicketStatus(id, status) {
    const list = this.getTicketsFromStorage();
    const index = list.findIndex((t) => t.id === id && t.deletedAt === null);
    if (index === -1) return null;
    const existing = list[index];
    if (!existing) return null;
    const updated = {
      ...existing,
      status,
      updatedAt: /* @__PURE__ */ new Date()
    };
    list[index] = updated;
    this.saveTicketsToStorage(list);
    return { ...updated };
  }
  async toggleItemDone(_ticketId, _itemId, _isDone) {
    return true;
  }
  async softDelete(id) {
    const list = this.getTicketsFromStorage();
    const index = list.findIndex((t) => t.id === id && t.deletedAt === null);
    if (index === -1) return false;
    const existing = list[index];
    if (!existing) return false;
    list[index] = { ...existing, deletedAt: /* @__PURE__ */ new Date(), updatedAt: /* @__PURE__ */ new Date() };
    this.saveTicketsToStorage(list);
    return true;
  }
}
const OPNAME_STORAGE_KEY = "warmindo_pos_stock_opnames";
class LocalStorageStockOpnameRepository {
  memoryOpnames = /* @__PURE__ */ new Map();
  ingredientRepo;
  constructor(ingredientRepo) {
    this.ingredientRepo = ingredientRepo ?? new LocalStorageIngredientRepository();
    this.ensureInitialized();
  }
  isBrowser() {
    return typeof window !== "undefined" && typeof localStorage !== "undefined";
  }
  ensureInitialized() {
    if (this.isBrowser()) {
      if (!localStorage.getItem(OPNAME_STORAGE_KEY)) {
        localStorage.setItem(OPNAME_STORAGE_KEY, JSON.stringify([]));
      }
    }
  }
  getOpnamesFromStorage() {
    if (this.isBrowser()) {
      const raw = localStorage.getItem(OPNAME_STORAGE_KEY);
      if (!raw) return [];
      try {
        const parsed = JSON.parse(raw);
        return parsed.map((item) => ({
          ...item,
          createdAt: new Date(item.createdAt),
          updatedAt: new Date(item.updatedAt),
          deletedAt: item.deletedAt ? new Date(item.deletedAt) : null
        }));
      } catch (errorRaw) {
        const error = errorRaw instanceof Error ? errorRaw : new Error(String(errorRaw));
        console.error("Failed to parse stock opnames from localStorage:", error.message);
        return [];
      }
    }
    return Array.from(this.memoryOpnames.values());
  }
  saveOpnamesToStorage(opnames) {
    if (this.isBrowser()) {
      localStorage.setItem(OPNAME_STORAGE_KEY, JSON.stringify(opnames));
    } else {
      this.memoryOpnames.clear();
      opnames.forEach((o) => this.memoryOpnames.set(o.id, { ...o }));
    }
  }
  async findById(id) {
    await simulateNetworkDelay();
    const list = this.getOpnamesFromStorage();
    const item = list.find((o) => o.id === id && o.deletedAt === null);
    return item ? { ...item } : null;
  }
  async findByIngredientId(ingredientId, limit) {
    await simulateNetworkDelay();
    const list = this.getOpnamesFromStorage().filter(
      (o) => o.ingredientId === ingredientId && o.deletedAt === null
    );
    list.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
    return limit ? list.slice(0, limit) : list;
  }
  async findPaginated(filter) {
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
  async create(input) {
    await simulateNetworkDelay();
    const ingredient = await this.ingredientRepo.findById(input.ingredientId);
    if (!ingredient) {
      throw new Error(`Bahan baku dengan ID ${input.ingredientId} tidak ditemukan`);
    }
    const systemStock = ingredient.currentStock;
    const physicalStock = input.physicalStock;
    const discrepancyQuantity = physicalStock - systemStock;
    const now = /* @__PURE__ */ new Date();
    const newOpname = {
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
    await this.ingredientRepo.setExactStock(ingredient.id, physicalStock);
    const list = this.getOpnamesFromStorage();
    list.push(newOpname);
    this.saveOpnamesToStorage(list);
    return { ...newOpname };
  }
  async softDelete(id) {
    await simulateNetworkDelay();
    const list = this.getOpnamesFromStorage();
    const index = list.findIndex((o) => o.id === id && o.deletedAt === null);
    if (index === -1) return false;
    const existing = list[index];
    if (!existing) return false;
    list[index] = {
      ...existing,
      deletedAt: /* @__PURE__ */ new Date(),
      updatedAt: /* @__PURE__ */ new Date()
    };
    this.saveOpnamesToStorage(list);
    return true;
  }
}
function createLocalStorageAdapter() {
  return {
    users: new LocalStorageUserRepository(),
    menuItems: new LocalStorageMenuItemRepository(),
    ingredients: new LocalStorageIngredientRepository(),
    customers: new LocalStorageCustomerRepository(),
    orders: new LocalStorageOrderRepository(),
    cashflows: new LocalStorageCashflowRepository(),
    shifts: new LocalStorageShiftRepository(),
    storeProfile: new LocalStorageStoreProfileRepository(),
    kitchenQueue: new LocalStorageKitchenQueueRepository(),
    stockOpnames: new LocalStorageStockOpnameRepository()
  };
}
const database = createLocalStorageAdapter();
function mapUserToPosUser(u) {
  const roles = u.role === "owner" ? ["owner", "cashier", "cooker"] : u.role === "cook" ? ["cooker"] : ["cashier"];
  return {
    id: u.id,
    username: u.username,
    pin: "",
    name: u.fullName,
    roles: [...roles],
    shift: u.currentShift ?? "",
    status: u.isActive ? "Aktif" : "Nonaktif"
  };
}
function mapIngredientToInventory(item) {
  const stock = item.currentStock;
  const minStock = item.minimumStockThreshold;
  let status = "Aman";
  if (stock <= 0) status = "Kritis";
  else if (stock <= minStock) status = "Menipis";
  return {
    id: item.id,
    name: item.name,
    unit: item.unit,
    stock,
    minStock,
    usagePerPortion: "",
    category: item.category,
    status
  };
}
function mapMenuItem(item) {
  return {
    id: item.id,
    name: item.name,
    category: item.category === "beverage" ? "minuman" : item.category === "noodle" ? "mie" : "nasi",
    price: item.basePrice,
    desc: item.description ?? "",
    stockBahan: (item.recipe ?? []).map((r) => ({ id: r.ingredientId, qty: r.quantityRequired })),
    icon: "ramen_dining",
    isPopular: false,
    status: item.isAvailable ? "available" : "sold_out"
  };
}
function mapCustomerToMember(c) {
  return {
    id: c.id,
    name: c.name,
    phone: c.phoneNumber,
    tierId: c.tierId,
    visits: c.totalVisits,
    totalSpend: c.totalSpent
  };
}
function mapShift(s) {
  return {
    id: s.id,
    name: s.name,
    start: s.startTime,
    end: s.endTime,
    totalHours: s.totalHours
  };
}
function mapOrderToTransaction(o) {
  const itemStr = (o.items ?? []).map((i) => `${i.quantity}x ${i.menuItemName}`).join(", ");
  const methodMap = { cash: "Tunai", qris: "QRIS", bank_transfer: "Transfer" };
  return {
    invoice: o.invoiceNumber,
    time: new Date(o.createdAt).toLocaleDateString("id-ID", {
      day: "2-digit",
      month: "2-digit",
      hour: "2-digit",
      minute: "2-digit"
    }),
    customerName: o.customerName ?? "Umum",
    items: itemStr,
    method: methodMap[o.paymentMethod] ?? "Tunai",
    total: o.totalAmount,
    cashierId: o.cashierId,
    cashierName: o.cashierName,
    shift: o.shift
  };
}
function mapCashflowEntry(e) {
  const methodMap = { income: "Pemasukan", expense: "Pengeluaran" };
  return {
    time: new Date(e.createdAt).toLocaleDateString("id-ID"),
    type: methodMap[e.type] ?? "Pemasukan",
    category: e.category,
    desc: e.description,
    cashierId: e.cashierId,
    cashierName: e.cashierName,
    shift: e.shift,
    amount: e.amount
  };
}
class PosDatabase {
  db = database;
  storeProfile = {
    name: "Warmindo JOSS",
    address: "",
    phone: "",
    footerMessage: ""
  };
  users = [];
  loyaltyTiers = [];
  inventory = [];
  menus = [];
  customers = [];
  shifts = [];
  weeklyRoster = {};
  kitchenQueue = [];
  opnameLogs = [];
  cashflow = [];
  transactions = [];
  isLoaded = false;
  constructor() {
    if (typeof window !== "undefined") {
      this.initDatabase();
    }
  }
  async initDatabase() {
    try {
      const [
        users,
        ingredients,
        menuItems,
        customersData,
        shiftsResult,
        roster,
        orders,
        cashflows,
        profile
      ] = await Promise.allSettled([
        this.db.users.findAll(true),
        this.db.ingredients.findAll(),
        this.db.menuItems.findAllWithRecipes(),
        this.db.customers.findAllCustomers(),
        this.db.shifts.findAllShifts(),
        this.db.shifts.getRoster(),
        this.db.orders.findPaginated({ pageSize: 50 }),
        this.db.cashflows.findPaginated({ pageSize: 50 }),
        this.db.storeProfile.get()
      ]);
      if (users.status === "fulfilled") this.users = users.value.map(mapUserToPosUser);
      if (ingredients.status === "fulfilled") this.inventory = ingredients.value.map(mapIngredientToInventory);
      if (menuItems.status === "fulfilled") this.menus = menuItems.value.map(mapMenuItem);
      if (customersData.status === "fulfilled") this.customers = customersData.value.map(mapCustomerToMember);
      if (shiftsResult.status === "fulfilled") this.shifts = shiftsResult.value.map(mapShift);
      if (roster.status === "fulfilled") this.weeklyRoster = roster.value ?? {};
      if (orders.status === "fulfilled") this.transactions = orders.value.items.map(mapOrderToTransaction);
      if (cashflows.status === "fulfilled") this.cashflow = cashflows.value.items.map(mapCashflowEntry);
      if (profile.status === "fulfilled" && profile.value) {
        this.storeProfile = {
          name: profile.value.name,
          address: profile.value.address,
          phone: profile.value.phone,
          footerMessage: profile.value.footerMessage
        };
      }
    } catch (error) {
      console.error("[posDb] Failed to initialize from adapter", error);
    } finally {
      this.isLoaded = true;
    }
  }
  // ── Users ──────────────────────────────────────────────────────────────
  async addUser(input) {
    try {
      const created = await this.db.users.create({
        username: input.username,
        fullName: input.fullName,
        pin: input.pin,
        role: input.role,
        currentShift: input.currentShift
      });
      const posUser = mapUserToPosUser(created);
      this.users = [...this.users, posUser];
      return posUser;
    } catch (e) {
      console.error("[posDb] addUser", e);
      return null;
    }
  }
  async updateUser(id, input) {
    try {
      const updated = await this.db.users.update(id, input);
      if (!updated) return null;
      const posUser = mapUserToPosUser(updated);
      this.users = this.users.map((u) => u.id === id ? posUser : u);
      return posUser;
    } catch (e) {
      console.error("[posDb] updateUser", e);
      return null;
    }
  }
  async deleteUser(id) {
    try {
      const ok = await this.db.users.softDelete(id);
      if (ok) this.users = this.users.filter((u) => u.id !== id);
      return ok;
    } catch (e) {
      console.error("[posDb] deleteUser", e);
      return false;
    }
  }
  async reloadUsers() {
    try {
      const users = await this.db.users.findAll(true);
      this.users = users.map(mapUserToPosUser);
    } catch (e) {
      console.error("[posDb] reloadUsers", e);
    }
  }
  // ── Store Profile ──────────────────────────────────────────────────────
  async updateStoreProfile(input) {
    try {
      const updated = await this.db.storeProfile.upsert(input);
      this.storeProfile = {
        name: updated.name,
        address: updated.address,
        phone: updated.phone,
        footerMessage: updated.footerMessage
      };
    } catch (e) {
      console.error("[posDb] updateStoreProfile", e);
    }
  }
  // ── Menu Items ─────────────────────────────────────────────────────────
  async addMenuItem(input) {
    try {
      const created = await this.db.menuItems.create(input);
      const mapped = mapMenuItem(created);
      this.menus = [...this.menus, mapped];
      return mapped;
    } catch (e) {
      console.error("[posDb] addMenuItem", e);
      return null;
    }
  }
  async updateMenuItem(id, input) {
    try {
      await this.db.menuItems.update(id, input);
      const items = await this.db.menuItems.findAllWithRecipes();
      this.menus = items.map(mapMenuItem);
    } catch (e) {
      console.error("[posDb] updateMenuItem", e);
    }
  }
  async deleteMenuItem(id) {
    try {
      await this.db.menuItems.softDelete(id);
      this.menus = this.menus.filter((m) => m.id !== id);
    } catch (e) {
      console.error("[posDb] deleteMenuItem", e);
    }
  }
  // ── Ingredients ────────────────────────────────────────────────────────
  async addIngredient(input) {
    try {
      const created = await this.db.ingredients.create(input);
      const mapped = mapIngredientToInventory(created);
      this.inventory = [...this.inventory, mapped];
      return mapped;
    } catch (e) {
      console.error("[posDb] addIngredient", e);
      return null;
    }
  }
  async updateIngredient(id, input) {
    try {
      await this.db.ingredients.update(id, input);
      const items = await this.db.ingredients.findAll();
      this.inventory = items.map(mapIngredientToInventory);
    } catch (e) {
      console.error("[posDb] updateIngredient", e);
    }
  }
  async adjustIngredientStock(id, delta) {
    try {
      await this.db.ingredients.adjustStock(id, delta);
      const items = await this.db.ingredients.findAll();
      this.inventory = items.map(mapIngredientToInventory);
    } catch (e) {
      console.error("[posDb] adjustIngredientStock", e);
    }
  }
  async deleteIngredient(id) {
    try {
      await this.db.ingredients.softDelete(id);
      this.inventory = this.inventory.filter((i) => i.id !== id);
    } catch (e) {
      console.error("[posDb] deleteIngredient", e);
    }
  }
  // ── Customers ──────────────────────────────────────────────────────────
  async addCustomer(input) {
    try {
      const created = await this.db.customers.createCustomer(input);
      const mapped = mapCustomerToMember(created);
      this.customers = [...this.customers, mapped];
      return mapped;
    } catch (e) {
      console.error("[posDb] addCustomer", e);
      return null;
    }
  }
  async updateCustomer(id, input) {
    try {
      await this.db.customers.updateCustomer(id, input);
      const items = await this.db.customers.findAllCustomers();
      this.customers = items.map(mapCustomerToMember);
    } catch (e) {
      console.error("[posDb] updateCustomer", e);
    }
  }
  async deleteCustomer(id) {
    try {
      await this.db.customers.softDeleteCustomer(id);
      this.customers = this.customers.filter((c) => c.id !== id);
    } catch (e) {
      console.error("[posDb] deleteCustomer", e);
    }
  }
  // ── Cashflows ──────────────────────────────────────────────────────────
  async addCashflow(input) {
    try {
      const created = await this.db.cashflows.create(input);
      const mapped = mapCashflowEntry(created);
      this.cashflow = [mapped, ...this.cashflow];
      return mapped;
    } catch (e) {
      console.error("[posDb] addCashflow", e);
      return null;
    }
  }
  async reloadCashflow() {
    try {
      const result = await this.db.cashflows.findPaginated({ pageSize: 50 });
      this.cashflow = result.items.map(mapCashflowEntry);
    } catch (e) {
      console.error("[posDb] reloadCashflow", e);
    }
  }
  // ── Orders / Transactions ──────────────────────────────────────────────
  async reloadTransactions() {
    try {
      const result = await this.db.orders.findPaginated({ pageSize: 50 });
      this.transactions = result.items.map(mapOrderToTransaction);
    } catch (e) {
      console.error("[posDb] reloadTransactions", e);
    }
  }
  // ── Shifts / Roster ────────────────────────────────────────────────────
  async addShift(input) {
    try {
      await this.db.shifts.createShift(input);
      this.shifts = (await this.db.shifts.findAllShifts()).map(mapShift);
    } catch (e) {
      console.error("[posDb] addShift", e);
    }
  }
  async updateRoster(shiftId, dayOfWeek, userIds) {
    try {
      await this.db.shifts.setRosterEntry(shiftId, dayOfWeek, userIds);
      this.weeklyRoster = await this.db.shifts.getRoster();
    } catch (e) {
      console.error("[posDb] updateRoster", e);
    }
  }
  // ── Kitchen Queue ──────────────────────────────────────────────────────
  async reloadKitchenQueue() {
    try {
      const tickets = await this.db.kitchenQueue.findAll();
      this.kitchenQueue = tickets.map((t) => ({
        id: t.id,
        invoice: t.invoice,
        customerName: t.customerName,
        orderTime: t.orderTime,
        elapsedMinutes: t.elapsedMinutes,
        status: t.status,
        items: []
      }));
    } catch (e) {
      console.error("[posDb] reloadKitchenQueue", e);
    }
  }
  async updateKdsStatus(id, status) {
    try {
      await this.db.kitchenQueue.updateTicketStatus(id, status);
      await this.reloadKitchenQueue();
    } catch (e) {
      console.error("[posDb] updateKdsStatus", e);
    }
  }
  // ── Stock Opname ───────────────────────────────────────────────────────
  async addOpnameLog(entry) {
    this.opnameLogs = [entry, ...this.opnameLogs];
  }
  // ── Helpers ────────────────────────────────────────────────────────────
  // ── Refresh methods (called after external API writes) ─────────────────
  async refreshInventory() {
    try {
      const items = await this.db.ingredients.findAll();
      this.inventory = items.map(mapIngredientToInventory);
    } catch (e) {
      console.error("[posDb] refreshInventory", e);
    }
  }
  async refreshTransactions() {
    try {
      const result = await this.db.orders.findPaginated({ pageSize: 50 });
      this.transactions = result.items.map(mapOrderToTransaction);
    } catch (e) {
      console.error("[posDb] refreshTransactions", e);
    }
  }
  async refreshCashflow() {
    try {
      const result = await this.db.cashflows.findPaginated({ pageSize: 50 });
      this.cashflow = result.items.map(mapCashflowEntry);
    } catch (e) {
      console.error("[posDb] refreshCashflow", e);
    }
  }
  async refreshKitchenQueue() {
    await this.reloadKitchenQueue();
  }
  /** @deprecated Use specific add/update/delete methods instead */
  save() {
    console.warn("[posDb] save() is deprecated. Use specific add/update/delete methods that persist via the adapter.");
  }
  get lowStockItems() {
    return this.inventory.filter((item) => item.stock <= item.minStock);
  }
}
const posDb = new PosDatabase();

export { posDb as p };
//# sourceMappingURL=pos-db.svelte-Bd6WnviW.js.map
