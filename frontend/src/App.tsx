// App.tsx
import type React from "react";
import { useEffect, useRef } from "react";
import { BrowserRouter } from "react-router-dom";
import { AppRoutes } from "./router";
import { useGoogleAnalytics } from "./hooks/useGoogleAnalytics";
import { ConfirmProvider } from "./components/common/ConfirmContext";
import { useUserStore } from "@/stores/userStore";

const LayoutWithAnalytics = ({ children }: { children: React.ReactNode }) => {
  useGoogleAnalytics();
  return <>{children}</>;
};

/** 탭이 다시 활성화되거나 BFCache로 복귀할 때 재검증 */
function useAuthRevalidateOnFocus() {
  const bootstrapAuth = useUserStore((s) => s.bootstrapAuth);
  const user = useUserStore((s) => s.user);
  const isLogin = useUserStore((s) => s.isLogin);
  const inFlight = useUserStore((s) => s._inFlight);
  const isReady = useUserStore((s) => s.isReady);

  useEffect(() => {
    let t: number | null = null;
    const debounce = (fn: () => void, ms = 200) => {
      if (t) window.clearTimeout(t);
      t = window.setTimeout(fn, ms);
    };

    const onFocus = () =>
      debounce(() => {
        if (!isReady || inFlight) return;
        if (isLogin || user) bootstrapAuth();
      });

    const onVisibility = () => {
      if (document.visibilityState === "visible") onFocus();
    };
    const onPageShow = (e: PageTransitionEvent) => {
      // BFCache 복귀일 때만
      if ((e as any).persisted) onFocus();
    };

    window.addEventListener("focus", onFocus);
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("pageshow", onPageShow as any);

    return () => {
      window.removeEventListener("focus", onFocus);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pageshow", onPageShow as any);
      if (t) window.clearTimeout(t);
    };
  }, [bootstrapAuth, isLogin, user, inFlight, isReady]);
}

function App() {
  const bootstrapAuth = useUserStore((s) => s.bootstrapAuth);
  const user = useUserStore((s) => s.user);
  const isLogin = useUserStore((s) => s.isLogin);
  const inFlight = useUserStore((s) => s._inFlight);
  const bootOnce = useRef(false);

  // ★ 앱 첫 진입 시 1회 서버 재검증
  useEffect(() => {
    if (bootOnce.current) return;
    if (user) {
      bootOnce.current = true;
      bootstrapAuth();
    }
  }, [user, bootstrapAuth]);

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
