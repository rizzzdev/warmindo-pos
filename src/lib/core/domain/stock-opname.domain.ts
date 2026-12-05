import type { BaseEntity } from './common.domain';
import type { IngredientUnit } from './ingredient.domain';

export type OpnameReason =
  | 'daily_routine'
  | 'damaged_goods'
  | 'spilled_wasted'
  | 'unrecorded_discrepancy';

export interface StockOpnameEntity extends BaseEntity {
  ingredientId: string;
  ingredientName: string;
  unit: IngredientUnit;
  systemStock: number;
  physicalStock: number;
  discrepancyQuantity: number;
  reason: OpnameReason;
  adjustedByUserId: string;
  adjustedByUserName: string;
  notes?: string;
}

export interface CreateStockOpnameInput {
  ingredientId: string;
  physicalStock: number;
  reason: OpnameReason;
  adjustedByUserId: string;
  adjustedByUserName: string;
  notes?: string;
}

export interface StockOpnameFilterParams {
  startDate?: Date;
  endDate?: Date;
  ingredientId?: string;
  reason?: OpnameReason;
  page?: number;
  pageSize?: number;
}
