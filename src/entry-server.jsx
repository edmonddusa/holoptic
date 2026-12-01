// Build-time entry: renders one URL to HTML for scripts/prerender.mjs.
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { AppRoutes, PAGES } from "./App";
import { LANGUAGES, localize } from "./i18n/languages";
import { pageHead } from "./i18n/I18n";

export { PAGES, LANGUAGES, localize, pageHead };

export function render(url) {
  return renderToString(
    <StaticRouter location={url}>
      <AppRoutes />
    </StaticRouter>,
  );
}
