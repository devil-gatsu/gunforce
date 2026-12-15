import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ command }) => ({
  // GitHub Pages publishes this repository under /gunforce/; keep local dev at /.
  base: command === "build" ? "/gunforce/" : "/",
  plugins: [react()],
  optimizeDeps: {
    include: ["pixi.js", "pixi.js/unsafe-eval"]
  },
  server: {
    port: 3000,
    host: "0.0.0.0"
  }
}));
