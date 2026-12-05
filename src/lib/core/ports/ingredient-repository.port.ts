import type {
  IngredientEntity,
  CreateIngredientInput,
  UpdateIngredientInput,
  IngredientCategory,
  StockStatus
} from '../domain/ingredient.domain';

export interface IngredientFilterParams {
  category?: IngredientCategory;
  status?: StockStatus;
  searchQuery?: string;
  lowStockOnly?: boolean;
}

export interface IngredientRepositoryPort {
  findById(id: string): Promise<IngredientEntity | null>;
  findByName(name: string): Promise<IngredientEntity | null>;
  findAll(filter?: IngredientFilterParams): Promise<IngredientEntity[]>;
  create(input: CreateIngredientInput): Promise<IngredientEntity>;
  update(id: string, input: UpdateIngredientInput): Promise<IngredientEntity | null>;
  adjustStock(id: string, deltaAmount: number): Promise<IngredientEntity | null>;
  setExactStock(id: string, newStock: number): Promise<IngredientEntity | null>;
  softDelete(id: string): Promise<boolean>;
}
