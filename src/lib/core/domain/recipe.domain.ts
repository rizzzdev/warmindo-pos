import type { BaseEntity } from './common.domain';
import type { IngredientUnit } from './ingredient.domain';

export interface RecipeItemEntity extends BaseEntity {
  menuItemId: string;
  ingredientId: string;
  ingredientName?: string;
  quantityRequired: number;
  unit: IngredientUnit;
}

export interface CreateRecipeItemInput {
  menuItemId: string;
  ingredientId: string;
  quantityRequired: number;
}
