import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";
import { viteSingleFile } from "vite-plugin-singlefile";

export default defineConfig(({ mode }) => ({
  base: mode === "standalone" ? "./" : "/",
  plugins: [
    react(),
    tailwindcss(),
    ...(mode === "standalone" ? [viteSingleFile()] : []),
  ],
  build: { outDir: mode === "standalone" ? "dist/standalone" : "dist" },
}));
