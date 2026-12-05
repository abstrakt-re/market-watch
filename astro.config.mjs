import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://abstraktre.com",
  base: "/market-watch",
  trailingSlash: "always",
  integrations: [
    react(),
    // Writes sitemap-index.xml, listing every page for search engines.
    sitemap({
      // Pairs each English page with its Chinese page under zh/, like the pages' hreflang links.
      i18n: { defaultLocale: "en", locales: { en: "en", zh: "zh-Hans" } },
      // A date page was last changed on its brief's date.
      serialize(item) {
        const date = item.url.match(/(\d{4}-\d{2}-\d{2})\/$/)?.[1];
        return date ? { ...item, lastmod: date } : item;
      },
    }),
  ],
});
