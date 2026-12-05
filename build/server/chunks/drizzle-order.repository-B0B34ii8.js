import { sql, ilike, and, eq, isNull, gte, lte, or, desc } from 'drizzle-orm';
import { d as db, o as orders, e as orderItems, m as menuItems, r as recipeItems, i as ingredients } from './postgres-client-DciuZ7dA.js';
import { uuidv7 } from 'uuidv7';

class DrizzleOrderRepository {
  constructor(database = db) {
    this.database = database;
  }
  async getNextInvoiceNumber() {
    const today = /* @__PURE__ */ new Date();
    const dateStr = `${today.getFullYear()}${String(today.getMonth() + 1).padStart(2, "0")}${String(today.getDate()).padStart(2, "0")}`;
    const prefix = `INV-${dateStr}`;
    const rows = await this.database.select({ count: sql`count(*)` }).from(orders).where(ilike(orders.invoiceNumber, `${prefix}%`));
    const currentCount = Number(rows[0]?.count ?? 0);
    const nextSeq = String(currentCount + 1).padStart(4, "0");
    return `${prefix}-${nextSeq}`;
  }
  async findById(id) {
    const orderRows = await this.database.select().from(orders).where(and(eq(orders.id, id), isNull(orders.deletedAt))).limit(1);
    const order = orderRows[0];
    if (!order) return null;
    const itemRows = await this.database.select().from(orderItems).where(and(eq(orderItems.orderId, id), isNull(orderItems.deletedAt)));
    const items = itemRows.map((item) => ({
      id: item.id,
      orderId: item.orderId,
      menuItemId: item.menuItemId,
      menuItemName: item.menuItemName,
      unitPrice: item.unitPrice,
      quantity: item.quantity,
      subtotal: item.subtotal,
      notes: item.notes ?? void 0,
      createdAt: item.createdAt,
      updatedAt: item.updatedAt,
      deletedAt: item.deletedAt
    }));
    return {
      id: order.id,
      invoiceNumber: order.invoiceNumber,
      cashierId: order.cashierId,
      cashierName: order.cashierName,
      shift: order.shift,
      customerId: order.customerId,
      customerName: order.customerName,
      subtotalAmount: order.subtotalAmount,
      discountAmount: order.discountAmount,
      taxAmount: order.taxAmount,
      totalAmount: order.totalAmount,
      paidAmount: order.paidAmount,
      changeAmount: order.changeAmount,
      paymentMethod: order.paymentMethod,
      orderNotes: order.orderNotes ?? void 0,
      status: order.status,
      items,
      createdAt: order.createdAt,
      updatedAt: order.updatedAt,
      deletedAt: order.deletedAt
    };
  }
  async findByInvoiceNumber(invoiceNumber) {
    const orderRows = await this.database.select().from(orders).where(and(eq(orders.invoiceNumber, invoiceNumber), isNull(orders.deletedAt))).limit(1);
    const order = orderRows[0];
    if (!order) return null;
    return this.findById(order.id);
  }
  async findPaginated(filter) {
    const conditions = [isNull(orders.deletedAt)];
    if (filter.startDate) {
      conditions.push(gte(orders.createdAt, new Date(filter.startDate)));
    }
    if (filter.endDate) {
      conditions.push(lte(orders.createdAt, new Date(filter.endDate)));
    }
    if (filter.paymentMethod) {
      conditions.push(eq(orders.paymentMethod, filter.paymentMethod));
    }
    if (filter.status) {
      conditions.push(eq(orders.status, filter.status));
    }
    if (filter.cashierId) {
      conditions.push(eq(orders.cashierId, filter.cashierId));
    }
    if (filter.customerId) {
      conditions.push(eq(orders.customerId, filter.customerId));
    }
    if (filter.searchInvoice && filter.searchInvoice.trim().length > 0) {
      const q = `%${filter.searchInvoice.trim()}%`;
      conditions.push(or(ilike(orders.invoiceNumber, q), ilike(orders.customerName, q)));
    }
    const countRows = await this.database.select({ count: sql`count(*)` }).from(orders).where(and(...conditions));
    const totalCount = Number(countRows[0]?.count ?? 0);
    const page = Math.max(1, filter.page ?? 1);
    const pageSize = Math.max(1, filter.pageSize ?? 20);
    const totalPages = Math.ceil(totalCount / pageSize) || 1;
    const offset = (page - 1) * pageSize;
    const orderRows = await this.database.select().from(orders).where(and(...conditions)).orderBy(desc(orders.createdAt)).limit(pageSize).offset(offset);
    const items = [];
    for (const order of orderRows) {
      const itemRows = await this.database.select().from(orderItems).where(and(eq(orderItems.orderId, order.id), isNull(orderItems.deletedAt)));
      items.push({
        id: order.id,
        invoiceNumber: order.invoiceNumber,
        cashierId: order.cashierId,
        cashierName: order.cashierName,
        shift: order.shift,
        customerId: order.customerId,
        customerName: order.customerName,
        subtotalAmount: order.subtotalAmount,
        discountAmount: order.discountAmount,
        taxAmount: order.taxAmount,
        totalAmount: order.totalAmount,
        paidAmount: order.paidAmount,
        changeAmount: order.changeAmount,
        paymentMethod: order.paymentMethod,
        orderNotes: order.orderNotes ?? void 0,
        status: order.status,
        items: itemRows.map((it) => ({
          id: it.id,
          orderId: it.orderId,
          menuItemId: it.menuItemId,
          menuItemName: it.menuItemName,
          unitPrice: it.unitPrice,
          quantity: it.quantity,
          subtotal: it.subtotal,
          notes: it.notes ?? void 0,
          createdAt: it.createdAt,
          updatedAt: it.updatedAt,
          deletedAt: it.deletedAt
        })),
        createdAt: order.createdAt,
        updatedAt: order.updatedAt,
        deletedAt: order.deletedAt
      });
    }
    return {
      items,
      totalCount,
      page,
      pageSize,
      totalPages
    };
  }
  async create(input) {
    const orderId = uuidv7();
    const invoiceNumber = await this.getNextInvoiceNumber();
    const now = /* @__PURE__ */ new Date();
    return await this.database.transaction(async (tx) => {
      let subtotalAmount = 0;
      const preparedItems = [];
      for (const itemInput of input.items) {
        const menuRows = await tx.select().from(menuItems).where(and(eq(menuItems.id, itemInput.menuItemId), isNull(menuItems.deletedAt))).limit(1);
        const menuItem = menuRows[0];
        if (!menuItem) {
          throw new Error(`Menu item dengan ID ${itemInput.menuItemId} tidak ditemukan`);
        }
        const itemSubtotal = menuItem.basePrice * itemInput.quantity;
        subtotalAmount += itemSubtotal;
        preparedItems.push({
          id: uuidv7(),
          orderId,
          menuItemId: menuItem.id,
          menuItemName: menuItem.name,
          unitPrice: menuItem.basePrice,
          quantity: itemInput.quantity,
          subtotal: itemSubtotal,
          notes: itemInput.notes
        });
      }
      const discountAmount = input.discountAmount ?? 0;
      const totalAmount = Math.max(0, subtotalAmount - discountAmount);
      const changeAmount = Math.max(0, input.paidAmount - totalAmount);
      const insertedOrders = await tx.insert(orders).values({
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
        status: "completed",
        createdAt: now,
        updatedAt: now,
        deletedAt: null
      }).returning();
      const o = insertedOrders[0];
      if (!o) {
        throw new Error("Gagal membuat transaksi baru");
      }
      const createdItems = [];
      for (const prep of preparedItems) {
        const insertedItem = await tx.insert(orderItems).values({
          id: prep.id,
          orderId: prep.orderId,
          menuItemId: prep.menuItemId,
          menuItemName: prep.menuItemName,
          unitPrice: prep.unitPrice,
          quantity: prep.quantity,
          subtotal: prep.subtotal,
          notes: prep.notes,
          createdAt: now,
          updatedAt: now,
          deletedAt: null
        }).returning();
        const it = insertedItem[0];
        if (it) {
          createdItems.push({
            id: it.id,
            orderId: it.orderId,
            menuItemId: it.menuItemId,
            menuItemName: it.menuItemName,
            unitPrice: it.unitPrice,
            quantity: it.quantity,
            subtotal: it.subtotal,
            notes: it.notes ?? void 0,
            createdAt: it.createdAt,
            updatedAt: it.updatedAt,
            deletedAt: it.deletedAt
          });
        }
        const recipes = await tx.select().from(recipeItems).where(and(eq(recipeItems.menuItemId, prep.menuItemId), isNull(recipeItems.deletedAt)));
        for (const recipe of recipes) {
          const totalDeduction = recipe.quantityRequired * prep.quantity;
          await tx.update(ingredients).set({
            currentStock: sql`GREATEST(0, ${ingredients.currentStock} - ${totalDeduction})`,
            updatedAt: now
          }).where(eq(ingredients.id, recipe.ingredientId));
        }
      }
      return {
        id: o.id,
        invoiceNumber: o.invoiceNumber,
        cashierId: o.cashierId,
        cashierName: o.cashierName,
        shift: o.shift,
        customerId: o.customerId,
        customerName: o.customerName,
        subtotalAmount: o.subtotalAmount,
        discountAmount: o.discountAmount,
        taxAmount: o.taxAmount,
        totalAmount: o.totalAmount,
        paidAmount: o.paidAmount,
        changeAmount: o.changeAmount,
        paymentMethod: o.paymentMethod,
        orderNotes: o.orderNotes ?? void 0,
        status: o.status,
        items: createdItems,
        createdAt: o.createdAt,
        updatedAt: o.updatedAt,
        deletedAt: o.deletedAt
      };
    });
  }
  async updateStatus(id, status) {
    const updatedRows = await this.database.update(orders).set({ status, updatedAt: /* @__PURE__ */ new Date() }).where(and(eq(orders.id, id), isNull(orders.deletedAt))).returning();
    const row = updatedRows[0];
    if (!row) return null;
    return this.findById(row.id);
  }
  async getDailySalesSummary(date) {
    const startOfDay = new Date(date);
    startOfDay.setHours(0, 0, 0, 0);
    const endOfDay = new Date(date);
    endOfDay.setHours(23, 59, 59, 999);
    const dayOrders = await this.database.select().from(orders).where(
      and(
        isNull(orders.deletedAt),
        eq(orders.status, "completed"),
        gte(orders.createdAt, startOfDay),
        lte(orders.createdAt, endOfDay)
      )
    );
    let totalRevenue = 0;
    let totalDiscount = 0;
    let cashRevenue = 0;
    let qrisRevenue = 0;
    let transferRevenue = 0;
    for (const order of dayOrders) {
      totalRevenue += order.totalAmount;
      totalDiscount += order.discountAmount;
      if (order.paymentMethod === "cash") cashRevenue += order.totalAmount;
      else if (order.paymentMethod === "qris") qrisRevenue += order.totalAmount;
      else if (order.paymentMethod === "bank_transfer") transferRevenue += order.totalAmount;
    }
    const dateStr = startOfDay.toISOString().split("T")[0] || "";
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
  async softDelete(id) {
    const now = /* @__PURE__ */ new Date();
    const result = await this.database.update(orders).set({ deletedAt: now, updatedAt: now }).where(and(eq(orders.id, id), isNull(orders.deletedAt))).returning({ id: orders.id });
    return result.length > 0;
  }
}

export { DrizzleOrderRepository as D };
//# sourceMappingURL=drizzle-order.repository-B0B34ii8.js.map
