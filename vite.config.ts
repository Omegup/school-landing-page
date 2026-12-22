import react from "@vitejs/plugin-react";
import tailwind from "tailwindcss";
import { defineConfig } from "vite";
import { imagetools } from "vite-imagetools";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), imagetools()],
  base: "./",
  css: {
    postcss: {
      plugins: [tailwind()],
    },
  },
});
