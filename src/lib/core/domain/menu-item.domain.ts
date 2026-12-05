import type { BaseEntity } from './common.domain';
import type { RecipeItemEntity } from './recipe.domain';

export type MenuCategory =
  | 'noodle'
  | 'beverage'
  | 'topping'
  | 'package'
  | 'snack'
  | 'other';

export interface MenuItemEntity extends BaseEntity {
  name: string;
  category: MenuCategory;
  basePrice: number;
  estimatedCost: number;
  isAvailable: boolean;
  imageUrl?: string;
  description?: string;
}

export interface MenuItemWithRecipe extends MenuItemEntity {
  recipe: RecipeItemEntity[];
}

export interface CreateMenuItemInput {
  name: string;
  category: MenuCategory;
  basePrice: number;
  estimatedCost?: number;
  isAvailable?: boolean;
  imageUrl?: string;
  description?: string;
  recipe?: Array<{
    ingredientId: string;
    quantityRequired: number;
  }>;
}

export interface UpdateMenuItemInput {
  name?: string;
  category?: MenuCategory;
  basePrice?: number;
  estimatedCost?: number;
  isAvailable?: boolean;
  imageUrl?: string;
  description?: string;
}
