export type AppUserRole = 'owner' | 'cashier' | 'cooker';

export type PaymentMethod = 'Tunai' | 'QRIS' | 'Transfer';

export type KitchenStatus = 'waiting' | 'cooking' | 'ready';

export type AsyncUiState = 'idle' | 'loading' | 'success' | 'error';

export interface DataStateMatrixProps<TItem> {
  state: AsyncUiState;
  items: TItem[];
  errorMessage?: string;
  onRetry?: () => void;
  onAddClick?: () => void;
  emptyTitle?: string;
  emptySubtitle?: string;
}
