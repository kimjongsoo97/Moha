import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import svgr from "vite-plugin-svgr";
import { resolve } from "node:path";
import AutoImport from "unplugin-auto-import/vite";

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
    svgr({
      include: "**/*.svg?react",
    }),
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
