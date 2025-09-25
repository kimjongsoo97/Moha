import { BrowserRouter } from "react-router-dom";
import { AppRoutes } from "./router";
import type React from "react";
import { useGoogleAnalytics } from "./hooks/useGoogleAnalytics";
import { ConfirmProvider } from "./components/common/ConfirmContext";
import { useEffect } from "react";
import { useUserStore } from "@/stores/userStore";


const LayoutWithAnalytics = ({ children }: { children: React.ReactNode }) => {
  useGoogleAnalytics();
  return <>{children}</>;
};


function useAuthRevalidateOnFocus() {
  const bootstrapAuth = useUserStore((s) => s.bootstrapAuth);
  useEffect(() => {
    let t: number | null = null;
    const debounce = (fn: () => void, ms = 200) => {
      if (t) window.clearTimeout(t);
      t = window.setTimeout(fn, ms);
    };
    const onFocus = () => debounce(() => bootstrapAuth());
    const onVis = () => document.visibilityState === "visible" && onFocus();
    const onPageShow = (e: PageTransitionEvent) => e.persisted && onFocus();

    window.addEventListener("focus", onFocus);
    document.addEventListener("visibilitychange", onVis);
    window.addEventListener("pageshow", onPageShow as any);

    return () => {
      window.removeEventListener("focus", onFocus);
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("pageshow", onPageShow as any);
      if (t) window.clearTimeout(t);
    };
  }, [bootstrapAuth]);
}


function App() {
  const bootstrapAuth = useUserStore((s) => s.bootstrapAuth);

  // ★ 앱 첫 진입 시 1회 서버 재검증
  useEffect(() => {
    bootstrapAuth();
  }, [bootstrapAuth]);

  // ★ 포커스/복귀 때마다 재검증
  useAuthRevalidateOnFocus();

  return (
    <div className="mx-auto bg-gray-50">
      <BrowserRouter basename={__BASE_PATH__}>
        <LayoutWithAnalytics>
          <ConfirmProvider>
            <div className="min-h-screen">
              <AppRoutes />
            </div>
          </ConfirmProvider>
        </LayoutWithAnalytics>
      </BrowserRouter>
    </div>
  );
}

export default App;
