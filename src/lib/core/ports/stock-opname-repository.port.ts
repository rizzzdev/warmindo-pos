import type {
  StockOpnameEntity,
  CreateStockOpnameInput,
  StockOpnameFilterParams
} from '../domain/stock-opname.domain';
import type { PaginatedResult } from '../domain/common.domain';

export interface StockOpnameRepositoryPort {
  findById(id: string): Promise<StockOpnameEntity | null>;
  findPaginated(filter: StockOpnameFilterParams): Promise<PaginatedResult<StockOpnameEntity>>;
  create(input: CreateStockOpnameInput): Promise<StockOpnameEntity>;
  findByIngredientId(ingredientId: string, limit?: number): Promise<StockOpnameEntity[]>;
  softDelete(id: string): Promise<boolean>;
}
