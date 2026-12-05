import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import { pgTable, timestamp, boolean, text, uniqueIndex, index, integer, real } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';
import { uuidv7 } from 'uuidv7';

const users = pgTable(
  "users",
  {
    id: text("id").primaryKey().$defaultFn(() => uuidv7()),
    username: text("username").notNull().unique(),
    fullName: text("full_name").notNull(),
    pinHash: text("pin_hash").notNull(),
    role: text("role").notNull().$type(),
    currentShift: text("current_shift").notNull().$type(),
    isActive: boolean("is_active").notNull().default(true),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
    deletedAt: timestamp("deleted_at", { withTimezone: true })
  },
  (table) => [
    uniqueIndex("idx_users_username").on(table.username),
    index("idx_users_role").on(table.role),
    index("idx_users_deleted_at").on(table.deletedAt)
  ]
);
const loyaltyTiers = pgTable(
  "loyalty_tiers",
  {
    id: text("id").primaryKey().$defaultFn(() => uuidv7()),
    name: text("name").notNull(),
    iconName: text("icon_name").notNull().default("military_tech"),
    minVisits: integer("min_visits").notNull().default(0),
    discountPercentage: integer("discount_percentage").notNull().default(0),
    perkDescription: text("perk_description").notNull(),
    badgeColor: text("badge_color").notNull().default("amber"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
    deletedAt: timestamp("deleted_at", { withTimezone: true })
  },
  (table) => [
    index("idx_loyalty_tiers_deleted_at").on(table.deletedAt)
  ]
);
const customers = pgTable(
  "customers",
  {
    id: text("id").primaryKey().$defaultFn(() => uuidv7()),
    name: text("name").notNull(),
    phoneNumber: text("phone_number").notNull(),
    tierId: text("tier_id").notNull().references(() => loyaltyTiers.id),
    totalVisits: integer("total_visits").notNull().default(0),
    totalSpent: integer("total_spent").notNull().default(0),
    lastVisitAt: timestamp("last_visit_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
    deletedAt: timestamp("deleted_at", { withTimezone: true })
  },
  (table) => [
    index("idx_customers_phone").on(table.phoneNumber),
    index("idx_customers_tier_id").on(table.tierId),
    index("idx_customers_deleted_at").on(table.deletedAt)
  ]
);
const ingredients = pgTable(
  "ingredients",
  {
    id: text("id").primaryKey().$defaultFn(() => uuidv7()),
    name: text("name").notNull(),
    category: text("category").notNull().$type(),
    unit: text("unit").notNull().$type(),
    currentStock: real("current_stock").notNull().default(0),
    minimumStockThreshold: real("minimum_stock_threshold").notNull().default(0),
    costPerUnit: integer("cost_per_unit").notNull().default(0),
    status: text("status").notNull().$type().default("safe"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
    deletedAt: timestamp("deleted_at", { withTimezone: true })
  },
  (table) => [
    index("idx_ingredients_category").on(table.category),
    index("idx_ingredients_status").on(table.status),
    index("idx_ingredients_deleted_at").on(table.deletedAt)
  ]
);
const menuItems = pgTable(
  "menu_items",
  {
    id: text("id").primaryKey().$defaultFn(() => uuidv7()),
    name: text("name").notNull(),
    category: text("category").notNull().$type(),
    basePrice: integer("base_price").notNull(),
    estimatedCost: integer("estimated_cost").notNull().default(0),
    isAvailable: boolean("is_available").notNull().default(true),
    imageUrl: text("image_url"),
    description: text("description"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
    deletedAt: timestamp("deleted_at", { withTimezone: true })
  },
  (table) => [
    index("idx_menu_items_category").on(table.category),
    index("idx_menu_items_available").on(table.isAvailable),
    index("idx_menu_items_deleted_at").on(table.deletedAt)
  ]
);
const recipeItems = pgTable(
  "recipe_items",
  {
    id: text("id").primaryKey().$defaultFn(() => uuidv7()),
    menuItemId: text("menu_item_id").notNull().references(() => menuItems.id, { onDelete: "cascade" }),
    ingredientId: text("ingredient_id").notNull().references(() => ingredients.id, { onDelete: "restrict" }),
    quantityRequired: real("quantity_required").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
    deletedAt: timestamp("deleted_at", { withTimezone: true })
  },
  (table) => [
    index("idx_recipe_menu_ingredient").on(table.menuItemId, table.ingredientId),
    index("idx_recipe_items_deleted_at").on(table.deletedAt)
  ]
);
const orders = pgTable(
  "orders",
  {
    id: text("id").primaryKey().$defaultFn(() => uuidv7()),
    invoiceNumber: text("invoice_number").notNull().unique(),
    cashierId: text("cashier_id").notNull().references(() => users.id),
    cashierName: text("cashier_name").notNull(),
    shift: text("shift").notNull().$type(),
    customerId: text("customer_id").references(() => customers.id, { onDelete: "set null" }),
    customerName: text("customer_name"),
    subtotalAmount: integer("subtotal_amount").notNull(),
    discountAmount: integer("discount_amount").notNull().default(0),
    taxAmount: integer("tax_amount").notNull().default(0),
    totalAmount: integer("total_amount").notNull(),
    paidAmount: integer("paid_amount").notNull(),
    changeAmount: integer("change_amount").notNull().default(0),
    paymentMethod: text("payment_method").notNull().$type(),
    orderNotes: text("order_notes"),
    status: text("status").notNull().$type().default("completed"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
    deletedAt: timestamp("deleted_at", { withTimezone: true })
  },
  (table) => [
    uniqueIndex("idx_orders_invoice").on(table.invoiceNumber),
    index("idx_orders_created_at").on(table.createdAt),
    index("idx_orders_cashier").on(table.cashierId),
    index("idx_orders_customer").on(table.customerId),
    index("idx_orders_payment_method").on(table.paymentMethod),
    index("idx_orders_status").on(table.status),
    index("idx_orders_deleted_at").on(table.deletedAt)
  ]
);
const orderItems = pgTable(
  "order_items",
  {
    id: text("id").primaryKey().$defaultFn(() => uuidv7()),
    orderId: text("order_id").notNull().references(() => orders.id, { onDelete: "cascade" }),
    menuItemId: text("menu_item_id").notNull().references(() => menuItems.id, { onDelete: "restrict" }),
    menuItemName: text("menu_item_name").notNull(),
    unitPrice: integer("unit_price").notNull(),
    quantity: integer("quantity").notNull(),
    subtotal: integer("subtotal").notNull(),
    notes: text("notes"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
    deletedAt: timestamp("deleted_at", { withTimezone: true })
  },
  (table) => [
    index("idx_order_items_order_id").on(table.orderId),
    index("idx_order_items_menu_item_id").on(table.menuItemId),
    index("idx_order_items_deleted_at").on(table.deletedAt)
  ]
);
const stockOpnames = pgTable(
  "stock_opnames",
  {
    id: text("id").primaryKey().$defaultFn(() => uuidv7()),
    ingredientId: text("ingredient_id").notNull().references(() => ingredients.id, { onDelete: "restrict" }),
    ingredientName: text("ingredient_name").notNull(),
    unit: text("unit").notNull().$type(),
    systemStock: real("system_stock").notNull(),
    physicalStock: real("physical_stock").notNull(),
    discrepancyQuantity: real("discrepancy_quantity").notNull(),
    reason: text("reason").notNull().$type(),
    adjustedByUserId: text("adjusted_by_user_id").notNull().references(() => users.id),
    adjustedByUserName: text("adjusted_by_user_name").notNull(),
    notes: text("notes"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
    deletedAt: timestamp("deleted_at", { withTimezone: true })
  },
  (table) => [
    index("idx_stock_opnames_ingredient").on(table.ingredientId),
    index("idx_stock_opnames_created_at").on(table.createdAt),
    index("idx_stock_opnames_reason").on(table.reason),
    index("idx_stock_opnames_deleted_at").on(table.deletedAt)
  ]
);
const cashflows = pgTable(
  "cashflows",
  {
    id: text("id").primaryKey().$defaultFn(() => uuidv7()),
    type: text("type").notNull().$type(),
    category: text("category").notNull().$type(),
    amount: integer("amount").notNull(),
    description: text("description").notNull(),
    cashierId: text("cashier_id").notNull().references(() => users.id),
    cashierName: text("cashier_name").notNull(),
    shift: text("shift").notNull().$type(),
    referenceId: text("reference_id"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
    deletedAt: timestamp("deleted_at", { withTimezone: true })
  },
  (table) => [
    index("idx_cashflows_type").on(table.type),
    index("idx_cashflows_category").on(table.category),
    index("idx_cashflows_created_at").on(table.createdAt),
    index("idx_cashflows_cashier").on(table.cashierId),
    index("idx_cashflows_deleted_at").on(table.deletedAt)
  ]
);
const storeProfiles = pgTable(
  "store_profiles",
  {
    id: text("id").primaryKey().$defaultFn(() => uuidv7()),
    name: text("name").notNull().default("Warmindo"),
    address: text("address").notNull().default(""),
    phone: text("phone").notNull().default(""),
    footerMessage: text("footer_message").notNull().default(""),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow()
  }
);
const masterShifts = pgTable(
  "master_shifts",
  {
    id: text("id").primaryKey().$defaultFn(() => uuidv7()),
    name: text("name").notNull(),
    startTime: text("start_time").notNull(),
    endTime: text("end_time").notNull(),
    totalHours: text("total_hours").notNull().default("8 Jam"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
    deletedAt: timestamp("deleted_at", { withTimezone: true })
  },
  (table) => [
    index("idx_master_shifts_deleted_at").on(table.deletedAt)
  ]
);
const weeklyRoster = pgTable(
  "weekly_roster",
  {
    id: text("id").primaryKey().$defaultFn(() => uuidv7()),
    shiftId: text("shift_id").notNull().references(() => masterShifts.id, { onDelete: "cascade" }),
    dayOfWeek: text("day_of_week").notNull(),
    // 'Senin' | 'Selasa' | ... | 'Minggu'
    userId: text("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow()
  },
  (table) => [
    index("idx_weekly_roster_shift_day").on(table.shiftId, table.dayOfWeek),
    index("idx_weekly_roster_user").on(table.userId)
  ]
);
const kitchenQueueTickets = pgTable(
  "kitchen_queue_tickets",
  {
    id: text("id").primaryKey().$defaultFn(() => uuidv7()),
    invoice: text("invoice").notNull(),
    customerName: text("customer_name").notNull(),
    orderTime: text("order_time").notNull(),
    elapsedMinutes: integer("elapsed_minutes").notNull().default(0),
    status: text("status").notNull().$type().default("waiting"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
    deletedAt: timestamp("deleted_at", { withTimezone: true })
  },
  (table) => [
    index("idx_kq_tickets_status").on(table.status),
    index("idx_kq_tickets_invoice").on(table.invoice),
    index("idx_kq_tickets_deleted_at").on(table.deletedAt)
  ]
);
const kitchenQueueItems = pgTable(
  "kitchen_queue_items",
  {
    id: text("id").primaryKey().$defaultFn(() => uuidv7()),
    ticketId: text("ticket_id").notNull().references(() => kitchenQueueTickets.id, { onDelete: "cascade" }),
    name: text("name").notNull(),
    qty: integer("qty").notNull().default(1),
    spiceLevel: text("spice_level").notNull().default(""),
    toppings: text("toppings").notNull().default("[]"),
    // JSON array stored as text
    note: text("note").notNull().default(""),
    isDone: boolean("is_done").notNull().default(false),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow()
  },
  (table) => [
    index("idx_kq_items_ticket_id").on(table.ticketId)
  ]
);
const customersRelations = relations(customers, ({ one }) => ({
  tier: one(loyaltyTiers, {
    fields: [customers.tierId],
    references: [loyaltyTiers.id]
  })
}));
const loyaltyTiersRelations = relations(loyaltyTiers, ({ many }) => ({
  customers: many(customers)
}));
const menuItemsRelations = relations(menuItems, ({ many }) => ({
  recipeItems: many(recipeItems),
  orderItems: many(orderItems)
}));
const ingredientsRelations = relations(ingredients, ({ many }) => ({
  recipeItems: many(recipeItems),
  stockOpnames: many(stockOpnames)
}));
const recipeItemsRelations = relations(recipeItems, ({ one }) => ({
  menuItem: one(menuItems, {
    fields: [recipeItems.menuItemId],
    references: [menuItems.id]
  }),
  ingredient: one(ingredients, {
    fields: [recipeItems.ingredientId],
    references: [ingredients.id]
  })
}));
const ordersRelations = relations(orders, ({ one, many }) => ({
  cashier: one(users, {
    fields: [orders.cashierId],
    references: [users.id]
  }),
  customer: one(customers, {
    fields: [orders.customerId],
    references: [customers.id]
  }),
  items: many(orderItems)
}));
const orderItemsRelations = relations(orderItems, ({ one }) => ({
  order: one(orders, {
    fields: [orderItems.orderId],
    references: [orders.id]
  }),
  menuItem: one(menuItems, {
    fields: [orderItems.menuItemId],
    references: [menuItems.id]
  })
}));
const stockOpnamesRelations = relations(stockOpnames, ({ one }) => ({
  ingredient: one(ingredients, {
    fields: [stockOpnames.ingredientId],
    references: [ingredients.id]
  }),
  adjustedByUser: one(users, {
    fields: [stockOpnames.adjustedByUserId],
    references: [users.id]
  })
}));
const cashflowsRelations = relations(cashflows, ({ one }) => ({
  cashier: one(users, {
    fields: [cashflows.cashierId],
    references: [users.id]
  })
}));
const masterShiftsRelations = relations(masterShifts, ({ many }) => ({
  rosterEntries: many(weeklyRoster)
}));
const weeklyRosterRelations = relations(weeklyRoster, ({ one }) => ({
  shift: one(masterShifts, {
    fields: [weeklyRoster.shiftId],
    references: [masterShifts.id]
  }),
  user: one(users, {
    fields: [weeklyRoster.userId],
    references: [users.id]
  })
}));
const kitchenQueueTicketsRelations = relations(kitchenQueueTickets, ({ many }) => ({
  items: many(kitchenQueueItems)
}));
const kitchenQueueItemsRelations = relations(kitchenQueueItems, ({ one }) => ({
  ticket: one(kitchenQueueTickets, {
    fields: [kitchenQueueItems.ticketId],
    references: [kitchenQueueTickets.id]
  })
}));
const schema = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  cashflows,
  cashflowsRelations,
  customers,
  customersRelations,
  ingredients,
  ingredientsRelations,
  kitchenQueueItems,
  kitchenQueueItemsRelations,
  kitchenQueueTickets,
  kitchenQueueTicketsRelations,
  loyaltyTiers,
  loyaltyTiersRelations,
  masterShifts,
  masterShiftsRelations,
  menuItems,
  menuItemsRelations,
  orderItems,
  orderItemsRelations,
  orders,
  ordersRelations,
  recipeItems,
  recipeItemsRelations,
  stockOpnames,
  stockOpnamesRelations,
  storeProfiles,
  users,
  weeklyRoster,
  weeklyRosterRelations
}, Symbol.toStringTag, { value: "Module" }));
const connectionString = process.env.DATABASE_URL || "postgresql://postgres:postgres@localhost:5432/warmindopos";
const maxConnections = parseInt(process.env.DATABASE_MAX_CONNECTIONS || "10", 10);
const globalForDb = globalThis;
const pgClient = globalForDb.postgresClient ?? postgres(connectionString, {
  max: maxConnections,
  idle_timeout: 20,
  connect_timeout: 10
});
if (process.env.NODE_ENV !== "production") {
  globalForDb.postgresClient = pgClient;
}
const db = drizzle(pgClient, { schema });

export { customers as a, kitchenQueueTickets as b, cashflows as c, db as d, orderItems as e, masterShifts as f, storeProfiles as g, ingredients as i, kitchenQueueItems as k, loyaltyTiers as l, menuItems as m, orders as o, recipeItems as r, stockOpnames as s, users as u, weeklyRoster as w };
//# sourceMappingURL=postgres-client-DciuZ7dA.js.map
