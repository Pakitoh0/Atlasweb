import { defineConfig } from "vite";

export default defineConfig({
  root: "src",
  base: "./",
  publicDir: "public",
  oxc: { jsx: { runtime: "automatic" } },
  build: {
    outDir: "../dist",
    emptyOutDir: true,
    // El código fuente está en el repositorio y las fuentes no deben ir dentro del CSS
    assetsInlineLimit: 0,
    modulePreload: { polyfill: false },
    rollupOptions: { input: ["src/index.html", "src/404.html"] },
  },
});
