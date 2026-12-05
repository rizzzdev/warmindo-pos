CREATE TABLE "kitchen_queue_items" (
	"id" text PRIMARY KEY NOT NULL,
	"ticket_id" text NOT NULL,
	"name" text NOT NULL,
	"qty" integer DEFAULT 1 NOT NULL,
	"spice_level" text DEFAULT '' NOT NULL,
	"toppings" text DEFAULT '[]' NOT NULL,
	"note" text DEFAULT '' NOT NULL,
	"is_done" boolean DEFAULT false NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "kitchen_queue_tickets" (
	"id" text PRIMARY KEY NOT NULL,
	"invoice" text NOT NULL,
	"customer_name" text NOT NULL,
	"order_time" text NOT NULL,
	"elapsed_minutes" integer DEFAULT 0 NOT NULL,
	"status" text DEFAULT 'waiting' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone
);
--> statement-breakpoint
CREATE TABLE "master_shifts" (
	"id" text PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"start_time" text NOT NULL,
	"end_time" text NOT NULL,
	"total_hours" text DEFAULT '8 Jam' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone
);
--> statement-breakpoint
CREATE TABLE "store_profiles" (
	"id" text PRIMARY KEY NOT NULL,
	"name" text DEFAULT 'Warmindo' NOT NULL,
	"address" text DEFAULT '' NOT NULL,
	"phone" text DEFAULT '' NOT NULL,
	"footer_message" text DEFAULT '' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "weekly_roster" (
	"id" text PRIMARY KEY NOT NULL,
	"shift_id" text NOT NULL,
	"day_of_week" text NOT NULL,
	"user_id" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "kitchen_queue_items" ADD CONSTRAINT "kitchen_queue_items_ticket_id_kitchen_queue_tickets_id_fk" FOREIGN KEY ("ticket_id") REFERENCES "public"."kitchen_queue_tickets"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "weekly_roster" ADD CONSTRAINT "weekly_roster_shift_id_master_shifts_id_fk" FOREIGN KEY ("shift_id") REFERENCES "public"."master_shifts"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "weekly_roster" ADD CONSTRAINT "weekly_roster_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "idx_kq_items_ticket_id" ON "kitchen_queue_items" USING btree ("ticket_id");--> statement-breakpoint
CREATE INDEX "idx_kq_tickets_status" ON "kitchen_queue_tickets" USING btree ("status");--> statement-breakpoint
CREATE INDEX "idx_kq_tickets_invoice" ON "kitchen_queue_tickets" USING btree ("invoice");--> statement-breakpoint
CREATE INDEX "idx_kq_tickets_deleted_at" ON "kitchen_queue_tickets" USING btree ("deleted_at");--> statement-breakpoint
CREATE INDEX "idx_master_shifts_deleted_at" ON "master_shifts" USING btree ("deleted_at");--> statement-breakpoint
CREATE INDEX "idx_weekly_roster_shift_day" ON "weekly_roster" USING btree ("shift_id","day_of_week");--> statement-breakpoint
CREATE INDEX "idx_weekly_roster_user" ON "weekly_roster" USING btree ("user_id");