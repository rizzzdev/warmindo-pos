import type {
  OrderRepositoryPort,
  DailySalesSummary
} from '$lib/core/ports/order-repository.port';
import type {
  OrderEntity,
  OrderItemEntity,
  CreateOrderInput,
  OrderFilterParams,
  OrderStatus
} from '$lib/core/domain/order.domain';
import type { PaginatedResult } from '$lib/core/domain/common.domain';
import { generateEntityId } from '$lib/core/domain/common.domain';
import { LocalStorageMenuItemRepository } from './local-storage-menu-item.repository';
import { LocalStorageIngredientRepository } from './local-storage-ingredient.repository';
import { simulateNetworkDelay } from '$lib/shared/utils/delay.util';

const ORDERS_STORAGE_KEY = 'warmindo_pos_orders';

export class LocalStorageOrderRepository implements OrderRepositoryPort {
  private memoryOrders: Map<string, OrderEntity> = new Map();
  private menuItemRepo: LocalStorageMenuItemRepository;
  private ingredientRepo: LocalStorageIngredientRepository;

  constructor(
    menuItemRepo?: LocalStorageMenuItemRepository,
    ingredientRepo?: LocalStorageIngredientRepository
  ) {
    this.menuItemRepo = menuItemRepo ?? new LocalStorageMenuItemRepository();
    this.ingredientRepo = ingredientRepo ?? new LocalStorageIngredientRepository();
    this.ensureInitialized();
  }

  private isBrowser(): boolean {
    return typeof window !== 'undefined' && typeof localStorage !== 'undefined';
  }

