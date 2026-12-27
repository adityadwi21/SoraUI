import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, type Plugin } from "vite";
import { getThemeInitScript } from "../../../packages/core/src/theme/index";

const fromRepo = (path: string) =>
  fileURLToPath(new URL(`../../../${path}`, import.meta.url));

/** Same as a real app: the theme script runs in <head>, before any module. */
const themeInitScript: Plugin = {
  name: "theme-init-script",
  transformIndexHtml: () => [
    { tag: "script", children: getThemeInitScript(), injectTo: "head-prepend" },
  ],
};

// Serves the component sources directly, so the tests need no build step.
export default defineConfig({
  root: fromRepo("tests/browser-compat/fixture"),
  cacheDir: fromRepo("node_modules/.vite-browser-compat"),
  plugins: [themeInitScript, tailwindcss()],
  esbuild: { jsx: "automatic" },
  resolve: {
    dedupe: ["react", "react-dom"],
    alias: [
      { find: /^@soraui\/hooks$/, replacement: fromRepo("packages/hooks/src") },
      { find: /^@soraui\/core$/, replacement: fromRepo("packages/core/src") },
      {
        find: /^@soraui\/react\/styles\.css$/,
        replacement: fromRepo("packages/react/src/all.css"),
      },
      {
        find: /^@soraui\/react\/html$/,
        replacement: fromRepo("packages/react/src/html.ts"),
      },
      { find: /^@soraui\/react$/, replacement: fromRepo("packages/react/src") },
    ],
  },
  // Found up front, so that vite does not reload the page during a test
  optimizeDeps: { include: ["react/jsx-dev-runtime", "react-dom/client"] },
  server: { port: 4178, strictPort: true },
});
