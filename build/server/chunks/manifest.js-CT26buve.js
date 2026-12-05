const manifest = (() => {
function __memo(fn) {
	let value;
	return () => value ??= (value = fn());
}

return {
	appDir: "_app",
	appPath: "_app",
	assets: new Set([]),
	mimeTypes: {},
	_: {
		client: {start:"_app/immutable/entry/start.lSx_AWPz.js",app:"_app/immutable/entry/app.9WZJGLgT.js",imports:["_app/immutable/entry/start.lSx_AWPz.js","_app/immutable/chunks/BAqugUjj.js","_app/immutable/chunks/DqA2nQ2h.js","_app/immutable/entry/app.9WZJGLgT.js","_app/immutable/chunks/DqA2nQ2h.js","_app/immutable/chunks/BB7fw_7K.js","_app/immutable/chunks/yN9_R_Da.js","_app/immutable/chunks/u5b5JhIU.js","_app/immutable/chunks/DoH5N-fu.js","_app/immutable/chunks/AXx2vkk8.js"],stylesheets:[],fonts:[],uses_env_dynamic_public:false},
		nodes: [
			__memo(() => import('./0-BK-3SK9c.js')),
			__memo(() => import('./1-Bhtlz9cW.js')),
			__memo(() => import('./2-DCBO5vL-.js')),
			__memo(() => import('./3-DANrJnsF.js')),
			__memo(() => import('./4-CWpSrb2A.js')),
			__memo(() => import('./5-XKlnVvTI.js')),
			__memo(() => import('./6-BB0sDR7-.js')),
			__memo(() => import('./7-CBYC1_V0.js')),
			__memo(() => import('./8-BTkYGtuH.js')),
			__memo(() => import('./9-DWLs5QsM.js')),
			__memo(() => import('./10-aQ4_nZRY.js')),
			__memo(() => import('./11-D9A60EVo.js')),
			__memo(() => import('./12-CK6U60K2.js')),
			__memo(() => import('./13-DPuYZxJ3.js')),
			__memo(() => import('./14-DEdHggH9.js')),
			__memo(() => import('./15-B4-mIu7p.js')),
			__memo(() => import('./16-DwRoE3ZU.js')),
			__memo(() => import('./17-DYwq9iGr.js')),
			__memo(() => import('./18-wU_8vN72.js')),
			__memo(() => import('./19-CuGbxJeX.js')),
			__memo(() => import('./20-DquYlIfb.js')),
			__memo(() => import('./21-Be5UYsjf.js')),
			__memo(() => import('./22-DJrWZh4G.js')),
			__memo(() => import('./23-CfYTIIQ0.js')),
			__memo(() => import('./24-C7YntFrr.js')),
			__memo(() => import('./25-BW085qQ4.js')),
			__memo(() => import('./26-Tac2rzh0.js'))
		],
		remotes: {
			
		},
		routes: [
			{
				id: "/",
				pattern: /^\/$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 5 },
				endpoint: null
			},
			{
				id: "/api/auth/login",
				pattern: /^\/api\/auth\/login\/?$/,
				params: [],
				page: null,
				endpoint: __memo(() => import('./_server.ts-kPGi9Jdh.js'))
			},
			{
				id: "/api/auth/logout",
				pattern: /^\/api\/auth\/logout\/?$/,
				params: [],
				page: null,
				endpoint: __memo(() => import('./_server.ts-DOgC5zuL.js'))
			},
			{
				id: "/api/auth/me",
				pattern: /^\/api\/auth\/me\/?$/,
				params: [],
				page: null,
				endpoint: __memo(() => import('./_server.ts-CX0U4mHi.js'))
			},
			{
				id: "/api/cashflows",
				pattern: /^\/api\/cashflows\/?$/,
				params: [],
				page: null,
				endpoint: __memo(() => import('./_server.ts-Dygyr4kU.js'))
			},
			{
				id: "/api/cashflows/summary",
				pattern: /^\/api\/cashflows\/summary\/?$/,
				params: [],
				page: null,
				endpoint: __memo(() => import('./_server.ts-KoiSxbNr.js'))
			},
			{
				id: "/api/customers",
				pattern: /^\/api\/customers\/?$/,
				params: [],
				page: null,
				endpoint: __memo(() => import('./_server.ts-BzdsJMmf.js'))
			},
			{
				id: "/api/ingredients",
				pattern: /^\/api\/ingredients\/?$/,
				params: [],
				page: null,
				endpoint: __memo(() => import('./_server.ts-upsKDYoW.js'))
			},
			{
				id: "/api/ingredients/[id]",
				pattern: /^\/api\/ingredients\/([^/]+?)\/?$/,
				params: [{"name":"id","optional":false,"rest":false,"chained":false}],
				page: null,
				endpoint: __memo(() => import('./_server.ts-DZwMszRb.js'))
			},
			{
				id: "/api/kds",
				pattern: /^\/api\/kds\/?$/,
				params: [],
				page: null,
				endpoint: __memo(() => import('./_server.ts-Cj2Y4X8o.js'))
			},
			{
				id: "/api/kds/[id]",
				pattern: /^\/api\/kds\/([^/]+?)\/?$/,
				params: [{"name":"id","optional":false,"rest":false,"chained":false}],
				page: null,
				endpoint: __memo(() => import('./_server.ts-DTRzWKly.js'))
			},
			{
				id: "/api/menu-items",
				pattern: /^\/api\/menu-items\/?$/,
				params: [],
				page: null,
				endpoint: __memo(() => import('./_server.ts-RkWgDydO.js'))
			},
			{
				id: "/api/menu-items/[id]",
				pattern: /^\/api\/menu-items\/([^/]+?)\/?$/,
				params: [{"name":"id","optional":false,"rest":false,"chained":false}],
				page: null,
				endpoint: __memo(() => import('./_server.ts-DxumAsh2.js'))
			},
			{
				id: "/api/orders",
				pattern: /^\/api\/orders\/?$/,
				params: [],
				page: null,
				endpoint: __memo(() => import('./_server.ts-ujKZrm7U.js'))
			},
			{
				id: "/api/orders/summary",
				pattern: /^\/api\/orders\/summary\/?$/,
				params: [],
				page: null,
				endpoint: __memo(() => import('./_server.ts-B7od8sF9.js'))
			},
			{
				id: "/api/shifts",
				pattern: /^\/api\/shifts\/?$/,
				params: [],
				page: null,
				endpoint: __memo(() => import('./_server.ts-DvyZGPPH.js'))
			},
			{
				id: "/api/shifts/[id]",
				pattern: /^\/api\/shifts\/([^/]+?)\/?$/,
				params: [{"name":"id","optional":false,"rest":false,"chained":false}],
				page: null,
				endpoint: __memo(() => import('./_server.ts-Cem5xTJ_.js'))
			},
			{
				id: "/api/stock-opnames",
				pattern: /^\/api\/stock-opnames\/?$/,
				params: [],
				page: null,
				endpoint: __memo(() => import('./_server.ts-t0BfEhsY.js'))
			},
			{
				id: "/api/store-profile",
				pattern: /^\/api\/store-profile\/?$/,
				params: [],
				page: null,
				endpoint: __memo(() => import('./_server.ts-Y35teWN1.js'))
			},
			{
				id: "/api/users",
				pattern: /^\/api\/users\/?$/,
				params: [],
				page: null,
				endpoint: __memo(() => import('./_server.ts-u6qdk7MC.js'))
			},
			{
				id: "/api/users/[id]",
				pattern: /^\/api\/users\/([^/]+?)\/?$/,
				params: [{"name":"id","optional":false,"rest":false,"chained":false}],
				page: null,
				endpoint: __memo(() => import('./_server.ts-CC8ilqwj.js'))
			},
			{
				id: "/cashier",
				pattern: /^\/cashier\/?$/,
				params: [],
				page: { layouts: [0,2,], errors: [1,,], leaf: 6 },
				endpoint: null
			},
			{
				id: "/cashier/casheer",
				pattern: /^\/cashier\/casheer\/?$/,
				params: [],
				page: { layouts: [0,2,], errors: [1,,], leaf: 7 },
				endpoint: null
			},
			{
				id: "/cashier/customers-loyalty",
				pattern: /^\/cashier\/customers-loyalty\/?$/,
				params: [],
				page: { layouts: [0,2,], errors: [1,,], leaf: 8 },
				endpoint: null
			},
			{
				id: "/cashier/history",
				pattern: /^\/cashier\/history\/?$/,
				params: [],
				page: { layouts: [0,2,], errors: [1,,], leaf: 9 },
				endpoint: null
			},
			{
				id: "/cashier/pos",
				pattern: /^\/cashier\/pos\/?$/,
				params: [],
				page: { layouts: [0,2,], errors: [1,,], leaf: 10 },
				endpoint: null
			},
			{
				id: "/cooker",
				pattern: /^\/cooker\/?$/,
				params: [],
				page: { layouts: [0,3,], errors: [1,,], leaf: 11 },
				endpoint: null
			},
			{
				id: "/cooker/inventory",
				pattern: /^\/cooker\/inventory\/?$/,
				params: [],
				page: { layouts: [0,3,], errors: [1,,], leaf: 12 },
				endpoint: null
			},
			{
				id: "/cooker/kds",
				pattern: /^\/cooker\/kds\/?$/,
				params: [],
				page: { layouts: [0,3,], errors: [1,,], leaf: 13 },
				endpoint: null
			},
			{
				id: "/login",
				pattern: /^\/login\/?$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 14 },
				endpoint: null
			},
			{
				id: "/owner",
				pattern: /^\/owner\/?$/,
				params: [],
				page: { layouts: [0,4,], errors: [1,,], leaf: 15 },
				endpoint: null
			},
			{
				id: "/owner/audit-reports",
				pattern: /^\/owner\/audit-reports\/?$/,
				params: [],
				page: { layouts: [0,4,], errors: [1,,], leaf: 16 },
				endpoint: null
			},
			{
				id: "/owner/casheer",
				pattern: /^\/owner\/casheer\/?$/,
				params: [],
				page: { layouts: [0,4,], errors: [1,,], leaf: 17 },
				endpoint: null
			},
			{
				id: "/owner/cashflow",
				pattern: /^\/owner\/cashflow\/?$/,
				params: [],
				page: { layouts: [0,4,], errors: [1,,], leaf: 18 },
				endpoint: null
			},
			{
				id: "/owner/cashier-management",
				pattern: /^\/owner\/cashier-management\/?$/,
				params: [],
				page: { layouts: [0,4,], errors: [1,,], leaf: 19 },
				endpoint: null
			},
			{
				id: "/owner/customers-loyalty",
				pattern: /^\/owner\/customers-loyalty\/?$/,
				params: [],
				page: { layouts: [0,4,], errors: [1,,], leaf: 20 },
				endpoint: null
			},
			{
				id: "/owner/inventory",
				pattern: /^\/owner\/inventory\/?$/,
				params: [],
				page: { layouts: [0,4,], errors: [1,,], leaf: 21 },
				endpoint: null
			},
			{
				id: "/owner/kds",
				pattern: /^\/owner\/kds\/?$/,
				params: [],
				page: { layouts: [0,4,], errors: [1,,], leaf: 22 },
				endpoint: null
			},
			{
				id: "/owner/menu-management",
				pattern: /^\/owner\/menu-management\/?$/,
				params: [],
				page: { layouts: [0,4,], errors: [1,,], leaf: 23 },
				endpoint: null
			},
			{
				id: "/owner/pos",
				pattern: /^\/owner\/pos\/?$/,
				params: [],
				page: { layouts: [0,4,], errors: [1,,], leaf: 24 },
				endpoint: null
			},
			{
				id: "/owner/shift-schedule",
				pattern: /^\/owner\/shift-schedule\/?$/,
				params: [],
				page: { layouts: [0,4,], errors: [1,,], leaf: 25 },
				endpoint: null
			},
			{
				id: "/owner/store-profile",
				pattern: /^\/owner\/store-profile\/?$/,
				params: [],
				page: { layouts: [0,4,], errors: [1,,], leaf: 26 },
				endpoint: null
			}
		],
		prerendered_routes: new Set([]),
		matchers: async () => {
			
			return {  };
		},
		server_assets: {}
	}
}
})();

export { manifest as m };
//# sourceMappingURL=manifest.js-CT26buve.js.map
