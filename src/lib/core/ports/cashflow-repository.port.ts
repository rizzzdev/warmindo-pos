import type {
  CashflowEntity,
  CreateCashflowInput,
  CashflowFilterParams,
  CashflowSummary
} from '../domain/cashflow.domain';
import type { PaginatedResult } from '../domain/common.domain';

export interface CashflowRepositoryPort {
  findById(id: string): Promise<CashflowEntity | null>;
  findPaginated(filter: CashflowFilterParams): Promise<PaginatedResult<CashflowEntity>>;
  create(input: CreateCashflowInput): Promise<CashflowEntity>;
  getSummary(startDate: Date, endDate: Date): Promise<CashflowSummary>;
  softDelete(id: string): Promise<boolean>;
}
