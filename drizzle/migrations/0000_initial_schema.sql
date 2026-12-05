-- ====================================================================
-- WarmindoPOS - Initial PostgreSQL Schema Migration
-- Time-sortable UUID v7, Soft Deletes, Strict Indexes & Foreign Keys
-- ====================================================================

-- 1. Users Table
CREATE TABLE IF NOT EXISTS "users" (
    "id" TEXT PRIMARY KEY,
    "username" TEXT NOT NULL,
    "full_name" TEXT NOT NULL,
    "pin_hash" TEXT NOT NULL,
    "role" TEXT NOT NULL,
    "current_shift" TEXT NOT NULL,
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
    "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
    "deleted_at" TIMESTAMP WITH TIME ZONE
);

CREATE UNIQUE INDEX IF NOT EXISTS "idx_users_username" ON "users" ("username");
CREATE INDEX IF NOT EXISTS "idx_users_role" ON "users" ("role");
CREATE INDEX IF NOT EXISTS "idx_users_deleted_at" ON "users" ("deleted_at");

-- 2. Loyalty Tiers Table
CREATE TABLE IF NOT EXISTS "loyalty_tiers" (
    "id" TEXT PRIMARY KEY,
    "name" TEXT NOT NULL,
    "icon_name" TEXT NOT NULL DEFAULT 'military_tech',
    "min_visits" INTEGER NOT NULL DEFAULT 0,
    "discount_percentage" INTEGER NOT NULL DEFAULT 0,
    "perk_description" TEXT NOT NULL,
    "badge_color" TEXT NOT NULL DEFAULT 'amber',
    "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
    "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
    "deleted_at" TIMESTAMP WITH TIME ZONE
);

CREATE INDEX IF NOT EXISTS "idx_loyalty_tiers_deleted_at" ON "loyalty_tiers" ("deleted_at");

-- 3. Customers Table
CREATE TABLE IF NOT EXISTS "customers" (
    "id" TEXT PRIMARY KEY,
    "name" TEXT NOT NULL,
    "phone_number" TEXT NOT NULL,
    "tier_id" TEXT NOT NULL REFERENCES "loyalty_tiers"("id") ON DELETE RESTRICT,
    "total_visits" INTEGER NOT NULL DEFAULT 0,
    "total_spent" INTEGER NOT NULL DEFAULT 0,
    "last_visit_at" TIMESTAMP WITH TIME ZONE,
    "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
    "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
    "deleted_at" TIMESTAMP WITH TIME ZONE
);

CREATE INDEX IF NOT EXISTS "idx_customers_phone" ON "customers" ("phone_number");
CREATE INDEX IF NOT EXISTS "idx_customers_tier_id" ON "customers" ("tier_id");
CREATE INDEX IF NOT EXISTS "idx_customers_deleted_at" ON "customers" ("deleted_at");

-- 4. Ingredients Table (Bahan Baku)
CREATE TABLE IF NOT EXISTS "ingredients" (
    "id" TEXT PRIMARY KEY,
    "name" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "unit" TEXT NOT NULL,
    "current_stock" REAL NOT NULL DEFAULT 0,
    "minimum_stock_threshold" REAL NOT NULL DEFAULT 0,
    "cost_per_unit" INTEGER NOT NULL DEFAULT 0,
    "status" TEXT NOT NULL DEFAULT 'safe',
    "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
    "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
    "deleted_at" TIMESTAMP WITH TIME ZONE
);

CREATE INDEX IF NOT EXISTS "idx_ingredients_category" ON "ingredients" ("category");
CREATE INDEX IF NOT EXISTS "idx_ingredients_status" ON "ingredients" ("status");
CREATE INDEX IF NOT EXISTS "idx_ingredients_deleted_at" ON "ingredients" ("deleted_at");

-- 5. Menu Items Table
CREATE TABLE IF NOT EXISTS "menu_items" (
    "id" TEXT PRIMARY KEY,
    "name" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "base_price" INTEGER NOT NULL,
    "estimated_cost" INTEGER NOT NULL DEFAULT 0,
    "is_available" BOOLEAN NOT NULL DEFAULT true,
    "image_url" TEXT,
    "description" TEXT,
    "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
    "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
    "deleted_at" TIMESTAMP WITH TIME ZONE
);

CREATE INDEX IF NOT EXISTS "idx_menu_items_category" ON "menu_items" ("category");
CREATE INDEX IF NOT EXISTS "idx_menu_items_available" ON "menu_items" ("is_available");
CREATE INDEX IF NOT EXISTS "idx_menu_items_deleted_at" ON "menu_items" ("deleted_at");

-- 6. Recipe Items (Bill of Materials) Table
CREATE TABLE IF NOT EXISTS "recipe_items" (
    "id" TEXT PRIMARY KEY,
    "menu_item_id" TEXT NOT NULL REFERENCES "menu_items"("id") ON DELETE CASCADE,
    "ingredient_id" TEXT NOT NULL REFERENCES "ingredients"("id") ON DELETE RESTRICT,
    "quantity_required" REAL NOT NULL,
    "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
    "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
    "deleted_at" TIMESTAMP WITH TIME ZONE
);

CREATE INDEX IF NOT EXISTS "idx_recipe_menu_ingredient" ON "recipe_items" ("menu_item_id", "ingredient_id");
CREATE INDEX IF NOT EXISTS "idx_recipe_items_deleted_at" ON "recipe_items" ("deleted_at");

