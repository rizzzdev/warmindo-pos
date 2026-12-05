import { F as FILENAME } from "../../../../chunks/root.js";
import "clsx";
import { K as Kds_view } from "../../../../chunks/kds-view.js";
_page[FILENAME] = "src/routes/cooker/kds/+page.svelte";
function _page($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      Kds_view($$renderer2, { role: "cooker" });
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
