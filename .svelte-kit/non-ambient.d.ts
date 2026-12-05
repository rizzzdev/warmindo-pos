
// this file is generated — do not edit it


declare module "svelte/elements" {
	export interface HTMLAttributes<T> {
		'data-sveltekit-keepfocus'?: true | '' | 'off' | undefined | null;
		'data-sveltekit-noscroll'?: true | '' | 'off' | undefined | null;
		'data-sveltekit-preload-code'?:
			| true
			| ''
			| 'eager'
			| 'viewport'
			| 'hover'
			| 'tap'
			| 'off'
			| undefined
			| null;
		'data-sveltekit-preload-data'?: true | '' | 'hover' | 'tap' | 'off' | undefined | null;
		'data-sveltekit-reload'?: true | '' | 'off' | undefined | null;
		'data-sveltekit-replacestate'?: true | '' | 'off' | undefined | null;
	}
}

export {};


declare module "$app/types" {
	type MatcherParam<M> = M extends (param : string) => param is (infer U extends string) ? U : string;

	export interface AppTypes {
		RouteId(): "/" | "/api" | "/api/auth" | "/api/auth/login" | "/api/auth/logout" | "/api/auth/me" | "/api/cashflows" | "/api/cashflows/summary" | "/api/customers" | "/api/ingredients" | "/api/ingredients/[id]" | "/api/kds" | "/api/kds/[id]" | "/api/menu-items" | "/api/menu-items/[id]" | "/api/orders" | "/api/orders/summary" | "/api/shifts" | "/api/shifts/[id]" | "/api/stock-opnames" | "/api/store-profile" | "/api/users" | "/api/users/[id]" | "/cashier" | "/cashier/casheer" | "/cashier/customers-loyalty" | "/cashier/history" | "/cashier/pos" | "/cooker" | "/cooker/inventory" | "/cooker/kds" | "/login" | "/owner" | "/owner/audit-reports" | "/owner/casheer" | "/owner/cashflow" | "/owner/cashier-management" | "/owner/customers-loyalty" | "/owner/inventory" | "/owner/kds" | "/owner/menu-management" | "/owner/pos" | "/owner/shift-schedule" | "/owner/store-profile";
		RouteParams(): {
			"/api/ingredients/[id]": { id: string };
			"/api/kds/[id]": { id: string };
			"/api/menu-items/[id]": { id: string };
			"/api/shifts/[id]": { id: string };
			"/api/users/[id]": { id: string }
		};
		LayoutParams(): {
			"/": { id?: string | undefined };
			"/api": { id?: string | undefined };
			"/api/auth": Record<string, never>;
			"/api/auth/login": Record<string, never>;
			"/api/auth/logout": Record<string, never>;
			"/api/auth/me": Record<string, never>;
			"/api/cashflows": Record<string, never>;
			"/api/cashflows/summary": Record<string, never>;
			"/api/customers": Record<string, never>;
			"/api/ingredients": { id?: string | undefined };
			"/api/ingredients/[id]": { id: string };
			"/api/kds": { id?: string | undefined };
			"/api/kds/[id]": { id: string };
			"/api/menu-items": { id?: string | undefined };
			"/api/menu-items/[id]": { id: string };
			"/api/orders": Record<string, never>;
			"/api/orders/summary": Record<string, never>;
			"/api/shifts": { id?: string | undefined };
			"/api/shifts/[id]": { id: string };
			"/api/stock-opnames": Record<string, never>;
			"/api/store-profile": Record<string, never>;
			"/api/users": { id?: string | undefined };
			"/api/users/[id]": { id: string };
			"/cashier": Record<string, never>;
			"/cashier/casheer": Record<string, never>;
			"/cashier/customers-loyalty": Record<string, never>;
			"/cashier/history": Record<string, never>;
			"/cashier/pos": Record<string, never>;
			"/cooker": Record<string, never>;
			"/cooker/inventory": Record<string, never>;
			"/cooker/kds": Record<string, never>;
			"/login": Record<string, never>;
			"/owner": Record<string, never>;
			"/owner/audit-reports": Record<string, never>;
			"/owner/casheer": Record<string, never>;
			"/owner/cashflow": Record<string, never>;
			"/owner/cashier-management": Record<string, never>;
			"/owner/customers-loyalty": Record<string, never>;
			"/owner/inventory": Record<string, never>;
			"/owner/kds": Record<string, never>;
			"/owner/menu-management": Record<string, never>;
			"/owner/pos": Record<string, never>;
			"/owner/shift-schedule": Record<string, never>;
			"/owner/store-profile": Record<string, never>
		};
		Pathname(): "/" | "/api/auth/login" | "/api/auth/logout" | "/api/auth/me" | "/api/cashflows" | "/api/cashflows/summary" | "/api/customers" | "/api/ingredients" | `/api/ingredients/${string}` & {} | "/api/kds" | `/api/kds/${string}` & {} | "/api/menu-items" | `/api/menu-items/${string}` & {} | "/api/orders" | "/api/orders/summary" | "/api/shifts" | `/api/shifts/${string}` & {} | "/api/stock-opnames" | "/api/store-profile" | "/api/users" | `/api/users/${string}` & {} | "/cashier" | "/cashier/casheer" | "/cashier/customers-loyalty" | "/cashier/history" | "/cashier/pos" | "/cooker" | "/cooker/inventory" | "/cooker/kds" | "/login" | "/owner" | "/owner/audit-reports" | "/owner/casheer" | "/owner/cashflow" | "/owner/cashier-management" | "/owner/customers-loyalty" | "/owner/inventory" | "/owner/kds" | "/owner/menu-management" | "/owner/pos" | "/owner/shift-schedule" | "/owner/store-profile";
		ResolvedPathname(): `${"" | `/${string}`}${ReturnType<AppTypes['Pathname']>}`;
		Asset(): string & {};
	}
}