-- 7. Orders Table
CREATE TABLE IF NOT EXISTS "orders" (
    "id" TEXT PRIMARY KEY,
    "invoice_number" TEXT NOT NULL,
    "cashier_id" TEXT NOT NULL REFERENCES "users"("id") ON DELETE RESTRICT,
    "cashier_name" TEXT NOT NULL,
    "shift" TEXT NOT NULL,
    "customer_id" TEXT REFERENCES "customers"("id") ON DELETE SET NULL,
    "customer_name" TEXT,
    "subtotal_amount" INTEGER NOT NULL,
    "discount_amount" INTEGER NOT NULL DEFAULT 0,
    "tax_amount" INTEGER NOT NULL DEFAULT 0,
    "total_amount" INTEGER NOT NULL,
    "paid_amount" INTEGER NOT NULL,
    "change_amount" INTEGER NOT NULL DEFAULT 0,
    "payment_method" TEXT NOT NULL,
    "order_notes" TEXT,
    "status" TEXT NOT NULL DEFAULT 'completed',
    "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
    "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
    "deleted_at" TIMESTAMP WITH TIME ZONE
);

CREATE UNIQUE INDEX IF NOT EXISTS "idx_orders_invoice" ON "orders" ("invoice_number");
CREATE INDEX IF NOT EXISTS "idx_orders_created_at" ON "orders" ("created_at");
CREATE INDEX IF NOT EXISTS "idx_orders_cashier" ON "orders" ("cashier_id");
CREATE INDEX IF NOT EXISTS "idx_orders_customer" ON "orders" ("customer_id");
CREATE INDEX IF NOT EXISTS "idx_orders_payment_method" ON "orders" ("payment_method");
CREATE INDEX IF NOT EXISTS "idx_orders_status" ON "orders" ("status");
CREATE INDEX IF NOT EXISTS "idx_orders_deleted_at" ON "orders" ("deleted_at");

-- 8. Order Items Table
CREATE TABLE IF NOT EXISTS "order_items" (
    "id" TEXT PRIMARY KEY,
    "order_id" TEXT NOT NULL REFERENCES "orders"("id") ON DELETE CASCADE,
    "menu_item_id" TEXT NOT NULL REFERENCES "menu_items"("id") ON DELETE RESTRICT,
    "menu_item_name" TEXT NOT NULL,
    "unit_price" INTEGER NOT NULL,
    "quantity" INTEGER NOT NULL,
    "subtotal" INTEGER NOT NULL,
    "notes" TEXT,
    "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
    "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
    "deleted_at" TIMESTAMP WITH TIME ZONE
);

CREATE INDEX IF NOT EXISTS "idx_order_items_order_id" ON "order_items" ("order_id");
CREATE INDEX IF NOT EXISTS "idx_order_items_menu_item_id" ON "order_items" ("menu_item_id");
CREATE INDEX IF NOT EXISTS "idx_order_items_deleted_at" ON "order_items" ("deleted_at");

-- 9. Stock Opnames Table
CREATE TABLE IF NOT EXISTS "stock_opnames" (
    "id" TEXT PRIMARY KEY,
    "ingredient_id" TEXT NOT NULL REFERENCES "ingredients"("id") ON DELETE RESTRICT,
    "ingredient_name" TEXT NOT NULL,
    "unit" TEXT NOT NULL,
    "system_stock" REAL NOT NULL,
    "physical_stock" REAL NOT NULL,
    "discrepancy_quantity" REAL NOT NULL,
    "reason" TEXT NOT NULL,
    "adjusted_by_user_id" TEXT NOT NULL REFERENCES "users"("id") ON DELETE RESTRICT,
    "adjusted_by_user_name" TEXT NOT NULL,
    "notes" TEXT,
    "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
    "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
    "deleted_at" TIMESTAMP WITH TIME ZONE
);

CREATE INDEX IF NOT EXISTS "idx_stock_opnames_ingredient" ON "stock_opnames" ("ingredient_id");
CREATE INDEX IF NOT EXISTS "idx_stock_opnames_created_at" ON "stock_opnames" ("created_at");
CREATE INDEX IF NOT EXISTS "idx_stock_opnames_reason" ON "stock_opnames" ("reason");
CREATE INDEX IF NOT EXISTS "idx_stock_opnames_deleted_at" ON "stock_opnames" ("deleted_at");

-- 10. Cashflows Table (Buku Kas)
CREATE TABLE IF NOT EXISTS "cashflows" (
    "id" TEXT PRIMARY KEY,
    "type" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "amount" INTEGER NOT NULL,
    "description" TEXT NOT NULL,
    "cashier_id" TEXT NOT NULL REFERENCES "users"("id") ON DELETE RESTRICT,
    "cashier_name" TEXT NOT NULL,
    "shift" TEXT NOT NULL,
    "reference_id" TEXT,
    "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
    "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
    "deleted_at" TIMESTAMP WITH TIME ZONE
);

CREATE INDEX IF NOT EXISTS "idx_cashflows_type" ON "cashflows" ("type");
CREATE INDEX IF NOT EXISTS "idx_cashflows_category" ON "cashflows" ("category");
CREATE INDEX IF NOT EXISTS "idx_cashflows_created_at" ON "cashflows" ("created_at");
CREATE INDEX IF NOT EXISTS "idx_cashflows_cashier" ON "cashflows" ("cashier_id");
CREATE INDEX IF NOT EXISTS "idx_cashflows_deleted_at" ON "cashflows" ("deleted_at");
