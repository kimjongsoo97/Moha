// ProtectedRoute.tsx
import { useEffect } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useUserStore } from "@/stores/userStore";

export default function ProtectedRoute({ children }: { children: JSX.Element }) {
  const { isLogin, isReady, bootstrapAuth } = useUserStore();
  const loc = useLocation();

  useEffect(() => {
    if (!isReady) bootstrapAuth(); // 준비 안됐을 때만 1회 트리거
  }, [isReady, bootstrapAuth]);

  if (!isReady) return null; // 로딩 UI로 대체 가능

  return isLogin
    ? children
    : <Navigate to="/login" replace state={{ from: loc, reason: "auth-required" }} />;
}
