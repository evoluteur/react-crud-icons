import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// The demo is published on GitHub Pages from the repo's /docs folder.
// It uses the local library (react-crud-icons: "file:..").
export default defineConfig({
  base: "./",
  plugins: [react()],
  resolve: {
    // the linked library must use the demo's copy of React
    dedupe: ["react", "react-dom"],
  },
  build: {
    outDir: "../docs",
    emptyOutDir: true,
  },
});
