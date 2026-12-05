import { p as prevent_snippet_stringification, F as FILENAME } from './index.js-CqOAbHPq.js';
import { A as App_shell_layout } from './app-shell-layout-Dox1CvZg.js';
import './dev-JjV5T70m.js';
import './client-Bdncrg2f.js';
import './index-CMZMoAaS.js';
import './icon-BayBWF83.js';
import './pos-db.svelte-Bd6WnviW.js';
import 'uuidv7';
import './ingredient.domain-BqtC3Vp8.js';
import './auth.store.svelte-BrWShx9m.js';

_layout[FILENAME] = "src/routes/cashier/+layout.svelte";
function _layout($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let { children } = $$props;
      App_shell_layout($$renderer2, {
        role: "cashier",
        children: prevent_snippet_stringification(($$renderer3) => {
          if (children) {
            $$renderer3.push("<!--[0-->");
            children($$renderer3);
            $$renderer3.push(`<!---->`);
          } else {
            $$renderer3.push("<!--[-1-->");
          }
          $$renderer3.push(`<!--]-->`);
        })
      });
    },
    _layout
  );
}
_layout.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};

export { _layout as default };
//# sourceMappingURL=_layout.svelte-CwkwiXa9.js.map