  private ensureInitialized(): void {
    if (this.isBrowser()) {
      if (!localStorage.getItem(ORDERS_STORAGE_KEY)) {
        localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify([]));
      }
    }
  }

  private getOrdersFromStorage(): OrderEntity[] {
    if (this.isBrowser()) {
      const raw = localStorage.getItem(ORDERS_STORAGE_KEY);
      if (!raw) return [];
      try {
        const parsed = JSON.parse(raw) as Array<
          OrderEntity & {
            createdAt: string;
            updatedAt: string;
            deletedAt?: string | null;
            items: Array<OrderItemEntity & { createdAt: string; updatedAt: string; deletedAt?: string | null }>;
          }
        >;
        return parsed.map((order) => ({
          ...order,
          createdAt: new Date(order.createdAt),
          updatedAt: new Date(order.updatedAt),
          deletedAt: order.deletedAt ? new Date(order.deletedAt) : null,
          items: order.items.map((item) => ({
            ...item,
            createdAt: new Date(item.createdAt),
            updatedAt: new Date(item.updatedAt),
            deletedAt: item.deletedAt ? new Date(item.deletedAt) : null
          }))
        }));
      } catch (errorRaw: unknown) {
        const error = errorRaw instanceof Error ? errorRaw : new Error(String(errorRaw));
        console.error('Failed to parse orders from localStorage:', error.message);
        return [];
      }
    }
    return Array.from(this.memoryOrders.values());
  }

  private saveOrdersToStorage(orders: OrderEntity[]): void {
    if (this.isBrowser()) {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    } else {
      this.memoryOrders.clear();
      orders.forEach((o) => this.memoryOrders.set(o.id, { ...o }));
    }
  }

  async getNextInvoiceNumber(): Promise<string> {
    const list = this.getOrdersFromStorage();
    const today = new Date();
    const dateStr = `${today.getFullYear()}${String(today.getMonth() + 1).padStart(2, '0')}${String(today.getDate()).padStart(2, '0')}`;
    const prefix = `INV-${dateStr}`;

    const todayOrders = list.filter((o) => o.invoiceNumber.startsWith(prefix));
    const nextSeq = String(todayOrders.length + 1).padStart(4, '0');
    return `${prefix}-${nextSeq}`;
  }

  async findById(id: string): Promise<OrderEntity | null> {
    await simulateNetworkDelay();
    const list = this.getOrdersFromStorage();
    const order = list.find((o) => o.id === id && o.deletedAt === null);
    return order ? { ...order } : null;
  }

  async findByInvoiceNumber(invoiceNumber: string): Promise<OrderEntity | null> {
    await simulateNetworkDelay();
    const list = this.getOrdersFromStorage();
    const order = list.find((o) => o.invoiceNumber === invoiceNumber && o.deletedAt === null);
    return order ? { ...order } : null;
  }

  async findPaginated(filter: OrderFilterParams): Promise<PaginatedResult<OrderEntity>> {
    await simulateNetworkDelay();
    let list = this.getOrdersFromStorage().filter((o) => o.deletedAt === null);

    if (filter.startDate) {
      const startTime = new Date(filter.startDate).getTime();
      list = list.filter((o) => o.createdAt.getTime() >= startTime);
    }

    if (filter.endDate) {
      const endTime = new Date(filter.endDate).getTime();
      list = list.filter((o) => o.createdAt.getTime() <= endTime);
    }

    if (filter.paymentMethod) {
      list = list.filter((o) => o.paymentMethod === filter.paymentMethod);
    }

    if (filter.status) {
      list = list.filter((o) => o.status === filter.status);
    }

    if (filter.cashierId) {
      list = list.filter((o) => o.cashierId === filter.cashierId);
    }

    if (filter.customerId) {
      list = list.filter((o) => o.customerId === filter.customerId);
    }

    if (filter.searchInvoice && filter.searchInvoice.trim().length > 0) {
      const q = filter.searchInvoice.toLowerCase().trim();
      list = list.filter((o) => o.invoiceNumber.toLowerCase().includes(q) || (o.customerName && o.customerName.toLowerCase().includes(q)));
    }

    // Sort descending by created date
    list.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());

    const totalCount = list.length;
    const page = Math.max(1, filter.page ?? 1);
    const pageSize = Math.max(1, filter.pageSize ?? 20);
    const totalPages = Math.ceil(totalCount / pageSize) || 1;

    const startIndex = (page - 1) * pageSize;
    const items = list.slice(startIndex, startIndex + pageSize);

    return {
      items,
      totalCount,
      page,
      pageSize,
      totalPages
    };
  }

  async create(input: CreateOrderInput): Promise<OrderEntity> {
    await simulateNetworkDelay();
    const list = this.getOrdersFromStorage();
    const orderId = generateEntityId();
    const invoiceNumber = await this.getNextInvoiceNumber();
    const now = new Date();

    const orderItems: OrderItemEntity[] = [];
    let subtotalAmount = 0;

    for (const itemInput of input.items) {
      const menuItem = await this.menuItemRepo.findByIdWithRecipe(itemInput.menuItemId);
      if (!menuItem) {
        throw new Error(`Menu item dengan ID ${itemInput.menuItemId} tidak ditemukan`);
      }

      const itemSubtotal = menuItem.basePrice * itemInput.quantity;
      subtotalAmount += itemSubtotal;

      const orderItem: OrderItemEntity = {
        id: generateEntityId(),
        orderId,
        menuItemId: menuItem.id,
        menuItemName: menuItem.name,
        unitPrice: menuItem.basePrice,
        quantity: itemInput.quantity,
        subtotal: itemSubtotal,
        notes: itemInput.notes,
        createdAt: now,
        updatedAt: now,
        deletedAt: null
      };
      orderItems.push(orderItem);

      // Auto deduct ingredient stock based on recipe
      if (menuItem.recipe && menuItem.recipe.length > 0) {
        for (const recipe of menuItem.recipe) {
          const totalDeduction = recipe.quantityRequired * itemInput.quantity;
          await this.ingredientRepo.adjustStock(recipe.ingredientId, -totalDeduction);
        }
      }
    }

    const discountAmount = input.discountAmount ?? 0;
    const totalAmount = Math.max(0, subtotalAmount - discountAmount);
    const changeAmount = Math.max(0, input.paidAmount - totalAmount);

    const newOrder: OrderEntity = {
      id: orderId,
      invoiceNumber,
      cashierId: input.cashierId,
      cashierName: input.cashierName,
      shift: input.shift,
      customerId: input.customerId ?? null,
      customerName: input.customerName ?? null,
      subtotalAmount,
      discountAmount,
      taxAmount: 0,
      totalAmount,
      paidAmount: input.paidAmount,
      changeAmount,
      paymentMethod: input.paymentMethod,
      orderNotes: input.orderNotes,
      status: 'completed',
      items: orderItems,
      createdAt: now,
      updatedAt: now,
      deletedAt: null
    };

    list.push(newOrder);
    this.saveOrdersToStorage(list);
    return { ...newOrder };
  }

  async updateStatus(id: string, status: OrderStatus): Promise<OrderEntity | null> {
    await simulateNetworkDelay();
    const list = this.getOrdersFromStorage();
    const index = list.findIndex((o) => o.id === id && o.deletedAt === null);
    if (index === -1) return null;

    const existing = list[index];
    if (!existing) return null;

    const updated: OrderEntity = {
      ...existing,
      status,
      updatedAt: new Date()
    };

    list[index] = updated;
    this.saveOrdersToStorage(list);
    return { ...updated };
  }

  async getDailySalesSummary(date: Date): Promise<DailySalesSummary> {
    await simulateNetworkDelay();
    const list = this.getOrdersFromStorage().filter((o) => o.deletedAt === null && o.status === 'completed');
    const startOfDay = new Date(date);
    startOfDay.setHours(0, 0, 0, 0);

    const endOfDay = new Date(date);
    endOfDay.setHours(23, 59, 59, 999);

    const dayOrders = list.filter(
      (o) => o.createdAt.getTime() >= startOfDay.getTime() && o.createdAt.getTime() <= endOfDay.getTime()
    );

    let totalRevenue = 0;
    let totalDiscount = 0;
    let cashRevenue = 0;
    let qrisRevenue = 0;
    let transferRevenue = 0;

    for (const order of dayOrders) {
      totalRevenue += order.totalAmount;
      totalDiscount += order.discountAmount;
      if (order.paymentMethod === 'cash') cashRevenue += order.totalAmount;
      else if (order.paymentMethod === 'qris') qrisRevenue += order.totalAmount;
      else if (order.paymentMethod === 'bank_transfer') transferRevenue += order.totalAmount;
    }

    const dateStr = startOfDay.toISOString().split('T')[0] || '';

    return {
      date: dateStr,
      totalOrders: dayOrders.length,
      totalRevenue,
      totalDiscount,
      cashRevenue,
      qrisRevenue,
      transferRevenue
    };
  }

  async softDelete(id: string): Promise<boolean> {
    await simulateNetworkDelay();
    const list = this.getOrdersFromStorage();
    const index = list.findIndex((o) => o.id === id && o.deletedAt === null);
    if (index === -1) return false;

    const existing = list[index];
    if (!existing) return false;

    list[index] = {
      ...existing,
      deletedAt: new Date(),
      updatedAt: new Date()
    };
    this.saveOrdersToStorage(list);
    return true;
  }
}
