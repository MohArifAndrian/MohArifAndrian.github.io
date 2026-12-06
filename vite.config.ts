import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: "/",
  server: {
    proxy: {
      "/api/hits": {
        target: "https://hits.sh",
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/hits/, ""),
      },
    },
  },
});
