import { defineConfig } from "astro/config";
import react from "@astrojs/react";

export default defineConfig({
  site: "https://abstraktre.com",
  base: "/market-watch",
  trailingSlash: "always",
  integrations: [react()],
});