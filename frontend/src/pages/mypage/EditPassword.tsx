// frontend/src/pages/mypage/EditPassword.tsx

import PageHeader from "../../components/layout/PageHeader";
import PasswordForm from "../../components/container/PasswordForm";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useUserStore } from "@/stores/userStore";

/**
 * 비밀번호를 변경하는 페이지입니다.
 */
export default function ChangePassword() {
  const navigate = useNavigate();
  const provider = useUserStore((state) => state.user?.provider);
  useEffect(() => {
    if (provider !== "LOCAL") {
      navigate("/mypage/profile"); // 접근 차단 후 리다이렉트
    }
  }, [provider, navigate]);
  return (
    <div className="min-h-screen bg-white w-full">
      <PageHeader title="비밀번호 변경" />
      <div className="w-full mx-auto pt-[76px] pb-6">
        <PasswordForm />
      </div>
    </div>
  );
}
