import type { BaseEntity } from './common.domain';
import type { WorkShift } from './user.domain';

export type CashflowType = 'income' | 'expense';

export type CashflowCategory =
  | 'raw_material_purchase'
  | 'operational_utilities'
  | 'staff_meal_salary'
  | 'other_income'
  | 'other_expense';

export interface CashflowEntity extends BaseEntity {
  type: CashflowType;
  category: CashflowCategory;
  amount: number;
  description: string;
  cashierId: string;
  cashierName: string;
  shift: WorkShift;
  referenceId?: string | null;
}

export interface CreateCashflowInput {
  type: CashflowType;
  category: CashflowCategory;
  amount: number;
  description: string;
  cashierId: string;
  cashierName: string;
  shift: WorkShift;
  referenceId?: string | null;
}

export interface CashflowFilterParams {
  startDate?: Date;
  endDate?: Date;
  type?: CashflowType;
  category?: CashflowCategory;
  cashierId?: string;
  page?: number;
  pageSize?: number;
}

export interface CashflowSummary {
  totalIncome: number;
  totalExpense: number;
  netCash: number;
  periodStart: Date;
  periodEnd: Date;
}
