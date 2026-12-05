import { p as prevent_snippet_stringification, F as FILENAME } from "../../../chunks/root.js";
import "clsx";
import { A as App_shell_layout } from "../../../chunks/app-shell-layout.js";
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
export {
  _layout as default
};
