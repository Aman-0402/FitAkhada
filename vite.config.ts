import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig(({ command }) => ({
  // GitHub Pages serves the site under /FitAkhada/.
  base: command === "build" ? "/FitAkhada/" : "/",
  plugins: [react(), tailwindcss()],
  server: { port: 5185 },
}));
