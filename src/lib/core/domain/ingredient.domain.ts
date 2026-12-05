import type { BaseEntity } from './common.domain';

export type IngredientUnit = 'gram' | 'pcs' | 'pack' | 'ml';

export type IngredientCategory =
  | 'noodle'
  | 'topping'
  | 'vegetable'
  | 'egg'
  | 'condiment'
  | 'beverage_base'
  | 'other';

export type StockStatus = 'safe' | 'low' | 'out_of_stock';

export interface IngredientEntity extends BaseEntity {
  name: string;
  category: IngredientCategory;
  unit: IngredientUnit;
  currentStock: number;
  minimumStockThreshold: number;
  costPerUnit: number;
  status: StockStatus;
}

export interface CreateIngredientInput {
  name: string;
  category: IngredientCategory;
  unit: IngredientUnit;
  currentStock: number;
  minimumStockThreshold: number;
  costPerUnit: number;
}

export interface UpdateIngredientInput {
  name?: string;
  category?: IngredientCategory;
  unit?: IngredientUnit;
  currentStock?: number;
  minimumStockThreshold?: number;
  costPerUnit?: number;
  status?: StockStatus;
}

export function computeStockStatus(currentStock: number, minimumStockThreshold: number): StockStatus {
  if (currentStock <= 0) {
    return 'out_of_stock';
  }
  if (currentStock <= minimumStockThreshold) {
    return 'low';
  }
  return 'safe';
}
