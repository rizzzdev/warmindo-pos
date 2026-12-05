import type {
  OrderEntity,
  CreateOrderInput,
  OrderFilterParams,
  OrderStatus
} from '../domain/order.domain';
import type { PaginatedResult } from '../domain/common.domain';

export interface DailySalesSummary {
  date: string;
  totalOrders: number;
  totalRevenue: number;
  totalDiscount: number;
  cashRevenue: number;
  qrisRevenue: number;
  transferRevenue: number;
}

export interface OrderRepositoryPort {
  findById(id: string): Promise<OrderEntity | null>;
  findByInvoiceNumber(invoiceNumber: string): Promise<OrderEntity | null>;
  findPaginated(filter: OrderFilterParams): Promise<PaginatedResult<OrderEntity>>;
  create(input: CreateOrderInput): Promise<OrderEntity>;
  updateStatus(id: string, status: OrderStatus): Promise<OrderEntity | null>;
  getDailySalesSummary(date: Date): Promise<DailySalesSummary>;
  getNextInvoiceNumber(): Promise<string>;
  softDelete(id: string): Promise<boolean>;
}
