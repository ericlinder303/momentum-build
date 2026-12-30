import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import fs from "fs";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [
    react(),
    {
      // The Gym Spark app is served as /app.html, so that "/" can differ by domain:
      // gymspark.app gets the app, momentumbuild.co gets public/site (see vercel.json).
      name: "app-html",
      apply: "build",
      closeBundle() {
        fs.renameSync(path.resolve(__dirname, "dist/index.html"), path.resolve(__dirname, "dist/app.html"));
      },
    },
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
