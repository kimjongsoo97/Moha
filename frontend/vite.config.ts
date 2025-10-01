import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import svgr from "vite-plugin-svgr";
import { resolve } from "node:path";
import AutoImport from "unplugin-auto-import/vite";
// import { VitePWA } from "vite-plugin-pwa";

const base = process.env.BASE_PATH || "/";
const isPreview = process.env.IS_PREVIEW ? true : false;
// https://vite.dev/config/
export default defineConfig({
  define: {
    __BASE_PATH__: JSON.stringify(base),
    __IS_PREVIEW__: JSON.stringify(isPreview),
  },
  plugins: [
    react(),
    svgr({ include: "**/*.svg?react" }),
    AutoImport({
      imports: [
        {
          react: [
            "useState",
            "useEffect",
            "useContext",
            "useReducer",
            "useCallback",
            "useMemo",
            "useRef",
            "useImperativeHandle",
            "useLayoutEffect",
            "useDebugValue",
            "useDeferredValue",
            "useId",
            "useInsertionEffect",
            "useSyncExternalStore",
            "useTransition",
            "startTransition",
            "lazy",
            "memo",
            "forwardRef",
            "createContext",
            "createElement",
            "cloneElement",
            "isValidElement",
          ],
        },
        {
          "react-router-dom": ["useNavigate", "useLocation", "useParams", "useSearchParams", "Link", "NavLink", "Navigate", "Outlet"],
        },
        // React i18n
        {
          "react-i18next": ["useTranslation", "Trans"],
        },
      ],
      dts: true,
    }),
    // VitePWA({
    //   registerType: "autoUpdate",
    //   injectRegister: "auto",
    //   includeAssets: ["icon.svg", "robots.txt"],
    //   manifest: {
    //     name: "MohaCinema",
    //     short_name: "MohaCinema",
    //     start_url: base,
    //     scope: base,
    //     display: "standalone",
    //     background_color: "#ffffff",
    //     theme_color: "#ffffff",
    //     icons: [],
    //   },
    //   workbox: {
    //     globPatterns: ["**/*.{js,css,html,woff2,avif,webp,png,jpg,svg}"],
    //     clientsClaim: true,
    //     skipWaiting: true,
    //     cleanupOutdatedCaches: true,
    //     navigateFallbackDenylist: [/^\/api\//, /^\/assets\//],
    //     runtimeCaching: [
    //       {
    //         urlPattern: /^https:\/\/image\.tmdb\.org\/t\/p\/.+/i,
    //         handler: "CacheFirst",
    //         options: {
    //           cacheName: "tmdb-images",
    //           expiration: { maxEntries: 200, maxAgeSeconds: 60 * 60 * 24 * 30 }, // 30일
    //         },
    //       },
    //       {
    //         urlPattern: ({ request, sameOrigin }) => sameOrigin && ["image", "font", "style"].includes(request.destination),
    //         handler: "CacheFirst",
    //         options: {
    //           cacheName: "static-assets",
    //           expiration: { maxEntries: 300, maxAgeSeconds: 60 * 60 * 24 * 365 },
    //         },
    //       },
    //       {
    //         urlPattern: ({ url }) => url.pathname.startsWith("/public/"),
    //         handler: "StaleWhileRevalidate",
    //         options: {
    //           cacheName: "api-public",
    //           expiration: { maxEntries: 200, maxAgeSeconds: 60 * 60 * 24 * 7 },
    //         },
    //       },
    //     ],
    //   },
    //   devOptions: { enabled: false },
    // }),
  ],
  base,
  build: {
    outDir: "out",
    target: "es2020",
    minify: "esbuild",
    cssMinify: true,
    sourcemap: false,
    cssCodeSplit: true,
    modulePreload: { polyfill: false },
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes("node_modules")) return;
          if (id.includes("react-router-dom")) return "router";
          if (id.match(/react(\/|\\)index|react-dom/)) return "react";
          if (id.includes("axios")) return "net";
          if (id.includes("html2canvas")) return "html2canvas";
          if (id.includes("html-to-image")) return "htmltoimage";
          if (id.includes("react-ga4")) return "analytics";
          return "vendor";
        },
      },
    },
  },
  resolve: {
    alias: {
      "@": resolve(__dirname, "./src"),
    },
    dedupe: ["react", "react-dom"],
  },
  esbuild: { drop: ["console", "debugger"] },
  server: {
    port: 3000,
    host: "0.0.0.0",
    //여기도 주석
    // proxy:{
    //   '/codes':{
    //     target:'${',
    //     changeOrigin:true,
    //   }
    // }
  },
});
