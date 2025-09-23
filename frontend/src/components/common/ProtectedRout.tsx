// src/components/common/ProtectedRoute.tsx
import React from "react";
import { Navigate } from "react-router-dom";
import { useUserStore } from "@/stores/userStore";

interface ProtectedRouteProps {
  children: JSX.Element;
}

export default function ProtectedRoute({ children }: ProtectedRouteProps) {
  const isLogin = useUserStore((state) => state.isLogin);

  if (!isLogin) {
    // 로그인 되어 있지 않으면 로그인 페이지로 이동
    return <Navigate to="/login" replace />;
  }

  // 로그인되어 있으면 자식 컴포넌트 렌더
  return children;
}
