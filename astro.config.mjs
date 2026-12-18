import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://samiashaikh.com",
  compressHTML: true,
  server: {
    host: "127.0.0.1",
    port: 4321,
  },
  vite: {
    plugins: [tailwindcss()],
    build: {
      // LightningCSS folds animation-timeline into the animation shorthand,
      // and Chrome then drops the whole declaration. esbuild leaves it alone.
      cssMinify: "esbuild",
    },
    server: {
      host: "127.0.0.1",
      port: 4321,
    },
  },
});
