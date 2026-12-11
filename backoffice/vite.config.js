import { defineConfig } from "vite";

export default defineConfig({
  optimizeDeps: {
    exclude: ["ionicons"],
  },
  server: {
    proxy: {
      "/api": {
        target: "http://localhost:3001",
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, ""),
      },
    },
  },
});
