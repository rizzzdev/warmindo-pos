import type { BaseEntity } from './common.domain';
import type { WorkShift } from './user.domain';

export type PaymentMethod = 'cash' | 'qris' | 'bank_transfer';

export type OrderStatus = 'completed' | 'cancelled' | 'pending';

export interface OrderItemEntity extends BaseEntity {
  orderId: string;
  menuItemId: string;
  menuItemName: string;
  unitPrice: number;
  quantity: number;
  subtotal: number;
  notes?: string;
}

export interface OrderEntity extends BaseEntity {
  invoiceNumber: string;
  cashierId: string;
  cashierName: string;
  shift: WorkShift;
  customerId?: string | null;
  customerName?: string | null;
  subtotalAmount: number;
  discountAmount: number;
  taxAmount: number;
  totalAmount: number;
  paidAmount: number;
  changeAmount: number;
  paymentMethod: PaymentMethod;
  orderNotes?: string;
  status: OrderStatus;
  items: OrderItemEntity[];
}

export interface CreateOrderItemInput {
  menuItemId: string;
  quantity: number;
  notes?: string;
}

export interface CreateOrderInput {
  cashierId: string;
  cashierName: string;
  shift: WorkShift;
  customerId?: string | null;
  customerName?: string | null;
  discountAmount?: number;
  paidAmount: number;
  paymentMethod: PaymentMethod;
  orderNotes?: string;
  items: CreateOrderItemInput[];
}

export interface OrderFilterParams {
  startDate?: Date;
  endDate?: Date;
  paymentMethod?: PaymentMethod;
  status?: OrderStatus;
  cashierId?: string;
  customerId?: string;
  searchInvoice?: string;
  page?: number;
  pageSize?: number;
}
