import type {
  MenuItemEntity,
  MenuItemWithRecipe,
  CreateMenuItemInput,
  UpdateMenuItemInput,
  MenuCategory
} from '../domain/menu-item.domain';
import type { RecipeItemEntity } from '../domain/recipe.domain';

export interface MenuItemFilterParams {
  category?: MenuCategory;
  availableOnly?: boolean;
  searchQuery?: string;
}

export interface MenuItemRepositoryPort {
  findById(id: string): Promise<MenuItemEntity | null>;
  findByIdWithRecipe(id: string): Promise<MenuItemWithRecipe | null>;
  findAll(filter?: MenuItemFilterParams): Promise<MenuItemEntity[]>;
  findAllWithRecipes(filter?: MenuItemFilterParams): Promise<MenuItemWithRecipe[]>;
  create(input: CreateMenuItemInput): Promise<MenuItemWithRecipe>;
  update(id: string, input: UpdateMenuItemInput): Promise<MenuItemEntity | null>;
  setRecipe(menuItemId: string, items: Array<{ ingredientId: string; quantityRequired: number }>): Promise<RecipeItemEntity[]>;
  toggleAvailability(id: string, isAvailable: boolean): Promise<MenuItemEntity | null>;
  softDelete(id: string): Promise<boolean>;
}
