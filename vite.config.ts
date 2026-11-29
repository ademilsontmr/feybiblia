import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import fs from "fs";
import zlib from "zlib";
import type { Plugin } from "vite";
import { componentTagger } from "lovable-tagger";

/** Dev only: serve /bible-data/rv1909/<book>/<chapter>.json from data/rv1909-bible-chapters.json.gz (build emits real files). */
function devBibleData(): Plugin {
  let bible: Record<string, unknown> | null = null;
  return {
    name: "dev-bible-data",
    apply: "serve",
    configureServer(server) {
      server.middlewares.use("/bible-data/rv1909/", (req, res, next) => {
        const key = decodeURIComponent((req.url ?? "").replace(/^\//, "").replace(/\.json.*$/, ""));
        bible ??= JSON.parse(
          zlib.gunzipSync(fs.readFileSync(path.resolve(__dirname, "data/rv1909-bible-chapters.json.gz"))).toString("utf8")
        );
        const chapter = bible![key];
        if (!chapter) return next();
        res.setHeader("content-type", "application/json; charset=utf-8");
        res.end(JSON.stringify(chapter));
      });
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [react(), devBibleData(), mode === "development" && componentTagger()].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          react: ["react", "react-dom", "react-router-dom"],
        },
      },
    },
  },
}));
