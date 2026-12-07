import { defineConfig } from "astro/config";

import react from "@astrojs/react";

import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://marxchou.com",
  output: "static",

  vite: {
    resolve: {
      alias: {
        "@": "/src",
      },
    },

    plugins: [tailwindcss()],
  },

  integrations: [react()],
});