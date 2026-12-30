import path from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
    dedupe: ["react", "react-dom", "kalki-ui"],
  },
  optimizeDeps: {
    include: [
      "react",
      "react-dom",
      "react/jsx-runtime",
      "clsx",
      "lucide-react",
      "kalki-ui-flexible-layout > fast-equals",
      "kalki-ui-flexible-layout > prop-types",
      "kalki-ui-flexible-layout > react-draggable",
      "kalki-ui-flexible-layout > react-resizable",
    ],
  },
  server: {
    port: 5175,
    open: false,
  },
});
