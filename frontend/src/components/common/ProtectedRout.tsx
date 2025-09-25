// src/components/common/ProtectedRoute.tsx
import { useEffect, useState } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useUserStore } from "@/stores/userStore";

interface ProtectedRouteProps {
  children: JSX.Element;
}

export default function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { isLogin, bootstrapAuth } = useUserStore();
  const [checked, setChecked] = useState(false);
  const loc = useLocation();

  useEffect(() => {
    (async () => {
      // 페이지에 들어올 때 서버로 세션 유효성 재검증
      await bootstrapAuth();
      setChecked(true);
    })();
  }, [bootstrapAuth]);

  // 재검증 끝나기 전엔 아무 것도 렌더하지 않음 (원하면 로딩 UI로 교체 가능)
  if (!checked) return null;

  // 서버 판정 기준으로 접근 제어
  return isLogin ? children : <Navigate to="/login" replace state={{ from: loc, reason: "auth-required" }} />;
}
