import { uuidv7 } from 'uuidv7';

/**
 * Base domain entity interface with UUID v7 and timestamp audit fields including soft delete.
 */
export interface BaseEntity {
  id: string;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date | null;
}

/**
 * Generates a standard, time-sortable UUID v7 string.
 */
export function generateEntityId(): string {
  return uuidv7();
}

/**
 * Standard Result envelope for domain operations.
 */
export type Result<TValue, TError = Error> =
  | { success: true; data: TValue }
  | { success: false; error: TError };

/**
 * Pagination query filter parameters.
 */
export interface PaginationParams {
  page: number;
  pageSize: number;
  searchQuery?: string;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

/**
 * Standard Paginated response wrapper.
 */
export interface PaginatedResult<TItem> {
  items: TItem[];
  totalCount: number;
  page: number;
  pageSize: number;
  totalPages: number;
}
