import { e as escape_html, F as FILENAME } from './index.js-CqOAbHPq.js';
import { p as push_element, a as pop_element } from './dev-JjV5T70m.js';
import { p as page } from './index-CMZMoAaS.js';
import './client-Bdncrg2f.js';

Error[FILENAME] = "node_modules/@sveltejs/kit/src/runtime/components/svelte-5/error.svelte";
function Error($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      $$renderer2.push(`<h1>`);
      push_element($$renderer2, "h1", 7, 0);
      $$renderer2.push(`${escape_html(page.status)}</h1>`);
      pop_element();
      $$renderer2.push(` <p>`);
      push_element($$renderer2, "p", 8, 0);
      $$renderer2.push(`${escape_html(page.error?.message)}</p>`);
      pop_element();
    },
    Error
  );
}
Error.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};

export { Error as default };
//# sourceMappingURL=error.svelte-Bwhyf4cO.js.map
