import { F as FILENAME } from "../../../../chunks/root.js";
import "clsx";
import { I as Inventory_view } from "../../../../chunks/inventory-view.js";
_page[FILENAME] = "src/routes/cooker/inventory/+page.svelte";
function _page($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      Inventory_view($$renderer2, { role: "cooker" });
    },
    _page
  );
}
_page.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};
export {
  _page as default
};
