// in dev, this makes Vite inject its client as this module's first dependency,
// so that global constant replacements are installed before any other module
// (including user hooks) evaluates. In build it's inert.
import.meta.hot;




export { matchers } from './matchers.js';

export const nodes = [
	() => import('./nodes/0'),
	() => import('./nodes/1'),
	() => import('./nodes/2'),
	() => import('./nodes/3'),
	() => import('./nodes/4'),
	() => import('./nodes/5'),
	() => import('./nodes/6'),
	() => import('./nodes/7'),
	() => import('./nodes/8'),
	() => import('./nodes/9'),
	() => import('./nodes/10'),
	() => import('./nodes/11'),
	() => import('./nodes/12'),
	() => import('./nodes/13'),
	() => import('./nodes/14'),
	() => import('./nodes/15'),
	() => import('./nodes/16'),
	() => import('./nodes/17'),
	() => import('./nodes/18'),
	() => import('./nodes/19'),
	() => import('./nodes/20'),
	() => import('./nodes/21'),
	() => import('./nodes/22'),
	() => import('./nodes/23'),
	() => import('./nodes/24'),
	() => import('./nodes/25'),
	() => import('./nodes/26')
];

export const server_loads = [];

export const dictionary = {
		"/": [5],
		"/cashier": [6,[2]],
		"/cashier/casheer": [7,[2]],
		"/cashier/customers-loyalty": [8,[2]],
		"/cashier/history": [9,[2]],
		"/cashier/pos": [10,[2]],
		"/cooker": [11,[3]],
		"/cooker/inventory": [12,[3]],
		"/cooker/kds": [13,[3]],
		"/login": [14],
		"/owner": [15,[4]],
		"/owner/audit-reports": [16,[4]],
		"/owner/casheer": [17,[4]],
		"/owner/cashflow": [18,[4]],
		"/owner/cashier-management": [19,[4]],
		"/owner/customers-loyalty": [20,[4]],
		"/owner/inventory": [21,[4]],
		"/owner/kds": [22,[4]],
		"/owner/menu-management": [23,[4]],
		"/owner/pos": [24,[4]],
		"/owner/shift-schedule": [25,[4]],
		"/owner/store-profile": [26,[4]]
	};

export const hooks = {
	handleError: (({ error }) => { console.error(error) }),
	
	reroute: (() => {}),
	transport: {}
};

export const decoders = Object.fromEntries(Object.entries(hooks.transport).map(([k, v]) => [k, v.decode]));
export const encoders = Object.fromEntries(Object.entries(hooks.transport).map(([k, v]) => [k, v.encode]));

export const hash = false;

export const decode = (type, value) => decoders[type](value);

export { default as root } from '../root.js';

export const get_error_template = () => import('../shared/error-template.js').then(m => m.default);