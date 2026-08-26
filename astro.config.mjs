// @ts-check
// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
// import cloudflare from "@astrojs/cloudflare";

// https://astro.build/config
export default defineConfig({
  // output: "server",
  // adapter: cloudflare(),
  prefetch: true,

  vite: {
    plugins: [tailwindcss()],
  },

  integrations: [mdx(), sitemap()],
});