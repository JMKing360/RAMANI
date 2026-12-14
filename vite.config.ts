import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import { viteSingleFile } from "vite-plugin-singlefile";

// One self-contained HTML file: no network calls at runtime, fonts inlined.
export default defineConfig({
  root: "ui",
  plugins: [react(), viteSingleFile()],
  build: { outDir: "../dist", emptyOutDir: true, assetsInlineLimit: 100000000 },
  test: { root: ".", include: ["tests/**/*.test.ts"] },
});
