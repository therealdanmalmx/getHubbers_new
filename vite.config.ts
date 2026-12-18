import react from "@vitejs/plugin-react";
import Icons from "unplugin-icons/vite";
import { defineConfig, loadEnv } from "vite";
import svgLoader from "vite-plugin-svgr";

export default defineConfig(({ mode }) => {
  // "" loads every variable, not just those starting with VITE_
  const env = loadEnv(mode, process.cwd(), "");

  return {
    plugins: [
      react(),
      svgLoader({
        svgrOptions: {
          icon: true,
        },
      }),
      Icons({
        jsx: "react",
        compiler: "jsx",
      }),
    ],
    build: {
      rollupOptions: {
        output: {
          manualChunks: {
            vendor: ["react", "react-dom", "react-router-dom"],
            i18n: ["i18next", "react-i18next"],
          },
        },
      },
    },
    server: {
      proxy: {
        "/api/github": {
          target: "https://api.github.com",
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/api\/github/, ""),
          headers: {
            Authorization: `Bearer ${env.GITHUB_TOKEN}`,
            Accept: "application/vnd.github+json",
          },
        },
      },
    },
  };
});
