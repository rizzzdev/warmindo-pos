import { a as attr_class, e as escape_html, F as FILENAME, h as stringify } from "./root.js";
import { p as push_element, a as pop_element } from "./dev.js";
Icon[FILENAME] = "src/lib/components/atoms/icon.svelte";
function Icon($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let { name, fill = false, class: className = "", size = "" } = $$props;
      $$renderer2.push(`<span${attr_class(`material-symbols-outlined ${fill ? "fill" : ""} ${stringify(size)} ${stringify(className)}`)} aria-hidden="true">`);
      push_element($$renderer2, "span", 12, 0);
      $$renderer2.push(`${escape_html(name)}</span>`);
      pop_element();
    },
    Icon
  );
}
Icon.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};
export {
  Icon as I
};
